import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const PROJECTS = [
    {
        title: 'QueryGPT',
        date: 'April 2025',
        bullets: [
            'Developed an AI powered application using FastAPI and Groq LLM to translate natural language queries into SQL and execute them across PostgreSQL, MySQL, and MongoDB.',
            'Designed backend to dynamically handle database connections and visualized results using Matplotlib and Plotly.',
            'Implemented dynamic LLM based schema awareness to mitigate schema drift problems.'
        ]
    },
    {
        title: 'Stock Price Prediction',
        date: 'December 2024',
        bullets: [
            'Built a stock price prediction platform for time series forecasting featuring automated retraining and DVC data versioning.',
            'Setup CI/CD workflows using GitHub Actions, Docker and MLflow to automate model deployments.',
            'Trained an XGBoost model that improved prediction accuracy by 12% compared to baseline tracking.'
        ]
    }
];

const ProjectsCommand = () => {
    return (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full max-w-5xl mt-2">
            {PROJECTS.map((project, idx) => (
                <div key={idx} className="bg-black/30 border border-terminal-border/50 rounded p-6 flex flex-col relative overflow-hidden group hover:border-terminal-accent/50 transition-colors">
                    <div className="flex justify-between items-start mb-4 border-b border-terminal-border/30 pb-3">
                        <h3 className="text-xl font-bold text-white group-hover:text-terminal-accent transition-colors">
                            {project.title}
                        </h3>
                        <span className="text-terminal-textDim font-mono text-sm">{project.date}</span>
                    </div>

                    <ul className="text-terminal-text leading-relaxed space-y-3 list-none pl-0 flex-grow">
                        {project.bullets.map((bullet, idy) => (
                            <li key={idy} className="relative pl-5 before:content-['*'] before:absolute before:left-0 before:text-pink-500 font-mono text-sm">
                                {bullet}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-6 flex items-center justify-end gap-3 text-terminal-textDim">
                        <a href="#" className="flex items-center gap-1 hover:text-white transition-colors border border-terminal-border px-2 py-1 rounded bg-black/40 text-xs uppercase" title="GitHub Repo"><Github size={14} /> Source</a>
                        <a href="#" className="flex items-center gap-1 hover:text-white transition-colors border border-terminal-border px-2 py-1 rounded bg-black/40 text-xs uppercase" title="Live Demo"><ExternalLink size={14} /> Demo</a>
                    </div>
                </div>
            ))}
            <div className="xl:col-span-2 text-center text-terminal-textDim font-mono mt-4 italic">
                (Note: For work projects involving LangGraph & SaaS platforms, refer to the <span className="text-white border border-terminal-border px-1 bg-black/40 rounded">experience</span> command).
            </div>
        </div>
    );
};

export default ProjectsCommand;
