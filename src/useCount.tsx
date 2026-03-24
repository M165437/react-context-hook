import {
	createContext,
	useCallback,
	useContext,
	useMemo,
	useState,
} from 'react'

// Hook used in provider that creates context value and handles state
function useCountContextValue() {
	const [current, setCurrent] = useState(0)

	const increment = useCallback(() => setCurrent(prev => prev + 1), [])
	const decrement = useCallback(() => setCurrent(prev => prev - 1), [])

	return useMemo(
		() => ({ current, increment, decrement }),
		[current, increment, decrement],
	)
}

// Derive type from context value hook
type CountContextValue = ReturnType<typeof useCountContextValue>

// Create context
const CountContext = createContext<CountContextValue | null>(null)

// Provider component that wraps the app and makes context available ...
// ... to any child component that calls useCount().
export function CountProvider({ children }: { children: React.ReactNode }) {
	const countContextValue = useCountContextValue()

	return (
		<CountContext.Provider value={countContextValue}>
			{children}
		</CountContext.Provider>
	)
}

// Hook for child components to get the context value ...
// ... and re-render when it changes.
export const useCount = () => {
	const countContextValue = useContext(CountContext)

	if (countContextValue === null) {
		throw new Error('useCount must be used within CountProvider')
	}

	return countContextValue
}
