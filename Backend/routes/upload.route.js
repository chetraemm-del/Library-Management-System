const express = require("express");
const {
    uploadFile,
    removeFile,
    removeLocalFile
} = require("../controller/upload.controller");

const restrict = require("../guards/restrict.guard");

const router = express.Router();

router.post("/", restrict("admin"), uploadFile);

// Delete Cloudinary image
router.delete("/", restrict("admin"), removeFile);

// Delete old local image
router.delete("/:filename", restrict("admin"), removeLocalFile);

module.exports = router;