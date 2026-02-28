import React from 'react';

const SummaryCommand = () => {
    return (
        <div className="flex flex-col md:flex-row gap-8 items-start w-full max-w-4xl p-4 bg-black/20 border border-terminal-border/50 rounded">
            <div className="flex-grow space-y-4 leading-relaxed">
                <p>
                    I am an <span className="text-white font-bold">Associate Data Scientist</span> at Codiant Software Technologies, holding a B.Tech in Computer Science with a specialization in Data Science from Shri Vaishnav Vidyapeeth Vishwavidyalaya.
                </p>
                <p>
                    My expertise lies in building Agentic AI workflows, robust NLP pipelines utilizing LLMs (RAG, structured data extraction), and full-stack Machine Learning scaling from training tracking using MLflow to deploying FastAPI endpoints on AWS.
                </p>
                <p>
                    I appreciate clean code, robust architectures, and creating interactive tools like this terminal portfolio!
                </p>
            </div>

            <div className="w-full md:w-48 flex-shrink-0 flex flex-col items-center">
                <div className="relative w-32 h-32 md:w-48 md:h-48 group">
                    <div className="absolute inset-0 border border-terminal-accent/50 rounded transform translate-x-2 translate-y-2 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300"></div>
                    <div className="absolute inset-0 border border-pink-500/50 rounded transform -translate-x-1 -translate-y-1 opacity-60"></div>
                    <img
                        src="/profile.png"
                        alt="Nayan Deokar"
                        className="relative w-full h-full object-cover rounded border border-terminal-border bg-black/80 z-10 filter grayscale group-hover:grayscale-0 transition-all duration-500"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://ui-avatars.com/api/?name=Nayan+Deokar&background=0a0a0a&color=00ffcc&size=256&font-size=0.33';
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default SummaryCommand;
