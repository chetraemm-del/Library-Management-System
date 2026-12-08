const express = require("express");

const {
	borrowBook,
	getBorrowings,
	returnBook,
} = require("../controller/borrowing.controller");

const restrict = require("../guards/restrict.guard");

const router = express.Router();

router
	.route("/")
	.post(restrict("admin", "librarian"), borrowBook)
	.get(restrict("admin", "librarian"), getBorrowings);

router
	.route("/:id/return")
	.patch(restrict("admin", "librarian"), returnBook);

module.exports = router;
