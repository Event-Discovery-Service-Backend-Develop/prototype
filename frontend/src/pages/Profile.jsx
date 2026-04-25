import { useQuery } from '@tanstack/react-query';
import { fetchProfile, getFavorites } from '../services/auth';

export default function Profile() {
  const { data: profileData, isLoading: profileLoading } = useQuery(['profile'], () => fetchProfile().then((res) => res.data));
  const { data: favoritesData, isLoading: favoritesLoading } = useQuery(['favorites'], () => getFavorites().then((res) => res.data));

  if (profileLoading) {
    return <div className="rounded-xl bg-white p-8 shadow-sm">Loading profile…</div>;
  }

  const user = profileData;

  return (
    <section className="space-y-6">
      <div className="rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Your profile</h1>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Email</p>
            <p className="mt-2 text-lg font-medium text-slate-900">{user?.email || '—'}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Role</p>
            <p className="mt-2 text-lg font-medium text-slate-900">{user?.is_staff ? 'Administrator' : 'Researcher'}</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Favorites</h2>
            <p className="mt-1 text-sm text-slate-600">Saved conference drafts and events.</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{favoritesData?.length ?? 0} saved</span>
        </div>

        <div className="mt-6 space-y-4">
          {favoritesLoading ? (
            <div className="rounded-xl bg-slate-50 p-6 text-slate-500">Loading favorites…</div>
          ) : favoritesData?.length ? (
            favoritesData.map((conference) => (
              <div key={conference.id} className="rounded-2xl border border-slate-200 p-4">
                <p className="font-semibold text-slate-900">{conference.title}</p>
                <p className="text-sm text-slate-600">{conference.location} · {conference.start_date} to {conference.end_date}</p>
              </div>
            ))
          ) : (
            <div className="rounded-xl bg-slate-50 p-6 text-slate-500">No saved conferences yet.</div>
          )}
        </div>
      </div>
    </section>
  );
}
