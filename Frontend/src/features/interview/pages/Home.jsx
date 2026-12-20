import React, {useState, useRef} from "react";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router";

function Home() {
  const navigate = useNavigate();
  const { loading, generateReport, reports } = useInterview();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [formError, setFormError] = useState("");
  const resumeInputRef = useRef(null);

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current?.files?.[0];
    if (!jobDescription.trim()) {
      setFormError("Please enter the job description.");
      return;
    }

    if (!resumeFile && !selfDescription.trim()) {
      setFormError("Upload a PDF resume or enter a self-description.");
      return;
    }

    setFormError("");
    try {
      const report = await generateReport({ selfDescription, jobDescription, resumeFile });
      navigate(`/interview/${report.interviewReport._id}`);
    } catch (error) {
      console.error("Failed to generate report:", error);
      setFormError(error.response?.data?.message || "Failed to generate your interview plan. Please try again.");
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="mx-auto w-full max-w-sm rounded-md border border-blue-300 p-4">
        <div className="flex animate-pulse space-x-4">
          <div className="size-10 rounded-full bg-gray-200"></div>
          <div className="flex-1 space-y-6 py-1">
            <div className="h-2 rounded bg-gray-200"></div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 h-2 rounded bg-gray-200"></div>
                <div className="col-span-1 h-2 rounded bg-gray-200"></div>
              </div>
              <div className="h-2 rounded bg-gray-200"></div>
            </div>
          </div>
        </div>
      </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#080d15] text-white px-4 py-8 flex flex-col items-center">

      {/* Page Heading */}
      <div className="text-center mb-8 max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Create Your Custom{" "}
          <span className="bg-linear-to-r from-[#f52b78] to-[#ed3c7f] bg-clip-text text-transparent">
            Interview Plan
          </span>
        </h1>

        <p className="text-gray-400 text-base md:text-base leading-relaxed">
          Let our AI analyze the job requirements and your unique profile
          to build a winning strategy.
        </p>
      </div>

      {/* Main Form Card */}
      <div className="w-full max-w-4xl  bg-[#151e28] border border-[#2a3545] rounded-2xl overflow-hidden shadow-2xl">

        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* Left Section: Job Description */}
          <section className="p-5 md:p-7 md:border-r border-[#2a3545]">

            <div className="flex items-center justify-between mb-3">
              <h2 className="flex items-center gap-2 text-xl font-semibold">
                <span className="text-[#fa2878] text-2xl">▣</span>
                Target Job Description
              </h2>

              <span className="text-[#ff4b92] bg-[#43142a] px-3 py-1 rounded-md text-xs font-bold">
                REQUIRED
              </span>
            </div>

            <textarea
              onChange={(e) => setJobDescription(e.target.value)}
              name="jobDescription"
              id="jobDescription"
              maxLength={5000}
              value={jobDescription}
              placeholder="Paste the full job description here...

e.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'"
              className="w-full h-96 md:h-120 resize-none rounded-xl bg-[#242b40] border border-[#30394c] p-5 text-[#e5e8ef] placeholder:text-[#929bad] focus:outline-none focus:border-[#fa2878] focus:ring-1 focus:ring-[#fa2878] transition-colors"
            />

            <div className="text-right text-sm text-[#929bad] mt-1">
              {jobDescription.length} / 5000 chars
            </div>
          </section>

          {/* Right Section: User Profile */}
          <section className="p-5 md:p-7">

            <h2 className="flex items-center gap-3 text-xl font-semibold mb-6">
              <span className="text-[#fa2878] text-2xl">♙</span>
              Your Profile
            </h2>

            {/* Resume Upload */}
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <label className="font-semibold">
                  Upload Resume
                </label>

                <span className="text-[#ff4b92] bg-[#43142a] px-3 py-1 rounded-md text-xs font-bold">
                  BEST RESULTS
                </span>
              </div>

              <label
                htmlFor="resume"
                className="relative flex flex-col items-center justify-center h-40 rounded-xl border-2 border-dashed border-[#465064] bg-[#242b40] hover:border-[#fa2878] hover:bg-[#292e46] transition-all cursor-pointer"
              >
                <input
                  type="file"
                  name="resume"
                  id="resume"
                  accept=".pdf,application/pdf"
                  ref={resumeInputRef}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-10 h-10 text-[#fa2878] mb-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 0115.9 6L16 6a5 5 0 011 9.9M12 12l-4 4m4-4l4 4m-4-4v9"
                  />
                </svg>

                <p className="font-semibold text-[#e5e8ef]">
                  Click to upload or drag & drop
                </p>

                <p className="text-sm text-[#929bad] mt-1">
                  PDF (Max 5MB)
                </p>
              </label>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-[#30394c]" />
              <span className="text-[#929bad] text-sm font-medium">OR</span>
              <div className="flex-1 h-px bg-[#30394c]" />
            </div>

            {/* Self Description */}
            <div>
              <label
                htmlFor="selfDescription"
                className="block font-semibold mb-4"
              >
                Quick Self-Description
              </label>

              <textarea
                onChange={(e) => setSelfDescription(e.target.value)}
                name="selfDescription"
                id="selfDescription"
                value={selfDescription}
                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                className="w-full h-28 resize-none rounded-xl bg-[#242b40] border border-[#fa2878] p-5 text-[#e5e8ef] placeholder:text-[#929bad] focus:outline-none focus:border-[#ff4b92] focus:ring-1 focus:ring-[#fa2878] transition-colors"
              />
            </div>

            {/* Information Message */}
            <div className="flex items-start gap-3 mt-4 p-4 rounded-xl bg-[#1d3156] border border-[#35527c] text-[#a9c7ff]">
              <span className="text-lg text-[#69a8ff]">ⓘ</span>

              <p className="text-sm leading-relaxed">
                Either a <strong>Resume</strong> or a{" "}
                <strong>Self Description</strong> is required to generate
                a personalized plan.
              </p>
            </div>
          </section>
        </div>

        {/* Bottom Action Section */}
        <div className="border-t border-[#2a3545] p-5 md:px-7 flex flex-col sm:flex-row items-center justify-between gap-5">

          <p className="text-[#929bad] text-sm font-medium text-center sm:text-left">
            AI-Powered Strategy Generation · Approx 30s
          </p>

          <div className="flex w-full flex-col items-center gap-2 sm:w-auto">
            {formError && (
              <p role="alert" className="text-center text-sm text-[#ff8c91]">
                {formError}
              </p>
            )}
            <button
              onClick={handleGenerateReport}
              type="button"
              className="cursor-pointer w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-linear-to-r from-[#ff2676] to-[#f00767] hover:from-[#f51c6b] hover:to-[#df005d] text-white font-bold shadow-lg shadow-[#f00767]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>★</span>
              Generate My Interview Strategy
            </button>
          </div>
        </div>
      </div>

      {/* Display Existing Reports */}
      <div className="w-full max-w-4xl mt-8">
        <h2 className="text-xl font-semibold mb-4">Your Previous Reports</h2>
        {reports.length > 0 ? (
          <ul className="space-y-4">
            {reports.map((report) => (
              <li
                key={report._id}
                className="bg-[#151e28] border border-[#2a3545] rounded-xl p-4 hover:bg-[#1a2533] transition-colors cursor-pointer"
                onClick={() => navigate(`/interview/${report._id}`)}
              >
                <p className="text-[#e5e8ef] font-medium">{report.title || "Untitled Report"}</p>
                <p className="text-[#929bad] text-sm mt-1">
                  Generated on: {new Date(report.createdAt).toLocaleString().replace(",", " at")}
                </p>
                <p className="text-sm text-[#ff8c91]">
                  Match Score: {report.matchingScore || "N/A"}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[#929bad] text-sm">
            You haven't generated any reports yet.
          </p>
        )}
      </div>
      {/* Footer */}
      <footer className="flex flex-wrap justify-center gap-8 mt-8 text-[#858d9b] text-sm">
        <a href="#" className="hover:text-[#ff4b92] transition-colors">
          Privacy Policy
        </a>

        <a href="#" className="hover:text-[#ff4b92] transition-colors">
          Terms of Service
        </a>

        <a href="#" className="hover:text-[#ff4b92] transition-colors">
          Help Center
        </a>
      </footer>
    </main>
  );
}

export default Home;
