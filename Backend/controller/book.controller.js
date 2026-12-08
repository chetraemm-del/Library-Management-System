const Book = require("../models/book.model");
const cloudinary = require("../config/cloudinary");

exports.create = async (req, res, next) => {
  try {
    const doc = await Book.create(req.body);

    res.status(201).json({
      success: true,
      data: doc,
    });
  } catch (error) {
    next(error);
  }
};

exports.findAll = async (req, res, next) => {
  try {
    const page = req.query.page * 1 || 1;
    const limit = req.query.limit * 1 || 10;
    const skip = (page - 1) * limit;

    const querySearch = {};

    if (req.query.search) {
      querySearch["$or"] = [
        {
          title: { $regex: req.query.search, $options: "i" },
        },
        {
          author: { $regex: req.query.search, $options: "i" },
        },
        {
          isbn: { $regex: req.query.search, $options: "i" },
        },
      ];
    }

    if (req.query.category) {
      querySearch.category = req.query.category;
    }

    const doc = await Book.find({
      ...querySearch,
    })
      .populate("category")
      .skip(skip)
      .limit(limit)
      .sort({ _id: -1 })
      .exec();

    const total = await Book.countDocuments({
      ...querySearch,
    });

    const totalPage = Math.ceil(total / limit);

    return res.status(200).json({
      success: true,
      result: doc,
      totalPage,
    });
  } catch (error) {
    next(error);
  }
};

exports.findOne = async (req, res, next) => {
  try {
    const id = req.params.id;

    const doc = await Book.findById(id).populate("category");

    if (!doc) {
      return res.status(404).json({
        success: false,
        error: "Book not found with that ID!",
      });
    }

    res.status(200).json({
      success: true,
      result: doc,
    });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const id = req.params.id;

    const doc = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!doc) {
      return res.status(404).json({
        success: false,
        error: "Book not found with that ID!",
      });
    }

    res.status(200).json({
      success: true,
      result: doc,
    });
  } catch (error) {
    next(error);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const id = req.params.id;

    const doc = await Book.findById(id);

    if (!doc) {
      return res.status(404).json({
        success: false,
        error: "Book not found with that ID!",
      });
    }

    // Delete image from Cloudinary if it has a public ID
    if (doc.imagePublicId) {
      const result = await cloudinary.uploader.destroy(
        doc.imagePublicId
      );

      if (result.result !== "ok" && result.result !== "not found") {
        return res.status(500).json({
          success: false,
          error: "Failed to delete book image!",
        });
      }
    }

    await Book.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      result: "Book deleted successfully!",
    });

  } catch (error) {
    next(error);
  }
};