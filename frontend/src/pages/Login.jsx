import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { login, fetchProfile } from '../services/auth';
import { useAuth } from '../contexts/AuthContext';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export default function Login() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const mutation = useMutation((payload) => login(payload), {
    onSuccess: async (response) => {
      const token = response.data.access;
      try {
        const profile = await fetchProfile();
        signIn(token, profile.data);
      } catch {
        signIn(token, null);
      }
      navigate('/');
    },
    onError: (err) => {
      setError(err.response?.data?.detail || 'Invalid credentials.');
    },
  });

  return (
    <section className="mx-auto max-w-lg rounded-xl bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-900">Sign in</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">Use your account to access saved favorites and admin features.</p>

      <form
        onSubmit={handleSubmit((data) => {
          setError('');
          mutation.mutate(data);
        })}
        className="mt-6 space-y-5"
      >
        <label className="block text-sm font-medium text-slate-700">
          Email
          <input
            type="email"
            {...register('email')}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Password
          <input
            type="password"
            {...register('password')}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
          />
          {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
        </label>

        {error && <div className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

        <button
          type="submit"
          disabled={mutation.isLoading}
          className="w-full rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {mutation.isLoading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-600">
        Don&apos;t have an account? <Link to="/register" className="font-medium text-sky-600 hover:text-sky-500">Create one</Link>.
      </p>
    </section>
  );
}
