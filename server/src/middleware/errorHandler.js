const errorHandler = (err, req, res, next) => {
	console.error(err)

	if (res.headersSent) {
		return next(err)
	}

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
