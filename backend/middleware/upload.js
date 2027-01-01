import multer from "multer";

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

export default upload ;
// //new code
// import multer from "multer";
// import path from "path";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const storage = multer.diskStorage({

//   destination: (req, file, cb) => {

//     const uploadPath = path.join(__dirname, "../uploads");

//     console.log("UPLOAD PATH:", uploadPath);

//     cb(null, uploadPath);
//   },

//   filename: (req, file, cb) => {

//     const filename = Date.now() + "-" + file.originalname;

//     console.log("FILE NAME:", filename);

//     cb(null, filename);
//   }

// });

// const upload = multer({
//   storage: storage
// });

// export default upload;
