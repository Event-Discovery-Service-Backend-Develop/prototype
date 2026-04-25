import { useQuery } from '@tanstack/react-query';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { getMetricsSummary } from '../services/conference';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Metrics() {
  const { data, isLoading } = useQuery(['metrics'], () => getMetricsSummary().then((res) => res.data));

  if (isLoading) {
    return <div className="rounded-xl bg-white p-8 shadow-sm">Loading metrics…</div>;
  }

  const labels = Object.keys(data ?? {});
  const values = Object.values(data ?? {});

  return (
    <section className="space-y-6">
      <div className="rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Metrics and insights</h1>
        <p className="mt-2 text-sm text-slate-600">System health and conference totals for your admin dashboard.</p>
      </div>

      <div className="rounded-xl bg-white p-8 shadow-sm">
        <Bar
          data={{ labels, datasets: [{ label: 'Metric values', data: values, backgroundColor: 'rgba(14, 165, 233, 0.7)' }] }}
          options={{ responsive: true, plugins: { legend: { position: 'top' } } }}
        />
      </div>
    </section>
  );
}
