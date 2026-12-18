import multer from 'multer'

const uploadError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        message: 'File size exceeds the 10 MB limit',
        status: 'error'
      })
    }

    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        message: 'Too many files or unexpected field name',
        status: 'error'
      })
    }

    return res.status(400).json({
      message: 'File upload failed',
      status: 'error'
    })
  }

  if (err.code === 'INVALID_FILE_FORMAT') {
    return res.status(400).json({
      message: 'Invalid file format. Only JPEG, PNG and WebP are allowed',
      status: 'error'
    })
  }

  next(err)
}

export default uploadError