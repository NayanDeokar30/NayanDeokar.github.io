import React from 'react';

const ExperienceCommand = () => {
    return (
        <div className="relative border-l-2 border-terminal-border/50 ml-3 lg:ml-0 space-y-8 w-full max-w-3xl mt-2">
            <div className="relative pl-8 bg-black/20 p-4 border border-terminal-border/50 rounded">
                <div className="absolute w-4 h-4 rounded-full bg-terminal-accent left-[-26px] top-5 shadow-[0_0_10px_#00ffcc] border-2 border-black"></div>

                <div className="flex flex-col mb-4">
                    <h3 className="text-xl font-bold text-white">Associate Data Scientist</h3>
                    <div className="flex flex-col md:flex-row md:items-center gap-2 mt-1">
                        <h4 className="text-pink-500 font-mono">@ Codiant Software Technologies, Indore</h4>
                        <span className="hidden md:inline text-terminal-textDim">|</span>
                        <span className="text-terminal-textDim font-mono text-sm">Feb 2025 – Present</span>
                    </div>
                </div>

                <ul className="text-terminal-text leading-relaxed space-y-4 list-none pl-0">
                    <li className="relative pl-4 before:content-['>'] before:absolute before:left-0 before:text-terminal-textDim">
                        <span className="font-bold text-white">Multi Agent Healthcare Bot:</span> Developed HIPAA compliant, agentic healthcare chatbot using LangGraph supervisor architecture, integrating external REST APIs to automate doctor availability checks and appointments. Streamlined appointment booking by ~65%.
                    </li>
                    <li className="relative pl-4 before:content-['>'] before:absolute before:left-0 before:text-terminal-textDim">
                        <span className="font-bold text-white">AI-Base SaaS:</span> Built a SaaS platform using FastAPI with core capabilities: Semantic Search, Summarization, Interrogation (RAG Q&A), and Report Generation enabling enterprise users to retrieve insights 40% faster.
                    </li>
                    <li className="relative pl-4 before:content-['>'] before:absolute before:left-0 before:text-terminal-textDim">
                        Implemented an LLM document intelligence pipeline extracting structured JSON data from Resumes/JDs via classification, reducing manual recruiter review by 70%.
                    </li>
                    <li className="relative pl-4 before:content-['>'] before:absolute before:left-0 before:text-terminal-textDim">
                        Implemented Natural Language to Cypher Query translation for Graph database interrogation using a Neo4j MCP server.
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default ExperienceCommand;
