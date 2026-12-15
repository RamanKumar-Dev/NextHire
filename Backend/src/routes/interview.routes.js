const express = require("express");
const {authenticateToken} = require("../middlewares/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middlewares/file.middleware");

const interviewRouter = express.Router();

/**
 * @router GET /api/interview
 * @desc generate a new interview report on the basis of user self description 
 * and user resume pdf and job description
 * @access private
 */

interviewRouter.post('/', authenticateToken, upload.single('resume'), interviewController.generateInterviewReportController);

/**
 * @router GET /api/interview/report/:interviewId
 * @desc get the interview report by interview ID
 * @access private
 */
interviewRouter.get('/report/:interviewId', authenticateToken, interviewController.getInterviewReportByIdController);

/**
 * @router GET /api/interview
 * @desc get all interview reports for the authenticated user
 * @access private
 */
interviewRouter.get('/', authenticateToken, interviewController.getAllInterviewReportsController);

module.exports = interviewRouter;