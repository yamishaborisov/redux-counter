import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
	clearHistory,
	decrement,
	increment,
	redo,
	reset,
	setStep,
	undo,
} from '../features/counter/counterSlice';

export default function App() {
	const dispatch = useAppDispatch();
	const { past, present, future, step } = useAppSelector(
		state => state.counter
	);

	return (
		<div style={{ padding: 24, fontFamily: 'system-ui' }}>
			<h1>Redux Counter (undo/redo)</h1>

			<div style={{ fontSize: 40, margin: '16px 0' }}>{present}</div>

			<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
				<button onClick={() => dispatch(decrement())}>-{step}</button>
				<button onClick={() => dispatch(increment())}>+{step}</button>
				<button onClick={() => dispatch(reset())}>reset</button>
				<button onClick={() => dispatch(undo())} disabled={past.length === 0}>
					undo
				</button>
				<button onClick={() => dispatch(redo())} disabled={future.length === 0}>
					redo
				</button>
				<button
					onClick={() => dispatch(clearHistory())}
					disabled={past.length === 0 && future.length === 0}
				>
					clear history
				</button>
			</div>

			<div style={{ marginTop: 16 }}>
				<label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
					Step:
					<input
						type='number'
						min={1}
						value={step}
						onChange={e => dispatch(setStep(Number(e.target.value)))}
						style={{ width: 80 }}
					/>
				</label>
			</div>

			<hr style={{ margin: '24px 0' }} />

			<div style={{ display: 'flex', gap: 24 }}>
				<div>
					<h3>Past</h3>
					<ol>
						{past.map((v, i) => (
							<li key={i}>{v}</li>
						))}
					</ol>
				</div>

				<div>
					<h3>Present</h3>
					<div style={{ fontSize: 24 }}>{present}</div>
				</div>

				<div>
					<h3>Future</h3>
					<ol>
						{future.map((v, i) => (
							<li key={i}>{v}</li>
						))}
					</ol>
				</div>
			</div>
		</div>
	);
}
