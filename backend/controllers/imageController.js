import Image from "../models/Image.js";

export const uploadImage = async (req, res) => {
     console.log("UPLOAD ROUTE HIT");
  console.log("REQ.FILE:", req.file);
    try {

        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const imageUrl = 
          `http://localhost:5001/uploads/${req.file.filename}`;


        const image=await Image.create({ image: imageUrl});
    res.status(200).json({ message: "File uploaded successfully", image: imageUrl });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
// import Image from "../models/Image.js";

// export const uploadImages = async (req, res) => {

//     try {

//         if (!req.files || req.files.length === 0) {
//             return res.status(400).json({
//                 message: "No images uploaded"
//             });
//         }

//         const imageUrls = req.files.map((file) => {
//             return `http://localhost:5001/uploads/${file.filename}`;
//         });

//         const images = await Image.create({
//             images: imageUrls
//         });

//         res.status(201).json({
//             message: "Images uploaded successfully",
//             data: images
//         });

//     } catch (error) {

//         console.log(error);

//         res.status(500).json({
//             message: "Image upload failed",
//             error: error.message
//         });
//     }
// };