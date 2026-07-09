'use client';

import { Trash2, Shield, User as UserIcon } from 'lucide-react';

interface User {
  id: string;
  uid: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  createdAt: Date;
}

interface UserListProps {
  users: User[];
  onDelete: (userId: string) => void;
  onRoleChange: (userId: string, newRole: string) => void;
}

export default function UserList({
  users,
  onDelete,
  onRoleChange,
}: UserListProps) {
  const getRoleBadge = (role: string) => {
    return (
      <span
        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
          role === 'admin'
            ? 'bg-purple-50 text-purple-700'
            : 'bg-blue-50 text-blue-700'
        }`}
      >
        {role === 'admin' ? <Shield size={14} /> : <UserIcon size={14} />}
        {role.charAt(0).toUpperCase() + role.slice(1)}
      </span>
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-border">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Name
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Email
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Phone
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Role
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Joined
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 text-sm font-medium text-foreground">
                {user.name}
              </td>
              <td className="px-6 py-4 text-sm text-foreground">
                {user.email}
              </td>
              <td className="px-6 py-4 text-sm text-foreground">
                {user.phone}
              </td>
              <td className="px-6 py-4 text-sm">
                <select
                  value={user.role}
                  onChange={(e) => onRoleChange(user.id, e.target.value)}
                  className="px-3 py-1 border border-border rounded text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td className="px-6 py-4 text-sm text-foreground/60">
                {user.createdAt?.toLocaleDateString()}
              </td>
              <td className="px-6 py-4 text-sm">
                <button
                  onClick={() => onDelete(user.id)}
                  className="text-red-600 hover:text-red-800 font-medium flex items-center gap-1 transition-colors"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
