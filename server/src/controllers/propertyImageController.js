import fs from 'fs/promises'
import path from 'path'
import prisma from '../config/prisma.js'
import optimizeImage, { deleteImageFile } from '../services/imageService.js'

const uploadPhotos = async (req, res) => {
	const { id } = req.params

	const property = await prisma.property.findUnique({
		where: {
			id: Number(id)
		},
		include: {
			images: true
		}
	})

	if (!property) {
		return res.status(404).json({
			message: 'Property not found',
			status: 'error'
		})
	}

	if (!req.files || req.files.length === 0) {
		return res.status(400).json({
			message: 'No images uploaded',
			status: 'error'
		})
	}

	const uploadedImages = await Promise.allSettled(
		req.files.map(async (file, index) => {
			const imageName = `image-${Date.now()}-${index + 1}.webp`

			const imagePath = await optimizeImage(file.buffer, property.id, imageName)

			return {
				url: `/${imagePath.replace(/\\/g, '/')}`,
				publicId: imageName,
				position:
					Math.max(...property.images.map(image => image.position), -1) +
					1 +
					index,
				imagePath
			}
		})
	)

	const failedUploads = uploadedImages.filter(
		result => result.status === 'rejected'
	)

	const successfulUploads = uploadedImages
		.filter(result => result.status === 'fulfilled')
		.map(result => result.value)

	if (failedUploads.length > 0) {
		await Promise.allSettled(
			successfulUploads.map(({ imagePath }) => deleteImageFile(imagePath))
		)

		throw failedUploads[0].reason
	}

	let savedImages

	try {
		savedImages = await prisma.propertyImage.createMany({
			data: successfulUploads.map(({ imagePath, ...image }) => ({
				...image,
				propertyId: property.id
			}))
		})
	} catch (error) {
		await Promise.allSettled(
			successfulUploads.map(({ imagePath }) => deleteImageFile(imagePath))
		)

		throw error
	}

	res.status(201).json({
		message: 'Images uploaded successfully',
		status: 'success',
		count: savedImages.count
	})
}

const deletePropertyImage = async (req, res) => {
	const { id, imageId } = req.params

	const image = await prisma.propertyImage.findFirst({
		where: {
			id: Number(imageId),
			propertyId: Number(id)
		}
	})

	if (!image) {
		return res.status(404).json({
			message: 'Image not found',
			status: 'error'
		})
	}

	const imagePath = path.resolve(
		'uploads',
		'properties',
		String(id),
		image.publicId
	)

	try {
		await fs.unlink(imagePath)
	} catch (error) {
		if (error.code !== 'ENOENT') {
			throw error
		}
	}

	await prisma.propertyImage.delete({
		where: {
			id: Number(imageId)
		}
	})

	res.json({
		message: 'Image deleted successfully',
		status: 'success'
	})
}

const reorderPropertyImages = async (req, res) => {
	const { id } = req.params
	const { imageIds } = req.body

	if (
		!Array.isArray(imageIds) ||
		imageIds.some(imageId => !Number.isInteger(imageId) || imageId <= 0) ||
		new Set(imageIds).size !== imageIds.length
	) {
		return res.status(400).json({
			message: 'Invalid image IDs',
			status: 'error'
		})
	}

	const property = await prisma.property.findUnique({
		where: {
			id: Number(id)
		},
		include: {
			images: true
		}
	})

	if (!property) {
		return res.status(404).json({
			message: 'Property not found',
			status: 'error'
		})
	}

	const currentImageIds = property.images.map(image => image.id)

	if (
		imageIds.length !== currentImageIds.length ||
		!imageIds.every(imageId => currentImageIds.includes(imageId))
	) {
		return res.status(400).json({
			message: 'Image IDs must include all images belonging to this property',
			status: 'error'
		})
	}

	const temporaryOffset =
		Math.max(...property.images.map(image => image.position), -1) +
		property.images.length +
		1

	await prisma.$transaction([
		...imageIds.map((imageId, index) =>
			prisma.propertyImage.update({
				where: { id: imageId },
				data: { position: temporaryOffset + index }
			})
		),

		...imageIds.map((imageId, index) =>
			prisma.propertyImage.update({
				where: { id: imageId },
				data: { position: index }
			})
		)
	])

	res.json({
		message: 'Images reordered successfully',
		status: 'success'
	})
}

export { deletePropertyImage, reorderPropertyImages, uploadPhotos }
