const express = require("express")
const { getDashboardReport,borrowingReportIn30Days } = require("../controller/report.controller")
const restrict = require("../guards/restrict.guard")

const router = express.Router()

router.get("/generalReport",restrict("admin"), getDashboardReport)
router.get("/borrowing-report-in-30days",restrict("admin"), borrowingReportIn30Days)


module.exports = router