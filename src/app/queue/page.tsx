import { getQueueState } from '@/lib/state';

export default async function QueuePage() {
  const state = await getQueueState();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Upload Queue</h1>
      <div className="card">
        <h2 className="text-lg font-medium">Pending</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Filename</th>
              <th>Status</th>
              <th>Scheduled</th>
            </tr>
          </thead>
          <tbody>
            {state.queue.map((item) => (
              <tr key={item.id}>
                <td>{item.filename}</td>
                <td>{item.status}</td>
                <td>{item.scheduledAt ? new Date(item.scheduledAt).toLocaleString() : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2 className="text-lg font-medium">Published</h2>
        <table className="table">
          <thead>
            <tr>
              <th>VideoId</th>
              <th>Title</th>
              <th>PublishedAt</th>
            </tr>
          </thead>
          <tbody>
            {state.published.slice(0, 20).map((v) => (
              <tr key={v.videoId}>
                <td>{v.videoId}</td>
                <td>{v.title}</td>
                <td>{new Date(v.publishedAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
