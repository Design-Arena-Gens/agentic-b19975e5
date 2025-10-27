import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Shorts Uploader Agent</h1>
      <p className="text-neutral-300">Automates scanning, metadata, thumbnails, and YouTube upload.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card space-y-2">
          <h2 className="text-xl font-medium">Queue</h2>
          <p className="text-neutral-400">View upcoming uploads and logs.</p>
          <Link className="btn" href="/queue">Open Queue</Link>
        </div>
        <div className="card space-y-2">
          <h2 className="text-xl font-medium">Scan Content</h2>
          <p className="text-neutral-400">Scan the content folder for new videos.</p>
          <form action="/api/scan" method="post">
            <button className="btn" type="submit">Scan Now</button>
          </form>
        </div>
      </div>
    </div>
  );
}
