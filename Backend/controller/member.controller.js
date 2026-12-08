const Member = require("../models/member.model");
const { generateCode } = require("./counter.controller");

exports.create = async (req, res, next) => {
  try {
    const memberCode = await generateCode();

    const doc = await Member.create({
      ...req.body,
      memberCode,
    });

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
          name: { $regex: req.query.search, $options: "i" },
        },
        {
          memberCode: { $regex: req.query.search, $options: "i" },
        },
        {
          email: { $regex: req.query.search, $options: "i" },
        },
      ];
    }

    const doc = await Member.find({
      ...querySearch,
    })
      .skip(skip)
      .limit(limit)
      .sort({ _id: -1 })
      .exec();

    const total = await Member.countDocuments({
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

    const doc = await Member.findById(id);

    if (!doc) {
      return res.status(404).json({
        success: false,
        error: "Member not found with that ID!",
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

    const doc = await Member.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!doc) {
      return res.status(404).json({
        success: false,
        error: "Member not found with that ID!",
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

    const doc = await Member.findByIdAndDelete(id);

    if (!doc) {
      return res.status(404).json({
        success: false,
        error: "Member not found with that ID!",
      });
    }

    res.status(200).json({
      success: true,
      result: "Member deleted successfully!",
    });
  } catch (error) {
    next(error);
  }
};

