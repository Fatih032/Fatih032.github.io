import { state } from './state.js';

const speedInput = document.getElementById("speedRange");
const container = document.getElementById("array-container");

export function getDelay() {
    return 101 - parseInt(speedInput.value);
}

export function getScale() {
    return container.classList.contains("comparison-mode") ? 1.5 : 3;
}

export function createMockBars(arr) {
    return arr.map(val => ({
        style: {
            height: `${val * 3}px`,
            backgroundColor: "var(--color-primary)"
        }
    }));
}

export function recordFrame() {
    if (state.frames.length > 20000) return;
    const barsToRecord = state.currentMockBars;

    state.frames.push({
        bars: barsToRecord.map(b => ({
            height: b.style.height,
            backgroundColor: b.style.backgroundColor
        })),
        comparisons: state.comparisonCount,
        line: state.currentLine
    });
}

export function sleep(ms) {
    if (state.isRecording) {
        recordFrame();
        return;
    }
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function codeStep(line) {
    state.currentLine = line;
    if (state.isRecording) {
        recordFrame();
    }
}