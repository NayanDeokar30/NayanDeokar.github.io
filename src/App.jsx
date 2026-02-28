import React from 'react';
import InteractiveTerminal from './components/InteractiveTerminal';

function App() {
    return (
        <div className="w-full h-screen overflow-hidden bg-terminal-bg selection:bg-terminal-text selection:text-terminal-bg">
            <InteractiveTerminal />
        </div>
    );
}

export default App;
