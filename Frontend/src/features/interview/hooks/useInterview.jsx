import { getAllInterviewReports, getInterviewReportById, generateInterviewReport} from "../services/interview.api"
import { useCallback, useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router"

export const useInterview = () => {
    const { interviewId } = useParams();

    const context = useContext(InterviewContext);
    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context;

    const generateReport = useCallback(async ({selfDescription, jobDescription, resumeFile}) => {
        setLoading(true);
        try {
            const report = await generateInterviewReport(selfDescription, jobDescription, resumeFile);
            setReport(report.interviewReport);
            return report;
        } catch (error) {
            console.error("Error generating interview report:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, [setLoading, setReport]);

    const getReportById = useCallback(async (interviewId) => {
        setLoading(true);
        try {
            const report = await getInterviewReportById(interviewId);
            setReport(report.interviewReport);
            return report;
        } catch (error) {
            console.error("Error fetching interview report by ID:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, [setLoading, setReport]);

    const getAllReports = useCallback(async () => {
        setLoading(true);
        try {
            const reports = await getAllInterviewReports();
            setReports(reports.interviewReports);
            return reports;
        } catch (error) {
            console.error("Error fetching all interview reports:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, [setLoading, setReports]);

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId).catch(error => {
                console.error("Failed to load interview report:", error);
            });
        } else {
            getAllReports().catch(error => {
                console.error("Failed to load interview reports:", error);
            });
        }
    }, [interviewId, getAllReports, getReportById]);

    return { loading, report, reports, getAllReports, getReportById, generateReport };
}