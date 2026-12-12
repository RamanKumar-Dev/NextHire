const pdfParse = require('pdf-parse');
const GenerateInterviewReport  = require('../services/ai.service');
const interviewReportModel = require('../models/interviewReport.model');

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

module.exports = {
    generateInterviewReportController
}