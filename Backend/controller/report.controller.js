const Borrowing = require("../models/borrowing.model");
const Book = require("../models/book.model");
const Member = require("../models/member.model");
const User = require("../models/user.model");

exports.getDashboardReport = async (req, res) => {
  try {
    // =========================
    // Date
    // =========================

    const now = new Date();

    // Start of today
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );

    // Start of tomorrow
    const startOfTomorrow = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1
    );

    // Start of current month
    const startOfMonth = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );

    // Start of next month
    const startOfNextMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      1
    );

    // =========================
    // Total Books
    // =========================

    const totalBooks = await Book.countDocuments();
    const totalCopiesResult = await Book.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$stock" },
        },
      },
    ]);
    const totalCopies = totalCopiesResult[0]?.total || 0;

    // =========================
    // Total Members
    // =========================

    const totalMembers = await Member.countDocuments();

    // =========================
    // Total Users
    // =========================

    const totalUser = await User.countDocuments();

    // =========================
    // Total Borrow Today
    // =========================

    const totalBorrowToday = await Borrowing.countDocuments({
      borrowDate: {
        $gte: startOfToday,
        $lt: startOfTomorrow,
      },
    });

    // =========================
    // Borrowed Books
    // =========================

    const borrowedBooks = await Borrowing.countDocuments({
      status: "borrowed",
    });

    // =========================
    // Overdue Books
    // =========================

    const overdueBooks = await Borrowing.countDocuments({
      status: "overdue",
    });

    // =========================
    // Returned Books
    // =========================

    const returnedBooks = await Borrowing.countDocuments({
      status: "returned",
    });

    // =========================
    // Total Monthly Fine
    // =========================

    const monthlyFineResult = await Borrowing.aggregate([
      {
        $match: {
          returnDate: {
            $gte: startOfMonth,
            $lt: startOfNextMonth,
          },
          fine: {
            $gt: 0,
          },
        },
      },
      {
        $group: {
          _id: null,
          total: {
            $sum: "$fine",
          },
        },
      },
    ]);

    const totalMonthlyFine =
      monthlyFineResult.length > 0
        ? monthlyFineResult[0].total
        : 0;

    // =========================
    // Last Five Borrowed
    // =========================

    const lastFiveBorrowed = await Borrowing.find()
      .sort({ borrowDate: -1 })
      .limit(5)
      .populate("member", "name memberCode")
      .populate("book", "title isbn")
      .populate("issuedBy", "name");

    // =========================
    // Response
    // =========================

    res.status(200).json({
      success: true,
      data: {
        totalBorrowToday,
        totalUser,
        totalMonthlyFine,

        totalBooks,
        totalCopies,
        totalMembers,
        borrowedBooks,
        overdueBooks,
        returnedBooks,

        lastFiveBorrowed,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get dashboard report",
      error: error.message,
    });
  }
};

exports.borrowingReportIn30Days = async (req, res, next) => {
  try {
    const today = new Date();

    const startDate = new Date(today);
    startDate.setHours(0, 0, 0, 0);
    startDate.setDate(startDate.getDate() - 29);

    const endDate = new Date(today);
    endDate.setHours(23, 59, 59, 999);

    const borrowings = await Borrowing.aggregate([
      {
        $match: {
          borrowDate: {
            $gte: startDate,
            $lte: endDate,
          },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$borrowDate",
              timezone: "+07:00",
            },
          },
          totalBorrowed: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ]);

    const borrowingMap = {};

    borrowings.forEach((item) => {
      borrowingMap[item._id] = item.totalBorrowed;
    });

    const result = [];

    for (let i = 0; i < 30; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");

      const dateString = `${year}-${month}-${day}`

      result.push({
        date: dateString,
        totalBorrowed: borrowingMap[dateString] || 0,
      });
    }

    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    next(error);
  }
};