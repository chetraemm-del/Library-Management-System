const { default: mongoose } = require("mongoose");

const schema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a name"],
      trim: true,
    },

    memberCode: {
      type: String,
      required: [true, "Please provide a student ID"],
      unique: true,
    },

    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: [true, "Please provide a phone number"],
    },

    address: {
      type: String,
      required: [true, "Please provide an address"],
    },

    status: {
      type: String,
      required: [true, "Please provide a status"],
      enum : ['active', 'inactive']
    },
  },
  { timestamps: true }
);

const Member = mongoose.model("Member", schema);

module.exports = Member;