import Counter from './Counter'
import Info from './Info'
import { CountProvider } from './useCount'

export default function App() {
	return (
		<CountProvider>
			<div className="App">
				<Counter />
				<Info />
			</div>
		</CountProvider>
	)
}
