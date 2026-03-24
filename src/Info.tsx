import { useCount } from './useCount'

export default function Score() {
	const count = useCount()

	return (
		<div className="Info">
			The counter currently shows a count of {count.current}
		</div>
	)
}
