import React from 'react';

const SkillsCommand = () => {
    const skillCategories = [
        {
            category: "Programming & Core",
            skills: ['Python', 'FastAPI', 'SQL']
        },
        {
            category: "Machine Learning",
            skills: ['Scikit Learn', 'XGBoost', 'Random Forest', 'Logistic Regression', 'Time Series Forecasting', 'Anomaly Detection', 'NLP']
        },
        {
            category: "Generative AI",
            skills: ['LangChain', 'LangGraph', 'Agentic AI', 'Prompt Engineering', 'RAG', 'Grounding & Evaluation']
        },
        {
            category: "Analytics & Visualization",
            skills: ['Power BI', 'Plotly', 'Matplotlib', 'Data Storytelling']
        },
        {
            category: "Cloud & MLOps",
            skills: ['AWS', 'Docker', 'Git', 'GitHub Actions', 'MLflow', 'MCP']
        }
    ];

    return (
        <div className="w-full max-w-3xl space-y-6 bg-black/20 border border-terminal-border/50 p-6 rounded">
            {skillCategories.map((group, idx) => (
                <React.Fragment key={idx}>
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-8">
                        <h3 className="text-pink-500 w-48 shrink-0 font-bold">{group.category}</h3>
                        <div className="flex flex-wrap gap-2">
                            {group.skills.map(skill => (
                                <span key={skill} className="text-sm px-2 py-0.5 bg-terminal-border/40 border border-terminal-border rounded text-terminal-accent cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                    {idx < skillCategories.length - 1 && <div className="border-b border-terminal-border/30 w-full" />}
                </React.Fragment>
            ))}
        </div>
    );
};

export default SkillsCommand;
