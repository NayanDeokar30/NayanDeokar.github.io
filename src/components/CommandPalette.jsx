import React, { useState, useEffect, useRef } from 'react';
import { Search, Terminal as TerminalIcon, User, FolderGit2, FileText, Mail, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COMMANDS = [
    { id: 'about', label: 'About Me', icon: User, action: () => scrollTo('about') },
    { id: 'projects', label: 'View Projects', icon: FolderGit2, action: () => scrollTo('projects') },
    { id: 'resume', label: 'Download Resume', icon: FileText, action: () => scrollTo('resume') },
    { id: 'blog', label: 'Read Blog', icon: BookOpen, action: () => scrollTo('blog') },
    { id: 'contact', label: 'Contact', icon: Mail, action: () => scrollTo('contact') },
];

const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
};

const CommandPalette = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.key === '/' || e.key === ':') && !isOpen && document.activeElement.tagName !== 'INPUT') {
                e.preventDefault();
                setIsOpen(true);
            } else if (e.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
        setQuery('');
        setSelectedIndex(0);
    }, [isOpen]);

    const filteredCommands = COMMANDS.filter(cmd =>
        cmd.label.toLowerCase().includes(query.toLowerCase()) || cmd.id.includes(query.toLowerCase())
    );

    const handleCommandKeyDown = (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (filteredCommands[selectedIndex]) {
                filteredCommands[selectedIndex].action();
                setIsOpen(false);
            }
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <React.Fragment>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 transition-opacity"
                        onClick={() => setIsOpen(false)}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ duration: 0.15 }}
                        className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg bg-terminal-bg border border-terminal-border shadow-2xl z-50 rounded-lg overflow-hidden flex flex-col"
                    >
                        <div className="flex items-center px-4 py-3 border-b border-terminal-border text-terminal-text">
                            <span className="text-yellow-400 mr-2">{'>'}</span>
                            <input
                                ref={inputRef}
                                type="text"
                                className="w-full bg-transparent outline-none placeholder-terminal-textDim font-mono"
                                placeholder="Type a command or search..."
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setSelectedIndex(0);
                                }}
                                onKeyDown={handleCommandKeyDown}
                            />
                        </div>

                        <div className="max-h-[60vh] overflow-y-auto py-2">
                            {filteredCommands.length > 0 ? (
                                filteredCommands.map((cmd, idx) => {
                                    const Icon = cmd.icon;
                                    return (
                                        <button
                                            key={cmd.id}
                                            className={`w-full text-left px-4 py-3 flex items-center gap-3 font-mono transition-colors ${idx === selectedIndex
                                                    ? 'bg-terminal-border/50 text-white border-l-2 border-terminal-accent'
                                                    : 'text-terminal-text hover:bg-terminal-border/30 border-l-2 border-transparent'
                                                }`}
                                            onClick={() => {
                                                cmd.action();
                                                setIsOpen(false);
                                            }}
                                            onMouseEnter={() => setSelectedIndex(idx)}
                                        >
                                            <Icon size={18} className={idx === selectedIndex ? "text-terminal-accent" : "text-terminal-textDim"} />
                                            <span>{cmd.label}</span>
                                        </button>
                                    );
                                })
                            ) : (
                                <div className="px-4 py-8 text-center text-terminal-textDim font-mono">
                                    No commands found.
                                </div>
                            )}
                        </div>
                        <div className="px-4 py-2 border-t border-terminal-border text-xs text-terminal-textDim flex justify-between items-center font-mono bg-black/40">
                            <div className="flex gap-4">
                                <span><kbd className="bg-terminal-border px-1 rounded text-white">↑</kbd> <kbd className="bg-terminal-border px-1 rounded text-white">↓</kbd> to navigate</span>
                                <span><kbd className="bg-terminal-border px-1 rounded text-white">esc</kbd> to close</span>
                            </div>
                        </div>
                    </motion.div>
                </React.Fragment>
            )}
        </AnimatePresence>
    );
};

export default CommandPalette;
