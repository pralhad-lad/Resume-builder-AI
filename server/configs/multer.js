// This is upload middleware that will be used to add the uploaded image in the req with file property

import multer from 'multer'

const storage = multer.diskStorage({})

const upload = multer({storage})

export default upload;
