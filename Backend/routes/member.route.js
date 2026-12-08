const express = require("express");

const {
  create,
  findAll,
  findOne,
  update,
  remove,
} = require("../controller/member.controller");

const restrict = require("../guards/restrict.guard");

const router = express.Router();

router
  .route("/")
  .post(restrict("admin"), create)
  .get(restrict("admin", "librarian"), findAll);

router
  .route("/:id")
  .get(restrict("admin", "librarian"), findOne)
  .patch(restrict("admin"), update)
  .delete(restrict("admin"), remove);

module.exports = router;