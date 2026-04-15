import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { useAuth } from '../hooks/useAuth';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (requestError) {
      setError((requestError as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout subtitle="Sign in to your workspace">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="text-red-400 text-sm">{error}</p>}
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
        <button
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-accent hover:bg-accentHover text-white text-sm font-semibold transition"
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
      <p className="text-center text-xs text-textSecondary">
        Don't have an account?{' '}
        <Link className="text-accent hover:underline" to="/register">
          Register
        </Link>
      </p>
    </AuthLayout>
  );
};
