import { useState } from 'react'

// TypeScriptの型定義の例
interface CounterProps {
  initialValue?: number
  step?: number
}

// 関数コンポーネントの型定義
const Counter: React.FC<CounterProps> = ({ initialValue = 0, step = 1 }) => {
  // useStateの型推論の例
  const [count, setCount] = useState<number>(initialValue)

  const increment = () => setCount((prev) => prev + step)
  const decrement = () => setCount((prev) => prev - step)
  const reset = () => setCount(initialValue)

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Counter Component</h2>
      <div className="text-center mb-4">
        <p className="text-sm text-gray-600 mb-2">Current Count:</p>
        <p className="text-4xl font-bold text-blue-600">{count}</p>
      </div>
      <div className="flex gap-2 justify-center">
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          -{step}
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
        >
          Reset
        </button>
        <button
          onClick={increment}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
        >
          +{step}
        </button>
      </div>
    </div>
  )
}

export default Counter

