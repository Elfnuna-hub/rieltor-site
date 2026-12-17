import prisma from '../config/prisma.js'
import optimizeImage from '../services/imageService.js'

const findPropertyById = async id => {
	return await prisma.property.findUnique({
		where: {
			id: Number(id)
		},
		include: {
			images: true
		}
	})
}

const getPropertyById = async (req, res) => {
	const property = await findPropertyById(req.params.id)

	if (!property) {
		return res.status(404).json({
			message: 'Id not found',
			status: 'error'
		})
	}

	res.json(property)
}

const createProperty = async (req, res) => {
	const newProperty = await prisma.property.create({
		data: {
			title: req.body.title.trim(),
			type: req.body.type,
			price: req.body.price,
			area: req.body.area,
			rooms: req.body.rooms,
			city: req.body.city.trim()
		}
	})

	res.status(201).json(newProperty)
}

const updateProperty = async (req, res) => {
	const { id } = req.params
	const data = req.body

	const updateData = {
		...data,
		...(typeof data.title === 'string' && { title: data.title.trim() }),
		...(typeof data.city === 'string' && { city: data.city.trim() })
	}

	try {
		const updatedProperty = await prisma.property.update({
			where: {
				id: Number(id)
			},
			data: updateData
		})

		res.json(updatedProperty)
	} catch (error) {
		if (error.code === 'P2025') {
			return res.status(404).json({
				message: 'ID not found',
				status: 'error'
			})
		}

		throw error
	}
}

const deleteProperty = async (req, res) => {
	const { id } = req.params

	try {
		const deletedProperty = await prisma.property.delete({
			where: {
				id: Number(id)
			}
		})

		res.json({
			message: 'Property deleted successfully',
			status: 'success',
			property: deletedProperty
		})
	} catch (error) {
		if (error.code === 'P2025') {
			return res.status(404).json({
				message: 'Id not found',
				status: 'error'
			})
		}

		throw error
	}
}

const uploadPhotos = async (req, res) => {
	const property = await findPropertyById(req.params.id)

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

	const uploadedImages = await Promise.all(
		req.files.map(async (file, index) => {
			const imageName = `image-${Date.now()}-${index + 1}.webp`

			const imagePath = await optimizeImage(file.buffer, property.id, imageName)

			return {
				url: `/${imagePath.replace(/\\/g, '/')}`,
				publicId: imageName,
				position: property.images.length + index
			}
		})
	)

	const savedImages = await prisma.propertyImage.createMany({
		data: uploadedImages.map(image => ({
			...image,
			propertyId: property.id
		}))
	})
	res.status(201).json({
		message: 'Images uploaded successfully',
		status: 'success',
		count: savedImages.count
	})
}

export {
	createProperty,
	deleteProperty,
	getPropertyById,
	updateProperty,
	uploadPhotos
}
