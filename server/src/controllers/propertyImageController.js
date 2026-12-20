import { randomUUID } from 'crypto'
import fs from 'fs/promises'
import path from 'path'
import prisma from '../config/prisma.js'
import { getPropertyUploadDir } from '../config/uploadPaths.js'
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
		req.files.map(async file => {
			const imageName = `image-${randomUUID()}.webp`

			const imagePath = await optimizeImage(file.buffer, property.id, imageName)

			return {
				url: `/uploads/properties/${property.id}/${imageName}`,
				publicId: imageName,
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
		savedImages = await prisma.$transaction(async tx => {
			await tx.$queryRaw`
			SELECT id
			FROM properties
			WHERE id = ${property.id}
			FOR UPDATE
		`

			const lastImage = await tx.propertyImage.aggregate({
				where: { propertyId: property.id },
				_max: { position: true }
			})

			const nextPosition = (lastImage._max.position ?? -1) + 1

			return tx.propertyImage.createMany({
				data: successfulUploads.map(({ imagePath, ...image }, index) => ({
					...image,
					propertyId: property.id,
					position: nextPosition + index
				}))
			})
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
	const propertyId = Number(id)
	const parsedImageId = Number(imageId)

	const deletedImage = await prisma.$transaction(async tx => {
		await tx.$queryRaw`
			SELECT id
			FROM properties
			WHERE id = ${propertyId}
			FOR UPDATE
		`

		const image = await tx.propertyImage.findFirst({
			where: {
				id: parsedImageId,
				propertyId
			}
		})

		if (!image) {
			return null
		}

		await tx.propertyImage.delete({
			where: {
				id: image.id
			}
		})

		return image
	})

	if (!deletedImage) {
		return res.status(404).json({
			message: 'Image not found',
			status: 'error'
		})
	}

	const imagePath = path.join(
		getPropertyUploadDir(propertyId),
		deletedImage.publicId
	)

	let fileDeleted = true

	try {
		await fs.unlink(imagePath)
	} catch (error) {
		if (error.code !== 'ENOENT') {
			fileDeleted = false

			console.error(`Failed to delete image file ${imagePath}:`, error)
		}
	}

	res.json({
		message: 'Image deleted successfully',
		status: 'success',
		fileDeleted,
		...(!fileDeleted && {
			warning:
				'Image record was deleted, but its physical file could not be removed'
		})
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

	const propertyId = Number(id)

	const reordered = await prisma.$transaction(async tx => {
		await tx.$queryRaw`
			SELECT id
			FROM properties
			WHERE id = ${propertyId}
			FOR UPDATE
		`

		const property = await tx.property.findUnique({
			where: {
				id: propertyId
			},
			include: {
				images: true
			}
		})

		if (!property) {
			return { notFound: true }
		}

		const currentImageIds = property.images.map(image => image.id)

		if (
			imageIds.length !== currentImageIds.length ||
			!imageIds.every(imageId => currentImageIds.includes(imageId))
		) {
			return { invalidImageIds: true }
		}

		const temporaryOffset =
			Math.max(...property.images.map(image => image.position), -1) +
			property.images.length +
			1

		await Promise.all(
			imageIds.map((imageId, index) =>
				tx.propertyImage.update({
					where: { id: imageId },
					data: { position: temporaryOffset + index }
				})
			)
		)

		await Promise.all(
			imageIds.map((imageId, index) =>
				tx.propertyImage.update({
					where: { id: imageId },
					data: { position: index }
				})
			)
		)

		return { success: true }
	})

	if (reordered.notFound) {
		return res.status(404).json({
			message: 'Property not found',
			status: 'error'
		})
	}

	if (reordered.invalidImageIds) {
		return res.status(400).json({
			message: 'Image IDs must include all images belonging to this property',
			status: 'error'
		})
	}

	res.json({
		message: 'Images reordered successfully',
		status: 'success'
	})
}

export { deletePropertyImage, reorderPropertyImages, uploadPhotos }
