import React from 'react';

const EducationCommand = () => {
    return (
        <div className="w-full max-w-3xl border border-terminal-border/50 rounded bg-black/20 p-6 relative">
            <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-terminal-accent/30 rounded-tr -mt-px -mr-px hidden md:block" />
            <div className="flex flex-col">
                <h3 className="text-xl font-bold text-white mb-2">Bachelor of Technology in Computer Science</h3>
                <h4 className="text-pink-500 font-mono mb-4">Specialization in Data Science</h4>
                <div className="text-terminal-textDim font-mono border-l-2 border-terminal-border/50 pl-4 space-y-2">
                    <p>Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore, MP</p>
                    <p>Duration: June 2021 - June 2025</p>
                </div>
                <div className="mt-8 border-t border-terminal-border/30 pt-4">
                    <p className="text-terminal-textDim uppercase tracking-widest text-xs mb-3 font-bold">Certifications</p>
                    <div className="font-mono text-sm leading-relaxed text-terminal-text">
                        NPTEL Python, NPTEL DBMS, Coursera Data Science, IIT Indore AI/ML workshop, Oracle AI Foundation Associate.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EducationCommand;
