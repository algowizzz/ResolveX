import { FormEvent, useEffect, useState } from 'react';
import { ShieldOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { userService } from '../services/userService';
import { Role, User } from '../types';
import { http } from '../services/http';

export const AdminPage = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('DEVELOPER');
  const [error, setError] = useState<string | null>(null);

  const loadUsers = async (): Promise<void> => {
    try {
      const result = await userService.getUsers();
      setUsers(result);
    } catch (requestError) {
      setError((requestError as Error).message);
    }
  };

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      void loadUsers();
    }
  }, [user?.role]);

  if (user?.role !== 'ADMIN') {
    return (
      <div className="p-6 fade-in">
        <div className="bg-panel rounded-xl border border-border p-10 text-center">
          <ShieldOff className="w-10 h-10 text-textSecondary mx-auto mb-3" />
          <h2 className="text-lg font-bold mb-1">Access Denied</h2>
          <p className="text-sm text-textSecondary">Only admins can view this page.</p>
        </div>
      </div>
    );
  }

  const handleCreateUser = async (event: FormEvent): Promise<void> => {
    event.preventDefault();

    try {
      await http('/users', {
        method: 'POST',
        body: JSON.stringify({ name, email, password, role })
      });
      setName('');
      setEmail('');
      setPassword('');
      setRole('DEVELOPER');
      await loadUsers();
    } catch (requestError) {
      setError((requestError as Error).message);
    }
  };

  return (
    <div className="p-6 fade-in space-y-6">
      {error && <p className="text-sm text-red-400">{error}</p>}

      <section className="bg-panel rounded-xl border border-border p-6">
        <h2 className="text-base font-semibold mb-4">Create User</h2>
        <form className="grid md:grid-cols-4 gap-3" onSubmit={handleCreateUser}>
          <input
            className="px-3 py-2 rounded-lg text-sm"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Name"
            required
          />
          <input
            className="px-3 py-2 rounded-lg text-sm"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            type="email"
            required
          />
          <input
            className="px-3 py-2 rounded-lg text-sm"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            type="password"
            required
          />
          <div className="flex gap-2">
            <select
              className="px-3 py-2 rounded-lg text-sm flex-1"
              value={role}
              onChange={(event) => setRole(event.target.value as Role)}
            >
              <option value="DEVELOPER">Developer</option>
              <option value="REPORTER">Reporter</option>
              <option value="ADMIN">Admin</option>
            </select>
            <button className="px-4 py-2 rounded-lg bg-accent hover:bg-accentHover text-white text-sm">
              Add
            </button>
          </div>
        </form>
      </section>

      <section className="bg-panel rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-xs text-textSecondary">
              <th className="text-left px-5 py-3 font-medium">User</th>
              <th className="text-left px-5 py-3 font-medium">Email</th>
              <th className="text-left px-5 py-3 font-medium">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((entry) => (
              <tr key={entry.id} className="hover:bg-card/50 transition">
                <td className="px-5 py-3 font-medium">{entry.name}</td>
                <td className="px-5 py-3 text-textSecondary">{entry.email}</td>
                <td className="px-5 py-3">{entry.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};
