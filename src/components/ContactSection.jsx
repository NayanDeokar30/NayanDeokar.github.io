import React from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const ContactSection = () => {
    return (
        <section id="contact" className="py-20 px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-8">
                    <span className="text-pink-500 font-mono text-xl">{'>'}</span>
                    <h2 className="text-2xl font-bold tracking-widest text-white">./contact.sh</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <p className="text-terminal-text mb-8 leading-relaxed">
                            I'm always open to discussing Data Science projects, remote AI engineering roles, or innovative data architecture opportunities!
                        </p>

                        <div className="space-y-4 font-mono w-full overflow-hidden">
                            <a href="mailto:nayandeokar3093@gmail.com" className="flex items-center gap-4 text-terminal-textDim hover:text-white transition-colors group">
                                <Mail size={20} className="group-hover:text-terminal-accent shrink-0" />
                                <span className="break-all">nayandeokar3093@gmail.com</span>
                            </a>
                            <a href="https://github.com/nayandeokar" className="flex items-center gap-4 text-terminal-textDim hover:text-white transition-colors group" target="_blank" rel="noopener noreferrer">
                                <Github size={20} className="group-hover:text-terminal-accent shrink-0" />
                                <span className="break-all">github.com/nayandeokar</span>
                            </a>
                            <a href="https://linkedin.com/in/nayandeokar" className="flex items-center gap-4 text-terminal-textDim hover:text-white transition-colors group" target="_blank" rel="noopener noreferrer">
                                <Linkedin size={20} className="group-hover:text-terminal-accent shrink-0" />
                                <span className="break-all">linkedin.com/in/nayandeokar</span>
                            </a>
                        </div>
                    </div>

                    <form className="space-y-4 font-mono w-full" onSubmit={(e) => e.preventDefault()}>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm text-terminal-textDim">NAME=</label>
                            <input type="text" className="bg-black/50 border border-terminal-border p-3 text-white focus:outline-none focus:border-terminal-accent w-full" placeholder='"Your Name"' />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm text-terminal-textDim">EMAIL=</label>
                            <input type="email" className="bg-black/50 border border-terminal-border p-3 text-white focus:outline-none focus:border-terminal-accent w-full" placeholder='"your@email.com"' />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm text-terminal-textDim">MESSAGE=</label>
                            <textarea rows={4} className="bg-black/50 border border-terminal-border p-3 text-white focus:outline-none focus:border-terminal-accent w-full resize-none" placeholder='"Hello..."'></textarea>
                        </div>
                        <button className="w-full bg-terminal-border/50 text-white border border-terminal-border p-3 hover:bg-terminal-accent hover:text-black transition-colors font-bold mt-4">
                            Execute ./send_msg
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
