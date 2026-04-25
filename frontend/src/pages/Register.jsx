import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { register as registerUser, login, fetchProfile } from '../services/auth';
import { useAuth } from '../contexts/AuthContext';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  confirmPassword: z.string().min(6),
});

export default function Register() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [error, setError] = useState('');

  const { register, handleSubmit, watch, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
  const password = watch('password');
  const confirmPassword = watch('confirmPassword');

  const mutation = useMutation(
    (payload) => registerUser(payload).then(async () => {
      const loginResponse = await login({ email: payload.email, password: payload.password });
      const token = loginResponse.data.access;
      const profile = await fetchProfile();
      return { token, profile: profile.data };
    }),
    {
      onSuccess: ({ token, profile }) => {
        signIn(token, profile);
        navigate('/');
      },
      onError: (err) => {
        setError(err.response?.data?.detail || 'Registration failed.');
      },
    }
  );

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    mutation.mutate({ email: data.email, password: data.password });
  };

  return (
    <section className="mx-auto max-w-lg rounded-xl bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-900">Create account</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">Register to save favorites and access your profile.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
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

        <label className="block text-sm font-medium text-slate-700">
          Confirm password
          <input
            type="password"
            {...register('confirmPassword')}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
          />
          {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>}
          {password && confirmPassword && password !== confirmPassword && (
            <p className="mt-1 text-sm text-red-600">Passwords do not match.</p>
          )}
        </label>

        {error && <div className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

        <button
          type="submit"
          disabled={mutation.isLoading}
          className="w-full rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {mutation.isLoading ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-600">
        Already have an account? <Link to="/login" className="font-medium text-sky-600 hover:text-sky-500">Sign in</Link>.
      </p>
    </section>
  );
}
