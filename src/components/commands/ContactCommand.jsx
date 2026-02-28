import React from 'react';

const ContactCommand = () => {
    return (
        <div className="w-full max-w-xl bg-black/30 border border-terminal-border/50 rounded p-6 font-mono">
            <div className="flex items-center gap-2 mb-6 border-b border-terminal-border/50 pb-2">
                <span className="text-pink-500 font-bold">Location</span>
                <span className="text-terminal-textDim">=&gt;</span>
                <span className="text-white">Indore, MP (452016)</span>
            </div>

            <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-8">
                    <span className="text-terminal-textDim w-24">Email:</span>
                    <a href="mailto:nayandeokar3093@gmail.com" className="text-terminal-accent hover:text-white transition-colors underline decoration-dashed underline-offset-4">
                        nayandeokar3093@gmail.com
                    </a>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-8">
                    <span className="text-terminal-textDim w-24">Phone:</span>
                    <span className="text-white">8103695835</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-8">
                    <span className="text-terminal-textDim w-24">GitHub:</span>
                    <a href="https://github.com/nayandeokar" target="_blank" rel="noopener noreferrer" className="text-terminal-accent hover:text-white transition-colors underline decoration-dashed underline-offset-4">
                        github.com/nayandeokar
                    </a>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-8">
                    <span className="text-terminal-textDim w-24">LinkedIn:</span>
                    <a href="https://www.linkedin.com/in/nayandeokar" target="_blank" rel="noopener noreferrer" className="text-terminal-accent hover:text-white transition-colors underline decoration-dashed underline-offset-4">
                        linkedin.com/in/nayandeokar
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ContactCommand;
