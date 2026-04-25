import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { listConferences, setConferencePredatory } from '../services/conference';
import { Link } from 'react-router-dom';

export default function AdminConferences() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery(['adminConferences'], () => listConferences({}).then((res) => res.data));
  const conferences = data?.results ?? data ?? [];

  const toggleMutation = useMutation(({ id, isPredatory }) => setConferencePredatory(id, isPredatory), {
    onSuccess: () => queryClient.invalidateQueries(['adminConferences']),
  });

  return (
    <section className="space-y-6">
      <div className="rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Admin Conference List</h1>
        <p className="mt-2 text-sm text-slate-600">Review parsed events and verify the latest conference entries.</p>
      </div>

      {isLoading ? (
        <div className="rounded-xl bg-white p-8 shadow-sm">Loading conferences…</div>
      ) : (
        <div className="grid gap-4">
          {conferences.map((conference) => (
            <div key={conference.id} className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-sky-400">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{conference.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">{conference.location} · {conference.start_date} – {conference.end_date}</p>
                </div>
                <div className="flex items-center gap-2">
                  {conference.is_predatory ? (
                    <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">Predatory</span>
                  ) : (
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Safe</span>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleMutation.mutate({ id: conference.id, isPredatory: !conference.is_predatory })}
                    className="rounded-md bg-slate-800 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700"
                  >
                    {conference.is_predatory ? 'Unmark' : 'Mark'}
                  </button>
                  <Link to={`/conference/${conference.id}`} className="rounded-md bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-500">
                    View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
