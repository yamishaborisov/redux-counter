import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type CounterState = {
	past: number[];
	present: number;
	future: number[];
	step: number;
};

const initialState: CounterState = {
	past: [],
	present: 0,
	future: [],
	step: 1,
};

function applyNewPresent(state: CounterState, next: number) {
	state.past.push(state.present);
	state.present = next;
	state.future = [];
}

export const counterSlice = createSlice({
	name: 'counter',
	initialState,
	reducers: {
		setStep(state, action: PayloadAction<number>) {
			const v = Number(action.payload);
			state.step = Number.isFinite(v) && v > 0 ? v : 1;
		},
		increment(state) {
			applyNewPresent(state, state.present + state.step);
		},
		decrement(state) {
			applyNewPresent(state, state.present - state.step);
		},
		addByAmount(state, action: PayloadAction<number>) {
			applyNewPresent(state, state.present + action.payload);
		},
		reset(state) {
			applyNewPresent(state, 0);
		},
		undo(state) {
			if (state.past.length === 0) return;
			const prev = state.past.pop()!;
			state.future.unshift(state.present);
			state.present = prev;
		},
		redo(state) {
			if (state.future.length === 0) return;
			const next = state.future.shift()!;
			state.past.push(state.present);
			state.present = next;
		},
		clearHistory(state) {
			state.past = [];
			state.future = [];
		},
	},
});

export const {
	setStep,
	increment,
	decrement,
	addByAmount,
	reset,
	undo,
	redo,
	clearHistory,
} = counterSlice.actions;

export const counterReducer = counterSlice.reducer;
