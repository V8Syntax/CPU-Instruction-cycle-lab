import React, { useState } from 'react';
import { useCPU } from './useCPU';
import { STAGES } from './constants';
import { Cpu, Database, Activity, Play, SkipForward, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Panel = ({ title, icon: Icon, children }) => (
    <div className="panel-glass p-6 flex flex-col h-full border border-white/5 bg-[#161b22] rounded-xl">
        <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
            <div className="text-[#00ff41]"><Icon size={20} /></div>
            <h2 className="text-sm font-bold uppercase tracking-widest opacity-80">{title}</h2>
        </div>
        <div className="flex-1 overflow-hidden flex flex-col">{children}</div>
    </div>
);

const Register = ({ label, value, isActive, icon: Icon }) => (
    <motion.div
        animate={{
            borderColor: isActive ? '#00ff41' : 'rgba(255,255,255,0.05)',
            boxShadow: isActive ? '0 0 20px rgba(0,255,65,0.4)' : 'none',
        }}
        className="bg-black/20 border rounded-xl p-5 flex flex-col items-center justify-center min-w-[140px]"
    >
        <div className="flex items-center gap-2 mb-2 text-[10px] font-bold uppercase tracking-widest opacity-60 text-[#00ff41]">
            <Icon size={14} /><span>{label}</span>
        </div>
        <div className="text-3xl font-mono font-bold">0x{value.toString(16).padStart(2, '0').toUpperCase()}</div>
    </motion.div>
);

const App = () => {
    const { pc, ir, acc, ram, stage, logs, isRunning, setIsRunning, step, reset, currentAddress, updateRam } = useCPU();
    const [editingIdx, setEditingIdx] = useState(null);

    return (
        <div className="min-h-screen p-8 flex flex-col gap-8 bg-[#0a0c10] text-[#00ff41] font-mono">
            <header className="flex justify-between items-center border-b border-white/10 pb-6">
                <h1 className="text-3xl font-black tracking-tighter">CPU <span className="text-white">INSTRUCTION CYCLE</span> LAB</h1>
                <div className="flex items-center gap-4 text-[10px] font-bold opacity-50 uppercase tracking-widest">
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" /> Ready</div>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-8 flex-1">
                <div className="col-span-12 lg:col-span-4 h-[600px]">
                    <Panel title="System RAM" icon={Database}>
                        <div className="grid grid-cols-16 gap-1 bg-black/40 p-3 rounded-lg overflow-y-auto h-full">
                            {ram.map((val, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => setEditingIdx(idx)}
                                    className={`aspect-square flex items-center justify-center text-[9px] font-bold rounded-sm border cursor-pointer ${idx === pc ? 'border-[#00ff41] bg-[#00ff41]/20' : idx === currentAddress ? 'border-[#2196f3] text-[#2196f3]' : 'border-transparent bg-white/5 text-white/20'}`}
                                >
                                    {val.toString(16).padStart(2, '0').toUpperCase()}
                                </div>
                            ))}
                        </div>
                    </Panel>
                </div>

                <div className="col-span-12 lg:col-span-4 h-[600px]">
                    <Panel title="CPU Core" icon={Cpu}>
                        <div className="flex flex-col items-center justify-center gap-8 flex-1">
                            <Register label="PC" value={pc} isActive={stage === STAGES.FETCH} icon={Activity} />
                            <Register label="IR" value={ir} isActive={stage === STAGES.DECODE} icon={Cpu} />
                            <Register label="ACC" value={acc} isActive={stage === STAGES.EXECUTE} icon={Database} />
                        </div>
                    </Panel>
                </div>

                <div className="col-span-12 lg:col-span-4 h-[600px]">
                    <Panel title="Control Room" icon={Activity}>
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <button onClick={() => setIsRunning(!isRunning)} className="eng-button">{isRunning ? 'HALT' : 'RUN'}</button>
                            <button onClick={step} disabled={isRunning} className="eng-button">STEP</button>
                            <button onClick={reset} className="eng-button col-span-2">RESET</button>
                        </div>
                        <div className="flex-1 bg-black/40 rounded-xl p-4 overflow-y-auto text-[10px] space-y-1">
                            {logs.map((log, i) => <div key={i} className="border-l border-[#00ff41]/30 pl-2 text-white/70">{log}</div>)}
                        </div>
                    </Panel>
                </div>
            </div>
            <style>{`.grid-cols-16 { grid-template-columns: repeat(16, minmax(0, 1fr)); }`}</style>
        </div>
    );
};

export default App;
