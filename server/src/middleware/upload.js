import multer from 'multer'

const allowedFormats = ['image/jpeg', 'image/png', 'image/webp']

const upload = multer({
	storage: multer.memoryStorage(),
	limits: {
		fileSize: 10 * 1024 * 1024
	},
	fileFilter: (req, file, callback) => {
		if (!allowedFormats.includes(file.mimetype)) {
			const error = new Error('Invalid file format')
			error.code = 'INVALID_FILE_FORMAT'

			return callback(error)
		}

		callback(null, true)
	}
})

export default upload
