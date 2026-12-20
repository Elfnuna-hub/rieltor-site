import fs from 'fs/promises'
import prisma from '../config/prisma.js'
import { getPropertyUploadDir } from '../config/uploadPaths.js'

const getPropertyById = async (req, res) => {
	const { id } = req.params

	const property = await prisma.property.findFirst({
		where: {
			id: Number(id),
			status: 'ACTIVE'
		},
		include: {
			images: {
				orderBy: {
					position: 'asc'
				}
			}
		}
	})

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
			city: req.body.city.trim(),
			description: req.body.description,
			address: req.body.address?.trim() || null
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
		...(typeof data.city === 'string' && { city: data.city.trim() }),
		...('address' in data && {
			address: data.address?.trim() || null
		})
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

const archiveProperty = async (req, res) => {
	const { id } = req.params

	try {
		const archivedProperty = await prisma.property.update({
			where: {
				id: Number(id)
			},
			data: {
				status: 'ARCHIVED',
				archivedAt: new Date()
			}
		})

		res.json({
			message: 'Property archived successfully',
			status: 'success',
			property: archivedProperty
		})
	} catch (error) {
		if (error.code === 'P2025') {
			return res.status(404).json({
				message: 'Property not found',
				status: 'error'
			})
		}

		throw error
	}
}

const restoreProperty = async (req, res) => {
	const { id } = req.params

	try {
		const restoredProperty = await prisma.property.update({
			where: {
				id: Number(id)
			},
			data: {
				status: 'ACTIVE',
				archivedAt: null
			}
		})

		res.json({
			message: 'Property restored successfully',
			status: 'success',
			property: restoredProperty
		})
	} catch (error) {
		if (error.code === 'P2025') {
			return res.status(404).json({
				message: 'Property not found',
				status: 'error'
			})
		}

		throw error
	}
}

const deleteProperty = async (req, res) => {
	const { id } = req.params
	const propertyId = Number(id)

	const deletedProperty = await prisma.$transaction(async tx => {
		await tx.$queryRaw`
      SELECT id
      FROM properties
      WHERE id = ${propertyId}
      FOR UPDATE
    `

		const property = await tx.property.findUnique({
			where: { id: propertyId }
		})

		if (!property) return null

		return tx.property.delete({
			where: { id: propertyId }
		})
	})

	if (!deletedProperty) {
		return res.status(404).json({
			message: 'Property not found',
			status: 'error'
		})
	}

	const propertyDir = getPropertyUploadDir(propertyId)
	let imagesDeleted = true

	try {
		await fs.rm(propertyDir, {
			recursive: true,
			force: true
		})
	} catch (error) {
		imagesDeleted = false
		console.error(`Failed to delete images for property ${propertyId}:`, error)
	}

	res.json({
		message: 'Property deleted successfully',
		status: 'success',
		property: deletedProperty,
		imagesDeleted,
		...(!imagesDeleted && {
			warning: 'Property was deleted, but its image files could not be removed'
		})
	})
}

export {
	archiveProperty,
	createProperty,
	deleteProperty,
	getPropertyById,
	restoreProperty,
	updateProperty
}
