import React from 'react';

const HelpCommand = () => {
    const commands = [
        { cmd: 'about', desc: 'Display my background and profile photo' },
        { cmd: 'skills', desc: 'List my technical arsenal and tools' },
        { cmd: 'experience', desc: 'Show my professional timeline' },
        { cmd: 'projects', desc: 'View my machine learning and data science projects' },
        { cmd: 'education', desc: 'Display my academic background' },
        { cmd: 'contact', desc: 'Get my contact information and social links' },
        { cmd: 'resume', desc: 'Download my resume as a PDF file' },
        { cmd: 'clear', desc: 'Clear the terminal output' },
    ];

    return (
        <div className="border border-terminal-border/50 p-4 rounded bg-black/20 w-full max-w-2xl">
            <div className="text-terminal-accent mb-4 font-bold border-b border-terminal-border/50 pb-2">
                AVAILABLE COMMANDS
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
                {commands.map((c, i) => (
                    <React.Fragment key={i}>
                        <div className="md:col-span-3 text-white font-bold">
                            {c.cmd}
                        </div>
                        <div className="md:col-span-9 text-terminal-textDim">
                            {c.desc}
                        </div>
                    </React.Fragment>
                ))}
            </div>
            <div className="mt-4 text-xs text-terminal-border pt-2">
                Tip: You can use the Up and Down arrow keys to navigate your command history.
            </div>
        </div>
    );
};

export default HelpCommand;
