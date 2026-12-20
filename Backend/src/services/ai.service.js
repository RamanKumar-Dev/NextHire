const { GoogleGenAI } = require("@google/genai");
const z = require("zod");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

const InterviewReportSchema = {
    type: "object",
    properties: {
        matchingScore: {
            type: "number",
            description: "A score between 0 and 100 indicating how well the candidate's resume and self-description match the job description"
        },
        interviewQuestions: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    question: { type: "string", description: "The technical question can be asked in the interview" },
                    intention: { type: "string", description: "The intention of interviewer behind this question" },
                    answer: { type: "string", description: "How to answer this question effectively, what to include in the answer, what approach to take" }
                },
                required: ["question", "intention", "answer"]
            },
            description: "Technical questions that can be asked in the interview, their intention, and how to answer them effectively"
        },
        behavioralQuestions: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    question: { type: "string", description: "The behavioral question can be asked in the interview" },
                    intention: { type: "string", description: "The intention of interviewer behind this question" },
                    answer: { type: "string", description: "How to answer this question effectively, what to include in the answer, what approach to take" }
                },
                required: ["question", "intention", "answer"]
            },
            description: "Behavioral questions that can be asked in the interview, their intention, and how to answer them effectively"
        },
        skillsGaps: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    skill: { type: "string", description: "The skill that the candidate is lacking" },
                    severity: { type: "string", enum: ["low", "medium", "high"], description: "The severity of the skill gap" }
                },
                required: ["skill", "severity"]
            },
            description: "Skill gaps that the candidate has, and their severity"
        },
        preparationPlan: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    day: { type: "number", description: "The day in the preparation plan, starting from 1" },
                    focus: { type: "string", description: "The main focus of this day in the preparation plan" },
                    task: {
                        type: "array",
                        items: { type: "string" },
                        description: "The tasks to be completed on this day in the preparation plan"
                    }
                },
                required: ["day", "focus", "task"]
            },
            description: "a day-by-day preparation plan for the interview, including the focus of each day and the tasks to be completed on each day"
        },
        title: { type: "string", description: "The title of the job for which the interview is being conducted" },
    },
    required: ["matchingScore", "interviewQuestions", "behavioralQuestions", "skillsGaps", "preparationPlan", "title"]
};

async function GenerateInterviewReport({ resume, selfDescription, jobDescription }) {

    const prompt = `
You are an expert career coach and interviewer. 
You have been given a candidate's resume = ${resume}, self-description = ${selfDescription}, and a job description = ${jobDescription}. 
Your task is to generate a comprehensive interview report that includes the following:
    - A match score between the candidate's resume and the job description
    - Technical questions to ask the candidate
    - Behavioral questions to ask the candidate
    - Skill gaps that the candidate has, and their severity
    - A day-by-day preparation plan for the interview, including the focus of each day and the tasks to be completed on each day
`

    try {
        const response = await ai.interactions.create({
            model: "gemini-3.5-flash-lite",
            input: prompt,
            response_format: {
                type: "text",
                mime_type: "application/json",
                schema: InterviewReportSchema
            },
        });

        console.log("Gemini Response:", JSON.parse(response.output_text));

        return JSON.parse(response.output_text);

    } catch (error) {
        console.error("Gemini API Error:", error);
        throw error;
    }
}

module.exports = GenerateInterviewReport;
