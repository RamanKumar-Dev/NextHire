import React, { useState } from 'react'

// ── Mock Data ─────────────────────────────────────────────────────────────────
const REPORT = {
    matchScore: 88,
    technicalQuestions: [
        {
            question: 'Explain the Node.js event loop and how it handles asynchronous I/O operations.',
            intention: 'To assess the candidate\'s deep understanding of Node.js internal architecture and non-blocking I/O.',
            answer: 'The candidate should explain the different phases of the event loop (timers, pending callbacks, idle/prepare, poll, check, close). They should mention how Libuv handles the thread pool and how the callback queue works with the call stack to ensure performance without blocking the main thread.',
        },
        {
            question: 'How do you optimize a MongoDB aggregation pipeline for high-volume data?',
            intention: 'To test practical experience with database performance and the candidate\'s claim of reducing response times by 35%.',
            answer: 'Focus on using $match as early as possible to reduce the dataset, ensuring fields used in $match and $sort are indexed, and avoiding $unwind if possible as it inflates the document count. Mention the use of \'explain()\' to analyze execution plans.',
        },
        {
            question: 'Can you describe the Cache-Aside pattern and when you would use Redis in a Node.js application?',
            intention: 'To evaluate the candidate\'s understanding of caching strategies, given their basic knowledge of Redis.',
            answer: 'The candidate should explain that the application first checks the cache; if data is missing (cache miss), it fetches from the DB, stores it in the cache, and returns it. They should discuss TTL (Time to Live) and cache invalidation strategies to prevent stale data.',
        },
        {
            question: 'What are the challenges of migrating a monolithic application to a modular service-based architecture?',
            intention: 'To explore the candidate\'s experience with architectural changes and service boundaries.',
            answer: 'Discuss data consistency across services, communication overhead (REST vs gRPC), service discovery, and the complexity of managing multiple deployments.',
        },
    ],
    behavioralQuestions: [
        {
            question: 'Describe a time when you had to optimize a piece of code that was causing production delays. How did you identify the bottleneck?',
            intention: 'To evaluate problem-solving skills and the use of monitoring/profiling tools.',
            answer: 'The candidate should use the STAR method. They should mention using tools like Chrome DevTools, New Relic, or MongoDB Atlas Profiler, the specific metrics they looked at, and the measurable impact of their fix.',
        },
        {
            question: 'How do you approach learning a new technology, such as your recent work with the Gemini API?',
            intention: 'To assess adaptability and the ability to stay updated with industry trends.',
            answer: 'The candidate should describe their process: reading official documentation, building a proof-of-concept, understanding the limitations, and eventually integrating it into a structured project.',
        },
    ],
    skillGaps: [
        { skill: 'Message Queues (Kafka/RabbitMQ)', severity: 'high' },
        { skill: 'Advanced Docker & CI/CD Pipelines', severity: 'medium' },
        { skill: 'Distributed Systems Design', severity: 'medium' },
        { skill: 'Production-level Redis management', severity: 'low' },
    ],
    preparationPlan: [
        { day: 1, focus: 'Node.js Internals & Streams', tasks: ['Deep dive into the Event Loop phases and process.nextTick vs setImmediate.', 'Practice implementing Node.js Streams for handling large data sets.'] },
        { day: 2, focus: 'Advanced MongoDB & Indexing', tasks: ['Study Compound Indexes, TTL Indexes, and Text Indexes.', 'Practice writing complex Aggregation pipelines and using the .explain(\'executionStats\') method.'] },
        { day: 3, focus: 'Caching & Redis Strategies', tasks: ['Read about Redis data types beyond strings (Sets, Hashes, Sorted Sets).', 'Implement a Redis-based rate limiter or a caching layer for a sample API.'] },
        { day: 4, focus: 'System Design & Microservices', tasks: ['Study Microservices communication patterns (Synchronous vs Asynchronous).', 'Learn about the API Gateway pattern and Circuit Breakers.'] },
        { day: 5, focus: 'Message Queues & DevOps Basics', tasks: ['Watch introductory tutorials on RabbitMQ or Kafka.', 'Dockerize a project and write a simple GitHub Actions workflow for CI.'] },
        { day: 6, focus: 'Data Structures & Algorithms', tasks: ['Solve 5-10 Medium LeetCode problems focusing on Arrays, Strings, and Hash Maps.', 'Review common sorting and searching algorithms.'] },
        { day: 7, focus: 'Mock Interview & Project Review', tasks: ['Conduct a mock interview focusing on explaining the Real-time Chat Application architecture.', 'Prepare concise summaries for all work experience bullets.'] },
    ],
}

