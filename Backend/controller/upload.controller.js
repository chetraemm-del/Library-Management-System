
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const cloudinary = require("../config/cloudinary");

// Store uploaded image temporarily in memory
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/jpg",
        "image/gif",
        "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPEG, PNG, JPG, GIF and WebP are allowed"), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

exports.uploadFile = (req, res) => {
    upload.single("imageUrl")(req, res, (err) => {
        if (err) {
            return res.status(400).json({
                success: false,
                error: err.message
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                error: "No file provided!"
            });
        }

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "library-book-covers",
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    console.error("Cloudinary upload error:", error);

                    return res.status(500).json({
                        success: false,
                        error: "Image upload failed!"
                    });
                }

                return res.status(200).json({
                    success: true,
                    message: "Image uploaded successfully!",
                    imageUrl: result.secure_url,
                    publicId: result.public_id,

                    // Temporary compatibility with existing frontend
                    filename: result.secure_url
                });
            }
        );

        stream.end(req.file.buffer);
    });
};

exports.removeFile = async (req, res) => {
    try {
        const { publicId } = req.body;

        if (!publicId) {
            return res.status(400).json({
                success: false,
                error: "Public ID is required!"
            });
        }

        const result = await cloudinary.uploader.destroy(publicId);

        if (result.result !== "ok" && result.result !== "not found") {
            return res.status(500).json({
                success: false,
                error: "Failed to delete image from Cloudinary!"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Image deleted successfully!"
        });

    } catch (error) {
        console.error("Cloudinary deletion error:", error);

        return res.status(500).json({
            success: false,
            error: "Error while deleting image!"
        });
    }
};
exports.removeLocalFile = (req, res) => {
    try {
        const filename = path.basename(req.params.filename);

        const imagePath = path.join(
            __dirname,
            "../upload",
            filename
        );

        if (!fs.existsSync(imagePath)) {
            return res.status(404).json({
                success: false,
                error: "Image not found!"
            });
        }

        fs.unlinkSync(imagePath);

        return res.status(200).json({
            success: true,
            message: "Local image deleted successfully!"
        });

    } catch (error) {
        console.error("Local image deletion error:", error);

        return res.status(500).json({
            success: false,
            error: "Error while deleting local image!"
        });
    }
};