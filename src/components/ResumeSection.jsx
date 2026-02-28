import React from 'react';
import { Download } from 'lucide-react';

const TIMELINE = [
    {
        year: 'Feb 2025 - Present',
        role: 'Associate Data Scientist',
        company: 'Codiant Software Technologies',
        description: 'Developed HIPAA compliant Agentic Healthcare bots and SaaS AI platforms. Handled architecture involving LangGraph, FastAPI, LLMs, and RAG to automate complex business workflows.'
    },
    {
        year: 'June 2021 - June 2025',
        role: 'B.Tech in Computer Science (Data Science)',
        company: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya',
        description: 'Specialization in Data Science. Engineered scalable ML pipelines, participated in advanced hackathons, and obtained certifications across AWS, NLP, and AI integrations.'
    }
];

const ResumeSection = () => {
    return (
        <section id="resume" className="py-20 px-4 md:px-8 border-b border-terminal-border">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
                    <div className="flex items-center gap-3">
                        <span className="text-pink-500 font-mono text-xl">{'>'}</span>
                        <h2 className="text-2xl font-bold tracking-widest text-white">cat resume.md</h2>
                    </div>

                    <a
                        href="/nayan-resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-terminal-text text-black font-bold font-mono rounded hover:bg-white transition-colors cursor-pointer"
                    >
                        <Download size={18} />
                        <span>View PDF Resume</span>
                    </a>
                </div>

                <div className="relative border-l-2 border-terminal-border/50 ml-3 md:ml-0 space-y-12">
                    {TIMELINE.map((item, idx) => (
                        <div key={idx} className="relative pl-8 md:pl-12">
                            <div className="absolute w-4 h-4 rounded-full bg-terminal-accent left-[-9px] top-1 shadow-[0_0_10px_#00ffcc]"></div>

                            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                                <span className="text-terminal-textDim font-mono text-sm">{item.year}</span>
                                <span className="hidden md:inline text-terminal-border">|</span>
                                <h3 className="text-xl font-bold text-white">{item.role}</h3>
                            </div>

                            <h4 className="text-pink-500 font-mono mb-4">@{item.company}</h4>
                            <p className="text-terminal-text leading-relaxed bg-black/30 p-4 border border-terminal-border/50 rounded">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ResumeSection;
