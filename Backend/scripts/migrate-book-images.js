
require("dotenv").config();

const path = require("path");
const fs = require("fs");
const mongoose = require("mongoose");

const connectDB = require("../database/db");
const Book = require("../models/book.model");
const cloudinary = require("../config/cloudinary");

const migrateBookImages = async () => {
    try {
        await connectDB();

        const books = await Book.find({
            imagePublicId: null,
            imageUrl: { $not: /^https?:\/\//i }
        });

        console.log(`Found ${books.length} books to migrate.`);

        let migrated = 0;
        let failed = 0;

        for (const book of books) {
            const imagePath = path.join(
                __dirname,
                "../upload",
                path.basename(book.imageUrl)
            );

            if (!fs.existsSync(imagePath)) {
                console.error(`File not found: ${book.imageUrl}`);
                failed++;
                continue;
            }

            try {
                const result = await cloudinary.uploader.upload(
                    imagePath,
                    {
                        folder: "library-book-covers",
                        resource_type: "image"
                    }
                );

                const updatedBook = await Book.updateOne(
                    {
                        _id: book._id,
                        imageUrl: book.imageUrl,
                        imagePublicId: null
                    },
                    {
                        $set: {
                            imageUrl: result.secure_url,
                            imagePublicId: result.public_id
                        }
                    }
                );

                if (updatedBook.modifiedCount === 1) {
                    migrated++;
                    console.log(`Migrated: ${book.title}`);
                } else {
                    // Avoid leaving an unused Cloudinary image
                    await cloudinary.uploader.destroy(result.public_id);
                    failed++;
                    console.log(`Skipped: ${book.title} (database changed)`);
                }

            } catch (error) {
                console.error(`Failed: ${book.title}`, error.message);
                failed++;
            }
        }

        console.log("\nMigration completed!");
        console.log(`Successfully migrated: ${migrated}`);
        console.log(`Failed or skipped: ${failed}`);

    } catch (error) {
        console.error("Migration error:", error);
    } finally {
        await mongoose.disconnect();
    }
};

migrateBookImages();
