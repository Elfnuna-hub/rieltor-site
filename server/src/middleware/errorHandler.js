const errorHandler = (err, req, res, _next) => {
	console.error(err)

	if (err.type === 'entity.parse.failed') {
		return res.status(400).json({
			message: 'Invalid JSON format',
			status: 'error'
		})
	}

	res.status(500).json({
		message: 'Internal server error',
		status: 'error'
	})
}

export default errorHandler
