import express from 'express'
import prisma from '../config/prisma.js'
import validateId from '../middleware/validateId.js'
import validateProperty from '../middleware/validateProperty.js'
import validatePropertyQuery from '../middleware/validatePropertyQuery.js'
const router = express.Router()

router.get('/', validatePropertyQuery, async (req, res) => {
	const {
		city,
		type,
		rooms,
		minPrice,
		maxPrice,
		minArea,
		maxArea,
		sort,
		page = '1'
	} = req.query

	const limit = 8
	const skip = (Number(page) - 1) * limit

	const roomConditions = []

	if (rooms !== undefined) {
		const selectedRooms = rooms.split(',')

		const exactRooms = selectedRooms
			.filter(room => room !== '4plus')
			.map(Number)

		if (exactRooms.length > 0) {
			roomConditions.push({
				rooms: {
					in: exactRooms
				}
			})
		}

		if (selectedRooms.includes('4plus')) {
			roomConditions.push({
				rooms: {
					gte: 4
				}
			})
		}
	}

	const where = {
		...(city && { city }),
		...(type && { type }),
		...(roomConditions.length > 0 && {
			OR: roomConditions
		}),
		...((minPrice !== undefined || maxPrice !== undefined) && {
			price: {
				...(minPrice !== undefined && { gte: Number(minPrice) }),
				...(maxPrice !== undefined && { lte: Number(maxPrice) })
			}
		}),
		...((minArea !== undefined || maxArea !== undefined) && {
			area: {
				...(minArea !== undefined && { gte: Number(minArea) }),
				...(maxArea !== undefined && { lte: Number(maxArea) })
			}
		})
	}

	const properties = await prisma.property.findMany({
		skip,
		take: limit,
		where,
		...(sort && {
			orderBy: {
				price: sort === 'price_asc' ? 'asc' : 'desc'
			}
		})
	})

	const total = await prisma.property.count({
		where
	})

	const totalPages = Math.ceil(total / limit)

	res.json({ properties, total, totalPages, currentPage: Number(page) })
})

router.get('/:id', validateId, async (req, res) => {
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
})

router.post('/', validateProperty, async (req, res) => {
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
})

router.patch('/:id', validateId, validateProperty, async (req, res) => {
	const { id } = req.params
	const data = req.body

	const updateData = {
		...data,
		...(typeof data.title === 'string' && { title: data.title.trim() }),
		...(typeof data.city === 'string' && { city: data.city.trim() })
	}

	try {
		const updateProperty = await prisma.property.update({
			where: {
				id: Number(id)
			},
			data: updateData
		})

		res.json(updateProperty)
	} catch (error) {
		if (error.code === 'P2025') {
			return res.status(404).json({
				message: 'ID not found',
				status: 'error'
			})
		}

		throw error
	}
})

router.delete('/:id', async (req, res) => {
	const { id } = req.params

	try {
		const deleteProperty = await prisma.property.delete({
			where: {
				id: Number(id)
			}
		})

		res.json({
			message: 'Property deleted successfully',
			status: 'success',
			property: deleteProperty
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
})

export default router
