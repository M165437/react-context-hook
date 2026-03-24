import { useCount } from './useCount'

export default function Counter() {
	const count = useCount()

	return (
		<div className="Counter">
			<button type="button" onClick={count.decrement}>
				&minus;
			</button>
			<output>{count.current}</output>
			<button type="button" onClick={count.increment}>
				+
			</button>
		</div>
	)
}