const NAV_ITEMS = [
    { id: 'technical', label: 'Technical Questions', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>) },
    { id: 'behavioral', label: 'Behavioral Questions', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>) },
    { id: 'roadmap', label: 'Road Map', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>) },
]

// ── Sub-components ────────────────────────────────────────────────────────────
const QuestionCard = ({ item, index }) => {
    const [open, setOpen] = useState(false)
    return (
        <div className="overflow-hidden rounded-xl border border-[#2a3542] bg-[#17212c]">
            <button
                type="button"
                aria-expanded={open}
                className="flex w-full items-center gap-3 p-4 text-left"
                onClick={() => setOpen(o => !o)}
            >
                <span className="shrink-0 text-[13px] font-bold text-[#f04b89]">Q{index + 1}</span>
                <span className="flex-1 text-sm leading-6 text-[#e5e9ef]">{item.question}</span>
                <span className={`inline-flex shrink-0 text-[#8e9aa8] transition-transform ${open ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </span>
            </button>
            {open && (
                <div className="grid gap-4 px-4 pb-4 pl-12 text-[13px] leading-6 text-[#aab4c0]">
                    <div>
                        <span className="text-[11px] font-bold uppercase text-[#d7ad61]">Intention</span>
                        <p className="mt-1">{item.intention}</p>
                    </div>
                    <div>
                        <span className="text-[11px] font-bold uppercase text-[#72c994]">Model Answer</span>
                        <p className="mt-1">{item.answer}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

const RoadMapDay = ({ day }) => (
    <div className="relative mb-6 pl-9">
        <span aria-hidden="true" className="absolute -left-2.25 top-1 size-4.5 rounded-full border-[3px] border-[#e83b7a] bg-[#131c26]" />
        <div className="flex min-h-7 flex-wrap items-center gap-3">
            <span className="shrink-0 rounded-full border border-[#54213e] bg-[#391d35] px-3 py-1 text-xs font-bold text-[#f24b8c]">
                Day {day.day}
            </span>
            <h3 className="m-0 text-[15px] font-bold text-[#edf0f4] sm:text-[17px]">{day.focus}</h3>
        </div>
        <ul className="mt-2.5 grid list-none gap-2 p-0 text-[13px] leading-6 text-[#a5aeba] sm:text-sm">
            {day.tasks.map((task, i) => (
                <li key={i} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#84909e]" />
                    {task}
                </li>
            ))}
        </ul>
    </div>
)

// ── Main Component ────────────────────────────────────────────────────────────
const Interview = () => {
    const [activeNav, setActiveNav] = useState('roadmap')

    const scoreColor =
        REPORT.matchScore >= 80 ? 'border-[#52cc73]' :
        REPORT.matchScore >= 60 ? 'border-[#e9af46]' : 'border-[#ed626b]'

    const skillColors = {
        high: 'border-[#633843] bg-[#3b252f] text-[#f17d83]',
        medium: 'border-[#5c4a31] bg-[#393326] text-[#e8b652]',
        low: 'border-[#315343] bg-[#1d382f] text-[#69c986]',
    }

    return (
        <div className="min-h-screen bg-[#0a1018] p-1 text-[#e7ebf1]">
            <div className="grid min-h-[calc(100vh-8px)] grid-cols-1 overflow-hidden border border-[#2a3542] bg-[#131c26] lg:h-[calc(100vh-8px)] lg:min-h-160 lg:grid-cols-[220px_minmax(0,1fr)] lg:rounded-[22px] xl:grid-cols-[minmax(230px,18%)_minmax(0,1fr)_minmax(280px,18%)]">

                {/* ── Left Nav ── */}
                <nav className="flex gap-1 overflow-x-auto border-b border-[#2a3542] p-3 lg:block lg:overflow-visible lg:border-b-0 lg:border-r lg:px-3.5 lg:py-9.5 xl:px-5.5">
                    <p className="mb-4.5 hidden px-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-[#8b95a3] lg:block">
                        Sections
                    </p>
                    {NAV_ITEMS.map(item => (
                        <button
                            key={item.id}
                            className={`my-0 flex w-max shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-left text-[13px] font-semibold transition-colors lg:my-1.25 lg:w-full lg:gap-3 lg:px-3.5 lg:py-3.25 lg:text-[15px] ${
                                activeNav === item.id
                                    ? 'bg-[#321b34] text-[#fa4a8d] shadow-[inset_0_0_20px_rgb(240_55_125/8%)]'
                                    : 'text-[#a4adba] hover:bg-[#1b2531] hover:text-[#f0f2f6]'
                            }`}
                            onClick={() => setActiveNav(item.id)}
                        >
                            <span className="inline-flex">{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="hidden" />

                {/* ── Center Content ── */}
                <main className="min-h-0 min-w-0 overflow-y-auto px-5 py-7 [scrollbar-color:#394655_transparent] scrollbar-thin md:px-7.5 lg:px-7.5 lg:py-9.5 xl:px-[clamp(28px,5.5vw,96px)]">
                    {activeNav === 'technical' && (
                        <section>
                            <div className="flex flex-wrap items-center gap-2.5 border-b border-[#2a3542] pb-5 sm:gap-4">
                                <h2 className="m-0 text-[19px] font-bold tracking-tight text-[#f0f2f6] sm:text-[22px]">Technical Questions</h2>
                                <span className="whitespace-nowrap rounded-full border border-[#293746] bg-[#1a2531] px-3 py-1 text-[13px] text-[#9aa5b3]">
                                    {REPORT.technicalQuestions.length} questions
                                </span>
                            </div>
                            <div className="mt-6 grid gap-3.5">
                                {REPORT.technicalQuestions.map((q, i) => (
                                    <QuestionCard key={i} item={q} index={i} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'behavioral' && (
                        <section>
                            <div className="flex flex-wrap items-center gap-2.5 border-b border-[#2a3542] pb-5 sm:gap-4">
                                <h2 className="m-0 text-[19px] font-bold tracking-tight text-[#f0f2f6] sm:text-[22px]">Behavioral Questions</h2>
                                <span className="whitespace-nowrap rounded-full border border-[#293746] bg-[#1a2531] px-3 py-1 text-[13px] text-[#9aa5b3]">
                                    {REPORT.behavioralQuestions.length} questions
                                </span>
                            </div>
                            <div className="mt-6 grid gap-3.5">
                                {REPORT.behavioralQuestions.map((q, i) => (
                                    <QuestionCard key={i} item={q} index={i} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'roadmap' && (
                        <section>
                            <div className="flex flex-wrap items-center gap-2.5 border-b border-[#2a3542] pb-5 sm:gap-4">
                                <h2 className="m-0 text-[19px] font-bold tracking-tight text-[#f0f2f6] sm:text-[22px]">Preparation Road Map</h2>
                                <span className="whitespace-nowrap rounded-full border border-[#293746] bg-[#1a2531] px-3 py-1 text-[13px] text-[#9aa5b3]">
                                    {REPORT.preparationPlan.length}-day plan
                                </span>
                            </div>
                            <div className="relative ml-3 mt-7.5 sm:ml-9.5">
                                <span aria-hidden="true" className="absolute bottom-6 left-0 top-2.5 w-0.5 bg-[#e83b7a]" />
                                {REPORT.preparationPlan.map((day) => (
                                    <RoadMapDay key={day.day} day={day} />
                                ))}
                            </div>
                        </section>
                    )}
                </main>

                <div className="hidden" />

                {/* ── Right Sidebar ── */}
                <aside className="grid grid-cols-1 gap-5 border-t border-[#2a3542] p-5 sm:grid-cols-2 lg:col-span-2 lg:border-l-0 xl:col-span-1 xl:block xl:border-l xl:border-t-0 xl:px-6.75 xl:py-9.5">

                    {/* Match Score */}
                    <div className="flex flex-col items-center">
                        <p className="m-0 self-stretch text-[11px] font-bold uppercase tracking-[0.08em] text-[#8b95a3] sm:text-[13px]">
                            Match Score
                        </p>
                        <div className={`mt-3.5 flex size-25 flex-col items-center justify-center rounded-full border-[5px] text-[#f1f4f7] sm:size-31 ${scoreColor}`}>
                            <span className="text-[30px] font-extrabold leading-none sm:text-4xl">{REPORT.matchScore}</span>
                            <span className="text-sm leading-none text-[#9ca7b4]">%</span>
                        </div>
                        <p className="mt-3 text-center text-sm font-semibold text-[#5bc879]">
                            Strong match for this role
                        </p>
                    </div>

                    <div className="hidden h-px bg-[#2a3542] xl:my-6.75 xl:block" />

                    {/* Skill Gaps */}
                    <div>
                        <p className="m-0 text-[11px] font-bold uppercase tracking-[0.08em] text-[#8b95a3] sm:text-[13px]">
                            Skill Gaps
                        </p>
                        <div className="mt-3 grid gap-2">
                            {REPORT.skillGaps.map((gap, i) => (
                                <span key={i} className={`rounded-lg border px-2 py-2 text-[11px] font-semibold leading-tight sm:px-3 sm:py-2.5 sm:text-[13px] ${skillColors[gap.severity]}`}>
                                    {gap.skill}
                                </span>
                            ))}
                        </div>
                    </div>

                </aside>
            </div>
        </div>
    )
}

export default Interview