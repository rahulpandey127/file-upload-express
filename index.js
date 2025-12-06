const { error } = require("console");
let express = require("express");
const multer = require("multer");
const path = require("path");
let app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


//
let storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    //  file.fieldname + "-" + Date.now() + path.extname(file.originalname)
    let newFileName =
      file.fieldname + Date.now() + path.extname(file.originalname);
    cb(null, newFileName);
  },
});

let fileFilter = (req, file, cb) => {
  if (file.fieldname === "file") {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only files in pdf are allowed !"), false);
    }
  } else if (file.fieldname === "image") {
    if (
      file.mimetype === "image/jpeg" ||
      file.mimetype === "image/png" ||
      file.mimetype === "image/jpg"
    ) {
      cb(null, true); 
    } else {
      cb(new Error("Only images are allowed !"), false);
    }
  } else {
    cb(new Error("Unknown fields !"), false);
  }
};


//
///git added


//   if (
//     file.mimetype === "application/pdf"
//     // file.mimetype.startsWith("image/")   // for  all type of images
//   ) {
//     cb(null, true);
//   } else {
//     // cb(null, false);
//     cb(new Error("Only images are allowed !"), false);
//   }
// };

let upload = multer({
  storage: storage,
  limits: {
    fileSize: 1024 * 1024 * 3,
  },
  fileFilter: fileFilter,
});

app.get("/", (req, res) => {
  res.render("file");
});

// app.post(
//   "/api/upload/file",
//   upload.single("image"),
//   (req, res) => {
//     console.log(req.file);
//     if (!req.file || req.file.length === 0) {
//       return res.status(400).send("No files were uploaded.");
//     }
//     res.send(req.file.filename);
//   },
//   (error, req, res, next) => {
//     if (error instanceof multer.MulterError) {
//       return res.status(400).send(`Multer error : ${error.message}`); //file uplaod error
//     } else if (error) {
//       return res.status(500).send(`Something went wrong ${error.message}`); //server error
//     }
//     next();
//   }
// );

// app.post(
//   "/api/upload/file",
//   upload.array("image", 3),
//   (req, res) => {
///////////// //for single file
///////////////// // console.log(req.file);
//////////////////// // if (!req.file || req.file.length === 0) {
/////////////// //   return res.status(400).send("No files were uploaded.");
///////////// }
///////// // res.send(req.file);

//////////for multiple files
//     console.log(req.files);
//     if (!req.files || req.files.length === 0) {
//       return res.status(400).send("No files were uploaded.");
//     }
//     res.send(req.files);
//   },
//   (error, req, res, next) => {
//     if (error instanceof multer.MulterError) {
//       return res
//         .status(400)
//         .send(`Multer error : ${error.message}: ${error.code}`); //file uplaod error
//     } else if (error) {
//       return res.status(500).send(`Something went wrong ${error.message}`); //server error
//     }
//     next();
//   }
// );

app.post(
  "/api/upload/file",
  upload.fields([
    { name: "file", maxCount: 1 },
    { name: "image", maxCount: 1 },
  ]),
  (req, res) => {
    if (!req.files || req.files.length === 0) {
      return res.status(400).send("No files were uploaded.");
    }
    res.send(req.files);
  }
);

app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return res
      .status(400)
      .send(`Multer error : ${error.message}: ${error.code}`); //file uplaod error
  } else if (error) {
    return res.status(500).send(`Something went wrong ${error.message}`); //server error
  }
  next();
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
