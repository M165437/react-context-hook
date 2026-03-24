# The Context Hook Pattern

This repo demonstrates a simple pattern for wrapping React Context in custom hooks to get type-safe, ergonomic shared state — no external libraries needed.

## The pattern in a nutshell

Everything lives in a single file (see `src/useCount.tsx`). There are three pieces:

### 1. A hook that creates the context value

```tsx
function useCountContextValue() {
  const [current, setCurrent] = useState(0)

  const increment = useCallback(() => setCurrent(prev => prev + 1), [])
  const decrement = useCallback(() => setCurrent(prev => prev - 1), [])

  return useMemo(
    () => ({ current, increment, decrement }),
    [current, increment, decrement],
  )
}
```

This is a regular custom hook — it owns the state and exposes whatever API you want. It's not exported; only the provider calls it. `useCallback` and `useMemo` ensure the context value and its methods have stable references, so consumers only re-render when `current` actually changes.

### 2. A provider that wires it up

```tsx
type CountContextValue = ReturnType<typeof useCountContextValue>
const CountContext = createContext<CountContextValue | null>(null)

export function CountProvider({ children }: { children: React.ReactNode }) {
  const countContextValue = useCountContextValue()
  return (
    <CountContext.Provider value={countContextValue}>
      {children}
    </CountContext.Provider>
  )
}
```

The `ReturnType<typeof ...>` trick derives the context type from the hook automatically — you never maintain a separate interface.

### 3. A consumer hook with a runtime guard

```tsx
export const useCount = () => {
  const countContextValue = useContext(CountContext)
  if (countContextValue === null) {
    throw new Error('useCount must be used within CountProvider')
  }
  return countContextValue
}
```

Initializing the context with `null` and checking for it here means TypeScript narrows the return type to the real value — no `undefined` checks at every call site. And you get a clear error if someone forgets the provider.

## Usage

Wrap the part of your tree that needs access to the state with the provider:

```tsx
import { CountProvider } from './useCount'

export default function App() {
  return (
    <CountProvider>
      <Counter />
      <Info />
    </CountProvider>
  )
}
```

Then call the hook in any child component — no prop drilling, no extra imports:

```tsx
import { useCount } from './useCount'

export default function Counter() {
  const count = useCount()

  return (
    <div>
      <button onClick={count.decrement}>&minus;</button>
      <output>{count.current}</output>
      <button onClick={count.increment}>+</button>
    </div>
  )
}
```

Every component that calls `useCount()` shares the same state and re-renders when it changes.

## Why this is nice

- **DRY types** — the context value type is derived once via `ReturnType`, not manually duplicated.
- **Clean API** — consumers just call `useCount()`. No context import, no null handling.
- **Runtime safety** — a missing provider throws immediately instead of silently returning `undefined`.
- **Referentially stable** — `useCallback` and `useMemo` keep object identity stable across renders, avoiding unnecessary re-renders in consumers.
- **Self-contained** — one file per context, easy to find and reason about.
