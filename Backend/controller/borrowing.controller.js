const Borrowing = require("../models/borrowing.model");
const Book = require("../models/book.model");
const Member = require("../models/member.model");

// Borrow Book
exports.borrowBook = async (req, res, next) => {
  try {
    const { member, book, dueDate, issueBy } = req.body;
    const issuedBy = issueBy || req.user?._id;

    // Check required fields
    if (!member || !book || !dueDate || !issuedBy) {
      return res.status(400).json({
        success: false,
        message: "Member, book, due date and issuer are required",
      });
    }

    // Check member
    const memberData = await Member.findById(member);

    if (!memberData) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    if (memberData.status !== "active") {
      return res.status(400).json({
        success: false,
        message: "This member is inactive and cannot borrow books",
      });
    }

    // Check book
    const bookData = await Book.findById(book);

    if (!bookData) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    if (bookData.stock <= 0) {
      return res.status(400).json({
        success: false,
        message: "This book is out of stock",
      });
    }

    // Check due date
    const due = new Date(dueDate);

    if (isNaN(due.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid due date",
      });
    }

    // Create borrowing
    const borrowing = await Borrowing.create({
      member,
      book,
      issuedBy,
      issueBy,
      borrowDate: new Date(),
      dueDate: due,
      returnDate: null,
      status: "borrowed",
      fine: 0,
    });

    // Decrease book stock
    bookData.stock -= 1;
    await bookData.save();

    const result = await Borrowing.findById(borrowing._id)
      .populate("member", "name memberCode")
      .populate("book", "title isbn")
      .populate("issuedBy", "name");

    res.status(201).json({
        success: true,
      message: "Book borrowed successfully",
      borrowing: result,
    });
  } catch (error) {
    next(error)
  }
};

// Get all borrowings
exports.getBorrowings = async (req, res) => {
  try {
    const borrowings = await Borrowing.find()
      .populate("member", "name memberCode")
      .populate("book", "title isbn")
      .populate("issuedBy", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
      message: "Borrowings fetched successfully",
      borrowings,
    });
  } catch (error) {
    next(error)
  }
};

// Return Book
exports.returnBook = async (req, res) => {
  try {
    const { id } = req.params;

    // Find borrowing
    const borrowing = await Borrowing.findById(id);

    if (!borrowing) {
      return res.status(404).json({
        success: false,
        message: "Borrowing record not found",
      });
    }

    // Check if already returned
    if (borrowing.status === "returned") {
      return res.status(400).json({
        success: false,
        message: "This book has already been returned",
      });
    }

    // Find book
    const book = await Book.findById(borrowing.book);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    const today = new Date();

    // Calculate overdue days
    const dueDate = new Date(borrowing.dueDate);

    const difference = today.getTime() - dueDate.getTime();

    let overdueDays = 0;

    if (difference > 0) {
      overdueDays = Math.ceil(
        difference / (1000 * 60 * 60 * 24)
      );
    }

    // Fine: $0.50 per overdue day
    const finePerDay = 0.5;
    const fine = overdueDays * finePerDay;

    // Update borrowing
    borrowing.returnDate = today;
    borrowing.status = "returned";
    borrowing.fine = fine;

    await borrowing.save();

    // Increase book stock
    book.stock += 1;
    await book.save();

    const result = await Borrowing.findById(borrowing._id)
      .populate("member", "name memberCode")
      .populate("book", "title isbn")
      .populate("issuedBy", "name");
      res.status(200).json({
        success: true,
      message: "Book returned successfully",
      borrowing: result,
      overdueDays,
      fine,
    });
  } catch (error) {
    next(error)
  }
};