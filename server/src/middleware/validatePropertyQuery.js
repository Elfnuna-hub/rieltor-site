const validatePropertyQuery = (req, res, next) => {
	const {
		city,
		type,
		rooms,
		minPrice,
		maxPrice,
		minArea,
		maxArea,
		sort,
		page
	} = req.query

	const allowedTypes = ['house', 'apartment', 'land', 'commercial']

	if (type !== undefined && !allowedTypes.includes(type)) {
		return res.status(400).json({
			message: 'Invalid type value',
			status: 'error'
		})
	}

	if (city !== undefined && (typeof city !== 'string' || city.trim() === '')) {
		return res.status(400).json({
			message: 'Invalid city value',
			status: 'error'
		})
	}

	const numericParams = {
		minPrice,
		maxPrice,
		minArea,
		maxArea
	}

	const paginationParams = { page }

	for (const [key, value] of Object.entries(paginationParams)) {
		if (value === undefined) continue

		const number = Number(value)

		if (
			typeof value !== 'string' ||
			value.trim() === '' ||
			!Number.isSafeInteger(number) ||
			number < 1
		) {
			return res.status(400).json({
				message: `Invalid ${key} value`,
				status: 'error'
			})
		}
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

	const allowedRooms = ['1', '2', '3', '4plus']

	if (rooms !== undefined) {
		if (type !== 'house' && type !== 'apartment') {
			return res.status(400).json({
				message: 'Rooms filter is available only for houses and apartments',
				status: 'error'
			})
		}

		if (typeof rooms !== 'string') {
			return res.status(400).json({
				message: 'Invalid rooms value',
				status: 'error'
			})
		}

		const selectedRooms = rooms.split(',')

		const isValidRooms =
			selectedRooms.length > 0 &&
			selectedRooms.every(room => allowedRooms.includes(room)) &&
			new Set(selectedRooms).size === selectedRooms.length

		if (!isValidRooms) {
			return res.status(400).json({
				message: 'Invalid rooms value',
				status: 'error'
			})
		}
	}

	const ranges = [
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
