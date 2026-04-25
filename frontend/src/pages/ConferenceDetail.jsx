import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getConference } from '../services/conference';
import { getFavorites, addFavorite, removeFavorite } from '../services/auth';

export default function ConferenceDetail() {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const { data: conference, isLoading } = useQuery(['conference', id], () => getConference(id).then((res) => res.data), {
    enabled: Boolean(id),
  });

  const { data: favoritesData } = useQuery(['favorites'], () => getFavorites().then((res) => res.data), { enabled: !!user });
  const favoriteIds = new Set(favoritesData?.map((item) => item.id) ?? []);

  const favoriteMutation = useMutation(() => addFavorite(id), {
    onSuccess: () => queryClient.invalidateQueries(['favorites']),
  });

  const unfavoriteMutation = useMutation(() => removeFavorite(id), {
    onSuccess: () => queryClient.invalidateQueries(['favorites']),
  });

  if (isLoading) {
    return <div className="rounded-xl bg-white p-8 shadow-sm">Loading conference…</div>;
  }

  if (!conference) {
    return <div className="rounded-xl bg-white p-8 shadow-sm">Conference not found.</div>;
  }

  const isFavorite = favoriteIds.has(conference.id);

  return (
    <article className="rounded-xl bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-semibold text-slate-900">{conference.title}</h1>
            {conference.is_predatory && (
              <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
                ⚠️ Predatory
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-slate-600">{conference.location} · {conference.start_date} to {conference.end_date}</p>
        </div>
        <button
          onClick={() => (isFavorite ? unfavoriteMutation.mutate() : favoriteMutation.mutate())}
          className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500"
        >
          {isFavorite ? 'Remove from favorites' : 'Save to favorites'}
        </button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-6">
          <h2 className="text-lg font-semibold text-slate-900">About</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">{conference.description ?? conference.summary ?? 'No description available.'}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-6">
          <h2 className="text-lg font-semibold text-slate-900">Details</h2>
          <dl className="mt-3 space-y-3 text-sm text-slate-700">
            <div>
              <dt className="font-medium">Location</dt>
              <dd>{conference.location || 'Unknown'}</dd>
            </div>
            <div>
              <dt className="font-medium">Dates</dt>
              <dd>{conference.start_date} – {conference.end_date}</dd>
            </div>
            <div>
              <dt className="font-medium">Organizer</dt>
              <dd>{conference.organizer || 'Not provided'}</dd>
            </div>
            <div>
              <dt className="font-medium">Category</dt>
              <dd>{conference.category || 'General'}</dd>
            </div>
            <div>
              <dt className="font-medium">Website</dt>
              <dd>
                {conference.website ? (
                  <a href={conference.website} target="_blank" rel="noreferrer" className="text-sky-600 hover:text-sky-500">
                    Visit event site
                  </a>
                ) : 'Not available'}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}
