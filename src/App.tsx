import { useState } from 'react'
import Counter from './components/Counter'
import UserCard from './components/UserCard'

// TypeScriptの型定義の例
type User = {
  id: number
  name: string
  email: string
  role: 'admin' | 'user' | 'guest'
}

function App() {
  // useStateの型推論の例
  // useStateは[状態変数, 更新関数]の2つの要素を返す
  // 更新関数を使わない場合は _ で無視できる
  const [users, _setUsers] = useState<User[]>([
    { id: 1, name: '山田太郎', email: 'yamada@example.com', role: 'admin' },
    { id: 2, name: '佐藤花子', email: 'sato@example.com', role: 'user' },
    { id: 3, name: '鈴木一郎', email: 'suzuki@example.com', role: 'guest' },
  ])

  // イベントハンドラーの型定義の例
  const handleEditUser = (user: User): void => {
    console.log('Editing user:', user)
    // ここで編集処理を実装できます
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-200 to-indigo-400 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* ヘッダー */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            React + TypeScript + Tailwind CSS
          </h1>
          <p className="text-xl text-gray-600">
            学習用サンプルアプリケーション
          </p>
        </header>

        {/* Counter コンポーネントの例 */}
        <section className="mb-12">
          <h2 className="text-3xl font-semibold text-gray-700 mb-6 text-center">
            Counter Component
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Counter initialValue={0} step={1} />
            <Counter initialValue={10} step={5} />
          </div>
        </section>

        {/* UserCard コンポーネントの例 */}
        <section className="mb-12">
          <h2 className="text-3xl font-semibold text-gray-700 mb-6 text-center">
            User Card Component
          </h2>
          <div className="grid grid-cols-1 px-12 md:grid-cols-3 gap-6">
            {users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleEditUser}
              />
            ))}
          </div>
        </section>

        {/* 学習リソース */}
        <footer className="mt-12 text-center">
          <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              学習リソース
            </h3>
            <div className="space-y-2 text-left">
              <p className="text-gray-700">
                <strong>React:</strong>{' '}
                <a
                  href="https://react.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  https://react.dev
                </a>
              </p>
              <p className="text-gray-700">
                <strong>TypeScript:</strong>{' '}
                <a
                  href="https://www.typescriptlang.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  https://www.typescriptlang.org
                </a>
              </p>
              <p className="text-gray-700">
                <strong>Tailwind CSS:</strong>{' '}
                <a
                  href="https://tailwindcss.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  https://tailwindcss.com
                </a>
              </p>
              <p className="text-gray-700">
                <strong>Vite:</strong>{' '}
                <a
                  href="https://vite.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  https://vite.dev
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
