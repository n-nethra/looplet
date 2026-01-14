const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: './photos', // Ensure this folder exists
    filename: (req, file, cb) => {
        const name = Date.now() + path.extname(file.originalname);
        cb(null, name);
    }
});


const upload = multer({storage});
module.exports = upload;