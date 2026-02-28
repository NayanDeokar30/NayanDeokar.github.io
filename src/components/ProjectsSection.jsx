import React, { useState } from 'react';
import { ExternalLink, Github, Terminal as TerminalIcon } from 'lucide-react';

const PROJECTS = [
    {
        id: 1,
        title: 'Multi Agent Healthcare Bot',
        desc: 'Developed a HIPAA compliant, agentic healthcare chatbot using LangGraph supervisor architecture, integrating external REST APIs to automate doctor availability and appointments scheduling.',
        tags: ['Python', 'LangGraph', 'Agentic AI', 'REST API'],
        github: '#',
        demo: '#'
    },
    {
        id: 2,
        title: 'AI-Base SaaS',
        desc: 'SaaS platform using FastAPI with core capabilities: Semantic Search, Summarization, and RAG Q&A. Reduced recruiter manual review by 70% using structured JSON extraction from resumes/JDs.',
        tags: ['FastAPI', 'RAG', 'LLM', 'Auth0'],
        github: '#',
        demo: null
    },
    {
        id: 3,
        title: 'QueryGPT',
        desc: 'AI powered application using FastAPI and Groq LLM to translate natural language into SQL. Supports PostgreSQL, MySQL, and MongoDB along with dynamic schema detection.',
        tags: ['FastAPI', 'Prompt Engineering', 'SQL', 'Groq'],
        github: '#',
        demo: null
    },
    {
        id: 4,
        title: 'Stock Price Prediction System',
        desc: 'Time series forecasting platform featuring automated retraining, batch inference, and CI/CD pipelines. Optimized an XGBoost model resolving a 12% baseline accuracy improvement.',
        tags: ['XGBoost', 'MLflow', 'Docker', 'AWS'],
        github: '#',
        demo: null
    }
];

const ALL_TAGS = Array.from(new Set(PROJECTS.flatMap(p => p.tags)));

const ProjectsSection = () => {
    const [filter, setFilter] = useState('All');

    const filteredProjects = filter === 'All'
        ? PROJECTS
        : PROJECTS.filter(p => p.tags.includes(filter));

    return (
        <section id="projects" className="py-20 px-4 md:px-8 border-b border-terminal-border">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-8">
                    <span className="text-pink-500 font-mono text-xl">{'>'}</span>
                    <h2 className="text-2xl font-bold tracking-widest text-white">ls ./projects</h2>
                </div>

                <div className="mb-8 flex flex-wrap gap-4 items-center">
                    <span className="text-terminal-textDim font-mono">Filter:</span>
                    {['All', ...ALL_TAGS].map(tag => (
                        <button
                            key={tag}
                            onClick={() => setFilter(tag)}
                            className={`font-mono text-sm px-3 py-1 border rounded transition-colors ${filter === tag
                                    ? 'bg-terminal-accent text-black border-terminal-accent'
                                    : 'bg-transparent text-terminal-text border-terminal-border hover:border-terminal-textDim'
                                }`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredProjects.map(project => (
                        <div key={project.id} className="group bg-black/40 border border-terminal-border rounded p-6 hover:border-terminal-accent transition-colors relative overflow-hidden flex flex-col h-full">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-terminal-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-bold text-white group-hover:text-terminal-accent transition-colors">
                                    {project.title}
                                </h3>
                                <div className="flex gap-3 text-terminal-textDim">
                                    <a href={project.github} className="hover:text-white transition-colors" title="GitHub Repo"><Github size={20} /></a>
                                    {project.demo && (
                                        <a href={project.demo} className="hover:text-white transition-colors" title="Live Demo"><ExternalLink size={20} /></a>
                                    )}
                                </div>
                            </div>

                            <p className="text-terminal-text mb-6 flex-grow leading-relaxed">
                                {project.desc}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tags.map(tag => (
                                    <span key={tag} className="text-xs font-mono text-terminal-textDim bg-terminal-border/30 px-2 py-1 rounded">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
