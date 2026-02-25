import { useState, useCallback, useEffect } from 'react';
import { OPCODES, OPCODE_NAMES, STAGES, INITIAL_RAM } from './constants';

export const useCPU = () => {
    const [pc, setPc] = useState(0);
    const [ir, setIr] = useState(0);
    const [acc, setAcc] = useState(0);
    const [ram, setRam] = useState([...INITIAL_RAM]);
    const [stage, setStage] = useState(STAGES.IDLE);
    const [logs, setLogs] = useState([]);
    const [isRunning, setIsRunning] = useState(false);
    const [currentAddress, setCurrentAddress] = useState(null);

    const addLog = (msg) => {
        setLogs((prev) => [`[${new Date().toLocaleTimeString().split(' ')[0]}] ${msg}`, ...prev].slice(0, 50));
    };

    const fetchAction = useCallback(() => {
        const instruction = ram[pc];
        setIr(instruction);
        addLog(`FETCH: Read 0x${instruction.toString(16).padStart(2, '0').toUpperCase()} from RAM[0x${pc.toString(16).padStart(2, '0').toUpperCase()}]`);
        setCurrentAddress(pc);
        setStage(STAGES.DECODE);
    }, [pc, ram]);

    const decodeAction = useCallback(() => {
        const opcode = (ir & 0xF0) >> 4;
        const operand = ir & 0x0F;
        const name = OPCODE_NAMES[opcode] || 'UNK';
        addLog(`DECODE: Op 0x${opcode.toString(16).toUpperCase()} (${name}), Operand 0x${operand.toString(16).toUpperCase()}`);
        setStage(STAGES.EXECUTE);
    }, [ir]);

    const executeAction = useCallback(() => {
        const opcode = (ir & 0xF0) >> 4;
        const operand = ir & 0x0F;
        const name = OPCODE_NAMES[opcode];

        let nextPc = pc + 1;
        let stop = false;

        switch (name) {
            case 'LDA':
                setAcc(ram[operand]);
                addLog(`EXECUTE: LDA - Loaded ${ram[operand]} from addr 0x${operand.toString(16)}`);
                setCurrentAddress(operand);
                break;
            case 'STA':
                setRam((prev) => {
                    const next = [...prev];
                    next[operand] = acc;
                    return next;
                });
                addLog(`EXECUTE: STA - Stored ${acc} to addr 0x${operand.toString(16)}`);
                setCurrentAddress(operand);
                break;
            case 'ADD':
                setAcc((prev) => (prev + ram[operand]) & 0xFF);
                addLog(`EXECUTE: ADD - Added ${ram[operand]} from addr 0x${operand.toString(16)}`);
                setCurrentAddress(operand);
                break;
            case 'SUB':
                setAcc((prev) => (prev - ram[operand]) & 0xFF);
                addLog(`EXECUTE: SUB - Subtracted ${ram[operand]} from addr 0x${operand.toString(16)}`);
                setCurrentAddress(operand);
                break;
            case 'JMP':
                nextPc = operand;
                addLog(`EXECUTE: JMP - Jumping to addr 0x${operand.toString(16)}`);
                break;
            case 'HLT':
                addLog('EXECUTE: HLT - Simulation Finished');
                stop = true;
                setIsRunning(false);
                break;
            default:
                addLog('EXECUTE: Unknown Opcode');
        }

        if (!stop) {
            setPc(nextPc % 256);
            setStage(STAGES.FETCH);
        } else {
            setStage(STAGES.IDLE);
        }
    }, [ir, ram, pc, acc]);

    const step = useCallback(() => {
        if (stage === STAGES.IDLE || stage === STAGES.FETCH) fetchAction();
        else if (stage === STAGES.DECODE) decodeAction();
        else if (stage === STAGES.EXECUTE) executeAction();
    }, [stage, fetchAction, decodeAction, executeAction]);

    const reset = () => {
        setPc(0);
        setIr(0);
        setAcc(0);
        setRam([...INITIAL_RAM]);
        setStage(STAGES.IDLE);
        setLogs(['System Reset']);
        setIsRunning(false);
        setCurrentAddress(null);
    };

    const updateRam = (idx, val) => {
        setRam(prev => {
            const next = [...prev];
            next[idx] = val & 0xFF;
            return next;
        });
    };

    useEffect(() => {
        let timer;
        if (isRunning) {
            timer = setTimeout(step, 800);
        }
        return () => clearTimeout(timer);
    }, [isRunning, stage, step]);

    return { pc, ir, acc, ram, stage, logs, isRunning, setIsRunning, step, reset, currentAddress, updateRam };
};
