import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { useAuth } from '../hooks/useAuth';
import { Role } from '../types';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('REPORTER');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    setError(null);

    try {
      await register({ name, email, password, role });
      navigate('/dashboard');
    } catch (requestError) {
      setError((requestError as Error).message);
    }
  };

  return (
    <AuthLayout subtitle="Create your account">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Full Name</label>
          <input
            type="text"
            className="w-full px-3 py-2.5 rounded-lg text-sm"
            placeholder="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Email</label>
          <input
            type="email"
            className="w-full px-3 py-2.5 rounded-lg text-sm"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Password</label>
          <input
            type="password"
            className="w-full px-3 py-2.5 rounded-lg text-sm"
            placeholder="••••••••"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Role</label>
          <select
            className="w-full px-3 py-2.5 rounded-lg text-sm"
            value={role}
            onChange={(event) => setRole(event.target.value as Role)}
          >
            <option value="REPORTER">Reporter</option>
            <option value="DEVELOPER">Developer</option>
          </select>
        </div>

        <button className="w-full py-2.5 rounded-lg bg-accent hover:bg-accentHover text-white text-sm font-semibold transition">
          Create Account
        </button>
      </form>
      <p className="text-center text-xs text-textSecondary">
        Already have an account?{' '}
        <Link className="text-accent hover:underline" to="/login">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};
