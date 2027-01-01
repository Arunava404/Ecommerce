import express from "express";
import upload from "../middleware/upload.js";
import { uploadImage} from "../controllers/imageController.js";

const router = express.Router();

router.post("/upload",
     upload.single("image"),
      uploadImage);
  //const imageUrl= `http://localhost:5001/uploads/${req.file.filename}`;
 
 

export default router;