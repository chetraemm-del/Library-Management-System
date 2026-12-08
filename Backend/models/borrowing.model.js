const { default: mongoose } = require("mongoose");

const schema = new mongoose.Schema(
  {
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
      required: [true, "Please provide a member"],
    },

    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: [true, "Please provide a book"],
    },

    issuedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Please provide who issued the book"],
    },

    issueBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    borrowDate: {
      type: Date,
      required: [true, "Please provide a borrow date"],
    },

    dueDate: {
      type: Date,
      required: [true, "Please provide a due date"],
    },

    returnDate: {
      type: Date,
    },

    status: {
      type: String,
      required: [true, "Please provide a status"],
      enum : ['returned','borrowed', 'overdue']
    },

    fine: {
      type: Number,
    },
  },
  { timestamps: true }
);

const Borrowing = mongoose.model("Borrowing", schema);

module.exports = Borrowing;