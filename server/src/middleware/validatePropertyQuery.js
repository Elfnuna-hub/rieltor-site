const validatePropertyQuery = (req, res, next) => {
	const { minRooms, maxRooms, minPrice, maxPrice, minArea, maxArea, sort } =
		req.query

	const numericParams = {
		minRooms,
		maxRooms,
		minPrice,
		maxPrice,
		minArea,
		maxArea
	}

	for (const [key, value] of Object.entries(numericParams)) {
		if (value === undefined) continue

		if (typeof value !== 'string' || value.trim() === '') {
			return res.status(400).json({
				message: `Invalid ${key} value`,
				status: 'error'
			})
		}

		const number = Number(value)

		if (!Number.isFinite(number) || number < 0) {
			return res.status(400).json({
				message: `Invalid ${key} value`,
				status: 'error'
			})
		}
	}

	if (
		(minRooms !== undefined && !Number.isInteger(Number(minRooms))) ||
		(maxRooms !== undefined && !Number.isInteger(Number(maxRooms)))
	) {
		return res.status(400).json({
			message: 'Rooms must be integers',
			status: 'error'
		})
	}

	const ranges = [
		{ min: minRooms, max: maxRooms, name: 'Rooms' },
		{ min: minPrice, max: maxPrice, name: 'Price' },
		{ min: minArea, max: maxArea, name: 'Area' }
	]

	for (const { min, max, name } of ranges) {
		if (min !== undefined && max !== undefined && Number(min) > Number(max)) {
			return res.status(400).json({
				message: `min${name} cannot be greater than max${name}`,
				status: 'error'
			})
		}
	}

	const allowedSortValues = ['price_asc', 'price_desc']

	if (sort !== undefined && !allowedSortValues.includes(sort)) {
		return res.status(400).json({
			message: 'Invalid sort value',
			status: 'error'
		})
	}

	next()
}

export default validatePropertyQuery
