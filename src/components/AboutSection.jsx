import React from 'react';

const SKILLS = [
    'Python', 'FastAPI', 'SQL', 'Scikit-Learn', 'XGBoost', 'LangChain',
    'LangGraph', 'Agentic AI', 'RAG', 'Power BI', 'AWS', 'Docker', 'MLflow'
];

const AboutSection = () => {
    return (
        <section id="about" className="py-20 px-4 md:px-8 border-b border-terminal-border">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-start">
                <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-8">
                        <span className="text-pink-500 font-mono text-xl">{'>'}</span>
                        <h2 className="text-2xl font-bold tracking-widest text-white">cat about_me.txt</h2>
                    </div>

                    <div className="space-y-6 text-terminal-text bg-black/30 p-6 rounded border border-terminal-border/50">
                        <p className="leading-relaxed">
                            I am an Associate Data Scientist at Codiant Software Technologies, holding a B.Tech in Computer Science with a specialization in Data Science from Shri Vaishnav Vidyapeeth Vishwavidyalaya.
                        </p>
                        <p className="leading-relaxed">
                            My expertise lies in building Agentic AI workflows, robust NLP pipelines utilizing LLMs (RAG, structured data extraction), and full-stack Machine Learning scaling from training tracking using MLflow to deploying FastAPI endpoints on AWS. I enjoy architecting systems that blend traditional statistical machine learning with generative AI to automate complex processes.
                        </p>

                        <div className="mt-8">
                            <h3 className="text-terminal-textDim mb-4 font-mono">{'// Technical Arsenal'}</h3>
                            <div className="flex flex-wrap gap-3">
                                {SKILLS.map(skill => (
                                    <span key={skill} className="font-mono text-sm px-2 py-1 bg-terminal-border/40 border border-terminal-border rounded text-terminal-accent hover:bg-terminal-border hover:text-white transition-colors cursor-default">
                                        [{skill}]
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-64 flex-shrink-0 flex flex-col items-center">
                    <div className="relative w-48 h-48 md:w-64 md:h-64 mt-2 md:mt-16 group">
                        {/* Terminal styling neon frame */}
                        <div className="absolute inset-0 border-2 border-terminal-accent/50 rounded-lg transform translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
                        <div className="absolute inset-0 border-2 border-pink-500/50 rounded-lg transform -translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300 opacity-60"></div>
                        <img
                            src="/profile.png"
                            alt="Nayan Deokar"
                            className="relative w-full h-full object-cover rounded-lg border border-terminal-border bg-black/80 z-10 filter grayscale group-hover:grayscale-0 transition-all duration-500"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://ui-avatars.com/api/?name=Nayan+Deokar&background=0a0a0a&color=00ffcc&size=256&font-size=0.33';
                            }}
                        />
                    </div>
                    <p className="mt-8 text-terminal-textDim font-mono text-xs text-center border-t border-terminal-border border-dashed pt-2 w-full">
                        ./assets/profile.png<br />
                        [Status: Loaded]
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
