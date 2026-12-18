const validateId = (req, res, next) => {
	const ids = ['id', 'imageId']

	for (const param of ids) {
		if (req.params[param] === undefined) continue

		const id = Number(req.params[param])

		if (!Number.isSafeInteger(id) || id <= 0) {
			return res.status(400).json({
				message: `Invalid ${param}`,
				status: 'error'
			})
		}
	}

	next()
}

export default validateId
