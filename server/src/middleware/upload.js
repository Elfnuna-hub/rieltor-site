import multer from 'multer'

const allowedFormats = ['image/jpeg', 'image/png', 'image/webp']

const upload = multer({
	storage: multer.memoryStorage(),
	limits: {
		fileSize: 10 * 1024 * 1024
	},
	fileFilter: (req, file, callback) => {
		if (!allowedFormats.includes(file.mimetype)) {
			return callback(new Error('Invalid file format'))
		}

		callback(null, true)
	}
})

export default upload
