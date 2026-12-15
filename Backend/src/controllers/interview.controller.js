const pdfParse = require('pdf-parse');
const GenerateInterviewReport  = require('../services/ai.service');
const interviewReportModel = require('../models/interviewReport.model');

/**
 * @desc Generate an interview report based on user self-description, resume PDF, and job description
 */

async function generateInterviewReportController(req, res) {
    const resumeFile = req.file; // Access the uploaded resume file
    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(resumeFile.buffer))).getText(); // Parse the PDF content from the buffer

    const selfDescription = req.body.selfDescription;
    const jobDescription = req.body.jobDescription;

    const interviewReportByAi = await GenerateInterviewReport({resume : resumeContent.text, selfDescription, jobDescription});

    // Save the interview report to the database
    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resumeText: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAi
    });
    res.status(201).json({
        message: 'Interview report generated successfully', 
        interviewReport
    });
}

/**
 * @desc Get the interview report by interview ID
 */

async function getInterviewReportByIdController(req, res) {
    const { interviewId } = req.params;

    const interviewReport = await interviewReportModel.findById({ _id: interviewId, user: req.user.id });

    if (!interviewReport) {
        return res.status(404).json({ message: 'Interview report not found' });
    }

    res.status(200).json({ 
        message: 'Interview report retrieved successfully',
        interviewReport 
    });
}

/**
 * @desc Get all interview reports for the authenticated user
 */

async function getAllInterviewReportsController(req, res) {
    const userId = req.user.id;
    
    const interviewReports = await interviewReportModel.find({ user: userId }).sort({ createdAt: -1 })
    .select('-resumeText -selfDescription -jobDescription -interviewQuestions -behavioralQuestions -skillsGaps -preparationPlan -__v');

    res.status(200).json({ 
        message: 'Interview reports retrieved successfully',
        interviewReports 
    });
}

module.exports = {
    generateInterviewReportController,
    getInterviewReportByIdController,
    getAllInterviewReportsController
}