// TypeScriptの型定義の例
interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'user' | 'guest'
}

interface UserCardProps {
  user: User
  onEdit?: (user: User) => void
}

// 関数コンポーネントの型定義
const UserCard: React.FC<UserCardProps> = ({ user, onEdit }) => {
  // 条件付きレンダリングの例
  const getRoleColor = (role: User['role']): string => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800'
      case 'user':
        return 'bg-blue-100 text-blue-800'
      case 'guest':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800">{user.name}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRoleColor(user.role)}`}>
          {user.role}
        </span>
      </div>
      <p className="text-gray-600 mb-4">{user.email}</p>
      {onEdit && (
        <button
          onClick={() => onEdit(user)}
          className="w-full px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition-colors"
        >
          Edit User
        </button>
      )}
    </div>
  )
}

export default UserCard

