import { useQuery, useMutation } from '@tanstack/react-query';
import { triggerParser, getParserLogs } from '../services/conference';

export default function AdminParser() {
  const { data: logs, refetch } = useQuery(['parserLogs'], () => getParserLogs().then((res) => res.data), { staleTime: 60000 });
  const mutation = useMutation(() => triggerParser(), {
    onSuccess: () => {
      refetch();
    },
  });

  return (
    <section className="space-y-6">
      <div className="rounded-xl bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Parser control</h1>
            <p className="mt-2 text-sm text-slate-600">Run the conference scraper and inspect recent parser logs.</p>
          </div>
          <button
            onClick={() => mutation.mutate()}
            className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500"
          >
            {mutation.isLoading ? 'Running parser…' : 'Trigger parser'}
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Recent logs</h2>
        {logs?.length ? (
          <div className="mt-4 space-y-3">
            {logs.map((log) => (
              <div key={log.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-900">{log.created_at}</p>
                <p className="mt-2 text-sm text-slate-700 whitespace-pre-line">{log.message || log.status || 'No details'}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-2xl bg-slate-50 p-6 text-sm text-slate-500">No parser logs available yet.</div>
        )}
      </div>
    </section>
  );
}
