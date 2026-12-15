import prisma from '../config/prisma.js'

const getPropertyById = async (req, res) => {
	const property = await prisma.property.findUnique({
		where: {
			id: Number(req.params.id)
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

export { createProperty, deleteProperty, getPropertyById, updateProperty }
