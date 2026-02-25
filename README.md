# CPU Instruction Cycle Lab

A university-grade interactive simulation of the **Fetch-Decode-Execute (FDE)** cycle, built with React and Tailwind CSS v4.

## 🚀 Features

- **Interactive 16x16 RAM Grid**: Click any memory cell (0x00 - 0xFF) to manually edit its hex value.
- **CPU Core Visualizer**: Real-time tracking of the Program Counter (PC), Instruction Register (IR), and Accumulator (ACC).
- **Three-Stage Pipeline**: Visual indicators for the Fetch, Decode, and Execute phases.
- **Log System**: Live micro-instruction log showing granular CPU actions.
- **Engineering Aesthetic**: Professional dark-themed dashboard with glowing state indicators.
- **Data-Flow Animations**: Smooth transitions between components using Framer Motion.

## 🛠️ Tech Stack

- **React 18**
- **Tailwind CSS v4** (Native Vite integration)
- **Framer Motion** (Animations)
- **Lucide React** (Icons)
- **Vite** (Build Tool)

## 📋 Instruction Set (Opcodes)

Instruction format: **4-bit Opcode | 4-bit Operand** (e.g., `0x15` is `LDA 5`)

- `0x1` (**LDA**): Load Accumulator from RAM[operand]
- `0x2` (**STA**): Store Accumulator to RAM[operand]
- `0x3` (**ADD**): Add RAM[operand] to Accumulator
- `0x4` (**SUB**): Subtract RAM[operand] from Accumulator
- `0x5` (**JMP**): Jump to address [operand]
- `0x0` (**HLT**): Halt execution

## ⚙️ Installation & Running

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Dev Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   Navigate to [http://localhost:5173/](http://localhost:5173/).

## 📖 How to Use

1. **Run**: Click 'RUN' to execute the sample program loaded in memory.
2. **Step**: Click 'STEP' to manually progress through micro-instructions one by one.
3. **Reset**: Click 'RESET' to wipe registers and restore initial RAM.
4. **Edit**: Click any cell in the RAM grid to modify instructions or data on the fly.
