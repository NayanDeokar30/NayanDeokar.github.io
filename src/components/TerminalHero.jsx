import React, { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';

const TerminalHero = () => {
    const [typedText, setTypedText] = useState('');
    const fullText = "whoami";
    const [showResult, setShowResult] = useState(false);

    useEffect(() => {
        let i = 0;
        const typingInterval = setInterval(() => {
            if (i < fullText.length) {
                setTypedText(prev => prev + fullText.charAt(i));
                i++;
            } else {
                clearInterval(typingInterval);
                setTimeout(() => setShowResult(true), 400);
            }
        }, 150);

        return () => clearInterval(typingInterval);
    }, []);

    return (
        <section id="hero" className="min-h-[70vh] flex flex-col justify-center px-4 md:px-8 border-b border-terminal-border">
            <div className="max-w-4xl w-full mx-auto space-y-6">
                <div className="flex items-center gap-3 text-terminal-textDim mb-8">
                    <Terminal size={24} />
                    <h1 className="text-xl md:text-2xl font-bold tracking-widest text-white">Nayan_Deokar</h1>
                </div>

                <div className="font-mono text-lg md:text-xl">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-pink-500">guest@portfolio</span>
                        <span className="text-terminal-textDim">~</span>
                        <span className="text-yellow-400">$</span>
                        <span className="text-white ml-2">{typedText}</span>
                        {!showResult && <span className="inline-block w-2.5 h-5 bg-terminal-text animate-pulse ml-1"></span>}
                    </div>

                    {showResult && (
                        <div className="mt-4 text-terminal-text opacity-90 pl-4 border-l-2 border-terminal-border animate-fade-in space-y-3">
                            <p>{`> Loading profile data... OK`}</p>
                            <p>{`> Hello, I am Nayan Deokar. An Associate Data Scientist specializing in Agentic AI & scalable ML solutions.`}</p>
                            <p className="text-terminal-textDim mt-4">Type <span className="text-white bg-terminal-border px-2 py-0.5 rounded">help</span> or press <span className="text-white bg-terminal-border px-2 py-0.5 rounded">/</span> to open the command palette.</p>
                            <div className="flex items-center gap-2 mt-6">
                                <span className="text-pink-500">guest@portfolio</span>
                                <span className="text-terminal-textDim">~</span>
                                <span className="text-yellow-400">$</span>
                                <span className="inline-block w-2.5 h-5 bg-terminal-text animate-pulse ml-2"></span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default TerminalHero;
