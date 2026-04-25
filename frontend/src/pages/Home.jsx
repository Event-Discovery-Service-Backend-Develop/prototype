import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listConferences } from '../services/conference';
import { getFavorites, addFavorite, removeFavorite } from '../services/auth';
import { useAuth } from '../contexts/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [startAfter, setStartAfter] = useState('');
  const [startBefore, setStartBefore] = useState('');
  const [topic, setTopic] = useState('');

  const { data: conferenceData, isLoading } = useQuery(['conferences', search, startAfter, startBefore, topic], () =>
    listConferences({
      search,
      tags: topic,
      start_date_after: startAfter || undefined,
      start_date_before: startBefore || undefined,
    }).then((res) => res.data),
    { keepPreviousData: true }
  );

  const { data: favoritesData } = useQuery(
    ['favorites'],
    () => getFavorites().then((res) => res.data),
    { enabled: !!user }
  );

  const favoriteIds = useMemo(() => new Set(favoritesData?.map((item) => item.id) ?? []), [favoritesData]);

  const favoriteMutation = useMutation((id) => addFavorite(id), {
    onSuccess: () => queryClient.invalidateQueries(['favorites']),
  });

  const unfavoriteMutation = useMutation((id) => removeFavorite(id), {
    onSuccess: () => queryClient.invalidateQueries(['favorites']),
  });

  const conferences = conferenceData?.results ?? conferenceData ?? [];

  return (
    <section>
      <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Browse Conferences</h1>
        <p className="mt-2 text-sm text-slate-600">Search and filter the latest scientific event listings.</p>

        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or organizer"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
          />
          <input
            type="date"
            value={startAfter}
            onChange={(e) => setStartAfter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
          />
          <input
            type="date"
            value={startBefore}
            onChange={(e) => setStartBefore(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
          />
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Topic / field"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
          />
        </div>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div className="rounded-xl bg-white p-8 text-center text-slate-500 shadow-sm">Loading events...</div>
        ) : conferences.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center text-slate-500 shadow-sm">No conferences found.</div>
        ) : (
          conferences.map((conference) => (
            <article key={conference.id} className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-semibold text-slate-900">{conference.title}</h2>
                    {conference.is_predatory && (
                      <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-red-700">
                        Predatory
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{conference.location} · {conference.start_date} to {conference.end_date}</p>
                  <p className="mt-2 text-sm text-slate-700">{conference.description ?? conference.summary ?? 'No description available.'}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to={`/conference/${conference.id}`}
                    className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500"
                  >
                    View details
                  </Link>
                  {user && (
                    favoriteIds.has(conference.id) ? (
                      <button
                        type="button"
                        onClick={() => unfavoriteMutation.mutate(conference.id)}
                        className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                      >
                        Remove Favorite
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => favoriteMutation.mutate(conference.id)}
                        className="rounded-md bg-slate-700 px-4 py-2 text-sm font-medium text-white hover:bg-slate-600"
                      >
                        Add Favorite
                      </button>
                    )
                  )}
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
