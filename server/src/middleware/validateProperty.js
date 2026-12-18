const validateProperty = (req, res, next) => {
	const data = req.body

	if (!data || typeof data !== 'object' || Array.isArray(data)) {
		return res.status(400).json({
			message: 'Invalid request body',
			status: 'error'
		})
	}

	const allowedFields = [
		'title',
		'type',
		'price',
		'city',
		'area',
		'rooms',
		'description',
		'address'
	]

	if (req.method === 'POST') {
		const requiredFields = ['title', 'type', 'price', 'city']

		const fields = requiredFields.every(field => field in data)

		if (!fields) {
			return res.status(400).json({
				message: 'Invalid fields data',
				status: 'error'
			})
		}
	}

	const fields = Object.keys(data).every(field => allowedFields.includes(field))

	if (!fields) {
		return res.status(400).json({
			message: 'Invalid fields data',
			status: 'error'
		})
	}

	if (req.method === 'PATCH' && Object.keys(data).length === 0) {
		return res.status(400).json({
			message: 'Not any changes',
			status: 'error'
		})
	}
	const allowedTypes = ['house', 'apartment', 'land', 'commercial']

	const isValidType = !('type' in data) || allowedTypes.includes(data.type)

	if (!isValidType) {
		return res.status(400).json({
			message: 'Invalid type data',
			status: 'error'
		})
	}

	const isValidPrice =
		!('price' in data) ||
		(typeof data.price === 'number' &&
			Number.isFinite(data.price) &&
			data.price > 0)

	if (!isValidPrice) {
		return res.status(400).json({
			message: 'Invalid price data',
			status: 'error'
		})
	}

	const isValidArea =
		!('area' in data) ||
		(typeof data.area === 'number' &&
			Number.isFinite(data.area) &&
			data.area > 0)

	if (!isValidArea) {
		return res.status(400).json({
			message: 'Invalid area data',
			status: 'error'
		})
	}

	const isValidRooms =
		!('rooms' in data) ||
		data.rooms === null ||
		(typeof data.rooms === 'number' &&
			Number.isInteger(data.rooms) &&
			data.rooms > 0)

	if (!isValidRooms) {
		return res.status(400).json({
			message: 'Invalid rooms data',
			status: 'error'
		})
	}

	const isValidTitle =
		!('title' in data) ||
		(typeof data.title === 'string' && data.title.trim() !== '')

	if (!isValidTitle) {
		return res.status(400).json({
			message: 'Invalid title data',
			status: 'error'
		})
	}

	const isValidCity =
		!('city' in data) ||
		(typeof data.city === 'string' && data.city.trim() !== '')

	if (!isValidCity) {
		return res.status(400).json({
			message: 'Invalid city data',
			status: 'error'
		})
	}

	const isValidDescription =
		!('description' in data) || typeof data.description === 'string'

	if (!isValidDescription) {
		return res.status(400).json({
			message: 'Invalid description data',
			status: 'error'
		})
	}

	const isValidAddress =
		!('address' in data) ||
		data.address === null ||
		typeof data.address === 'string'

	if (!isValidAddress) {
		return res.status(400).json({
			message: 'Invalid address data',
			status: 'error'
		})
	}

	next()
}

export default validateProperty
