import prisma from '../config/prisma.js'

const getProperties = async (req, res) => {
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
		status: 'ACTIVE',
		...(city && { city: city.trim() }),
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
		include: {
			images: {
				orderBy: {
					position: 'asc'
				}
			}
		},
		orderBy: sort
			? [{ price: sort === 'price_asc' ? 'asc' : 'desc' }, { id: 'asc' }]
			: { id: 'asc' }
	})

	const total = await prisma.property.count({
		where
	})

	const totalPages = Math.ceil(total / limit)

	res.json({ properties, total, totalPages, currentPage: Number(page) })
}

export { getProperties }
