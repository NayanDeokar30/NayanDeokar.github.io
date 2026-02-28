// Interactive Terminal Core Application
import React, { useState, useEffect, useRef } from 'react';

// Commands
import HelpCommand from './commands/HelpCommand';
import SummaryCommand from './commands/SummaryCommand';
import ProjectsCommand from './commands/ProjectsCommand';
import ExperienceCommand from './commands/ExperienceCommand';
import EducationCommand from './commands/EducationCommand';
import SkillsCommand from './commands/SkillsCommand';
import ContactCommand from './commands/ContactCommand';

import { Terminal } from 'lucide-react';

const BOOT_SEQUENCE = [
    "Initializing NayanOS kernel v4.2.0...",
    "Loading neural pathways...",
    "Mounting data volumes... [OK]",
    "Establishing remote link to Nayan Deokar...",
    "System Ready.",
];

function InteractiveTerminal() {
    const [history, setHistory] = useState([]);
    const [commandHistory, setCommandHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [inputVal, setInputVal] = useState('');
    const [isBooting, setIsBooting] = useState(true);
    const [bootLog, setBootLog] = useState([]);

    const bottomRef = useRef(null);
    const inputRef = useRef(null);

    // Auto scroll to bottom when history changes
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history, bootLog]);

    // Keep focus on input
    useEffect(() => {
        const focusInput = () => {
            if (document.getSelection().toString() === '') {
                inputRef.current?.focus();
            }
        };
        document.addEventListener('click', focusInput);
        inputRef.current?.focus();
        return () => document.removeEventListener('click', focusInput);
    }, [isBooting]);

    // Handle boot sequence animation
    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            if (index < BOOT_SEQUENCE.length) {
                setBootLog(prev => [...prev, BOOT_SEQUENCE[index]]);
                index++;
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    setIsBooting(false);
                    // Auto add help command output
                    setHistory([{ cmd: 'help', output: <HelpCommand /> }]);
                }, 500);
            }
        }, 300);
        return () => clearInterval(interval);
    }, []);

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const cmd = inputVal.trim().toLowerCase();
            setInputVal('');
            setHistoryIndex(-1);

            if (!cmd) return;

            // Update command up/down history
            setCommandHistory(prev => [cmd, ...prev]);

            // Route the command
            let outputComponent;
            switch (cmd) {
                case 'help': outputComponent = <HelpCommand />; break;
                case 'about':
                case 'summary': outputComponent = <SummaryCommand />; break;
                case 'projects': outputComponent = <ProjectsCommand />; break;
                case 'experience': outputComponent = <ExperienceCommand />; break;
                case 'education': outputComponent = <EducationCommand />; break;
                case 'skills':
                case 'tech stack': outputComponent = <SkillsCommand />; break;
                case 'contact': outputComponent = <ContactCommand />; break;
                case 'resume':
                    outputComponent = <div>Downloading resume... Check your browser downloads.</div>;
                    window.open('/nayan-resume.pdf', '_blank');
                    break;
                case 'clear':
                    setHistory([]);
                    return;
                default:
                    outputComponent = <div className="text-red-400">Command not found: {cmd}. Type <span className="text-terminal-text bg-terminal-border/50 px-1 rounded">help</span> for a list of available commands.</div>;
            }

            setHistory(prev => [...prev, { cmd, output: outputComponent }]);
        }

        // Command History Navigation
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (commandHistory.length > 0 && historyIndex < commandHistory.length - 1) {
                const nextIndex = historyIndex + 1;
                setHistoryIndex(nextIndex);
                setInputVal(commandHistory[nextIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                const nextIndex = historyIndex - 1;
                setHistoryIndex(nextIndex);
                setInputVal(commandHistory[nextIndex]);
            } else if (historyIndex === 0) {
                setHistoryIndex(-1);
                setInputVal('');
            }
        }
    };

    const InputPrompt = () => (
        <div className="flex items-center gap-2 mt-2">
            <span className="text-pink-500 font-bold shrink-0">guest@portfolio</span>
            <span className="text-terminal-textDim shrink-0">~</span>
            <span className="text-yellow-400 font-bold shrink-0">$</span>
        </div>
    );

    return (
        <div className="min-h-screen bg-terminal-bg text-terminal-text font-mono p-4 md:p-8 flex flex-col font-sm md:font-base selection:bg-terminal-text selection:text-terminal-bg h-screen overflow-hidden">

            {/* Top Bar Area */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-terminal-border/50 shrink-0">
                <div className="flex items-center gap-3">
                    <Terminal size={20} className="text-terminal-textDim" />
                    <h1 className="font-bold tracking-widest text-white/90">Nayan_Deokar_Terminal</h1>
                </div>
                <div className="text-terminal-textDim text-xs flex items-center gap-2">
                    <span className="hidden md:inline">Status:</span>
                    <span className="text-green-500">Connected</span>
                </div>
            </div>

            {/* Main Terminal Window */}
            <div className="flex-grow overflow-y-auto w-full max-w-5xl mx-auto flex flex-col pb-20 custom-scrollbar">

                {/* Boot Sequence */}
                <div className="mb-6 space-y-1 opacity-80 text-terminal-textDim">
                    {bootLog.map((log, i) => (
                        <div key={i}>{'>'} {log}</div>
                    ))}
                </div>

                {/* Command Output History */}
                {!isBooting && (
                    <div className="space-y-6">
                        {history.map((item, idx) => (
                            <div key={idx} className="animate-fade-in">
                                <div className="flex items-center gap-2 mb-2 opacity-70">
                                    <span className="text-pink-500 font-bold">guest@portfolio</span>
                                    <span className="text-terminal-textDim">~</span>
                                    <span className="text-yellow-400 font-bold">$</span>
                                    <span className="text-white">{item.cmd}</span>
                                </div>
                                <div className="pl-0 md:pl-4 mt-2">
                                    {item.output}
                                </div>
                            </div>
                        ))}

                        {/* Current Active Input Line */}
                        <div className="flex items-center gap-2 mt-4 text-lg">
                            <InputPrompt />
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputVal}
                                onChange={(e) => setInputVal(e.target.value)}
                                onKeyDown={handleCommand}
                                className="bg-transparent border-none outline-none flex-grow text-white w-full caret-terminal-text"
                                autoFocus
                                spellCheck={false}
                                autoComplete="off"
                            />
                        </div>
                    </div>
                )}

                {/* Scroll anchor */}
                <div ref={bottomRef} className="h-4 w-full flex-shrink-0" />
            </div>
        </div>
    );
}

export default InteractiveTerminal;
