import { useState, useEffect } from 'react'
import { Search, Trash2, MoreHorizontal } from 'lucide-react'
import usersService from './service'
import { showError, showSuccess } from '@/shared/utils/helper'
import { CONSTANT, ROLES, statusMessages } from '@/shared/utils/constant'
import type { AxiosError } from 'axios'

export default function Users() {
  const [users, setUsers] = useState<Users[]>([])
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timeout = setTimeout(() => {
      loadUsers()
    }, 300)
    return () => clearTimeout(timeout)
  }, [search, page])

  const loadUsers = async () => {
    setLoading(true)
    try {
      const { data } = await usersService.allUsers({ page, search })
      setUsers(data.result.map((r: LocalUser) => ({...r, showOpt: false})))
      setTotalPages(data.pages)
    } catch (err) {
      const e = err as AxiosError<{ message: string }>
      showError(e?.message || statusMessages.wentWrong)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this user?')) return
    try {
      const { message }: any = await usersService.deleteUser(id)
      showSuccess(message);
      await loadUsers()
    } catch (err) {
      const e = err as AxiosError<{ message: string }>
      showError(e?.message || statusMessages.wentWrong)
    }
  }

const toggleOpts = (id: number) => {
  setUsers(prev =>
    prev.map(u => ({
      ...u,
      showOpt: u.id === id ? !u.showOpt : false
    }))
  )
}


  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Users</h1>
          <p className="text-gray-500">Manage user accounts and permissions</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full pl-10 pr-4 py-2 border rounded focus:outline-none focus:ring"
          />
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-2">User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="py-2">
                      <div className="flex items-center space-x-3">
                        {
                          user.image_url ?
                            <img src={CONSTANT.s3Url + user.image_url} className="w-8 h-8 rounded-full object-cover" /> :
                            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold shadow-md">{user?.name.charAt(0)}</span>
                        }
                        <span>{user.name}</span>
                      </div>
                    </td>
                    <td className="text-gray-600">{user.email}</td>
                    <td>
                      <span
                        className={`px-2 py-1 rounded text-xs ${user.role === ROLES.admin ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-800'
                          }`}
                      >

                        {ROLES[user.role as number]}
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="relative inline-block text-left">
                        <button className="p-2 hover:bg-gray-100 rounded" onClick={() => toggleOpts(user.id)}>
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                        {
                          user.showOpt &&
                          <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow z-10">
                            <button
                              onClick={() => handleDelete(user?.id as number)}
                              className="w-full text-left px-4 py-2 hover:bg-red-100 text-red-600 flex items-center"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </button>
                          </div>
                        }
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-between items-center mt-4 text-sm">
            <span className="text-gray-500">Page {page} of {totalPages}</span>
            <div className="space-x-2">
              <button
                onClick={() => setPage(p => p - 1)}
                disabled={page === 1}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(p => p + 1)}
                disabled={page === totalPages}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
