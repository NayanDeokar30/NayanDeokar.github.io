import React from 'react';

const Footer = () => {
    return (
        <footer className="py-6 px-4 md:px-8 border-t border-terminal-border text-center font-mono text-sm text-terminal-textDim">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <span>&copy; {new Date().getFullYear()} Nayan Deokar. All rights reserved.</span>
                </div>
                <div className="flex items-center gap-2">
                    <span>Status:</span>
                    <span className="text-green-500">Online</span>
                    <span className="inline-block w-2 h-4 bg-terminal-text animate-pulse ml-1"></span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
