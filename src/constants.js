export const OPCODES = {
    LDA: 0x1,
    STA: 0x2,
    ADD: 0x3,
    SUB: 0x4,
    JMP: 0x5,
    HLT: 0x0,
};

export const OPCODE_NAMES = Object.entries(OPCODES).reduce((obj, [name, val]) => {
    obj[val] = name;
    return obj;
}, {});

export const STAGES = {
    IDLE: 'IDLE',
    FETCH: 'FETCH',
    DECODE: 'DECODE',
    EXECUTE: 'EXECUTE',
};

export const INITIAL_RAM = new Array(256).fill(0);
INITIAL_RAM[0] = 0x15;
INITIAL_RAM[1] = 0x26;
INITIAL_RAM[2] = 0x37;
INITIAL_RAM[3] = 0x00;

INITIAL_RAM[5] = 10;
INITIAL_RAM[6] = 20;
