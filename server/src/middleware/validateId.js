const validateId = (req, res, next) => {
	const id = Number(req.params.id)

	if (!Number.isInteger(id) || id <= 0) {
		return res.status(400).json({
			message: 'Invalid ID',
			status: 'error'
		})
	}

	next()
}

export default validateId
