import React from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';

const POSTS = [
    {
        id: 1,
        date: '2023-11-05',
        title: 'Deploying PyTorch Models with FastAPI and Docker',
        readTime: '5 min read'
    },
    {
        id: 2,
        date: '2023-09-22',
        title: 'Demystifying Transformers: A practical guide',
        readTime: '12 min read'
    },
    {
        id: 3,
        date: '2023-07-14',
        title: 'Why your XGBoost model is overfitting (and how to fix it)',
        readTime: '8 min read'
    }
];

const BlogSection = () => {
    return (
        <section id="blog" className="py-20 px-4 md:px-8 border-b border-terminal-border">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-8">
                    <span className="text-pink-500 font-mono text-xl">{'>'}</span>
                    <h2 className="text-2xl font-bold tracking-widest text-white">tail -n 3 blog.log</h2>
                </div>

                <div className="bg-black/60 p-6 rounded border border-terminal-border font-mono">
                    {POSTS.map((post, idx) => (
                        <div key={post.id} className="group mb-6 last:mb-0 border-b border-terminal-border/50 pb-6 last:border-0 last:pb-0">
                            <div className="text-terminal-textDim text-sm mb-2 flex gap-4">
                                <span>[{post.date}]</span>
                                <span>INFO</span>
                                <span>[{post.readTime}]</span>
                            </div>
                            <a href="#" className="block text-lg text-white group-hover:text-terminal-accent transition-colors">
                                {post.title}
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-2 text-terminal-accent">_</span>
                            </a>
                        </div>
                    ))}
                    <div className="mt-8 pt-4 border-t border-terminal-border border-dashed text-center">
                        <a href="#" className="text-terminal-textDim hover:text-white transition-colors underline decoration-dashed underline-offset-4">
                            View all tail logs...
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
