export default function Loading() {
  return <div className="min-h-screen bg-brand-cream p-8 lg:pl-72"><div className="mb-8 flex gap-4"><div className="skeleton h-14 w-14 rounded-xl" /><div className="space-y-2"><div className="skeleton h-6 w-56 rounded" /><div className="skeleton h-4 w-80 rounded" /></div></div><div className="grid gap-4 md:grid-cols-4">{Array.from({ length: 4 }).map((_, index) => <div key={index} className="skeleton h-36 rounded-xl" />)}</div><div className="skeleton mt-6 h-96 rounded-xl" /></div>;
}
