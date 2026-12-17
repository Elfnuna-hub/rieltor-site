import multer from "multer";

const uploadError = (err, req, res, _next) => {
	if (err instanceof multer.MulterError) {
		if (err.code === 'LIMIT_FILE_SIZE') {
			return res.status(400).json({
				message: 'File size exceeds the 10 MB limit',
				status: 'error'
			})
		}
	}

	return res.status(400).json({
		message: err.message,
		status: 'error'
	})
}

export default uploadError