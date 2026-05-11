
export default function AdminPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-hibared">Admin Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card"><h2 className="font-bold">Studies</h2><p>Create and manage studies.</p></div>
        <div className="card"><h2 className="font-bold">Participants</h2><p>Review participant progress.</p></div>
        <div className="card"><h2 className="font-bold">Exports</h2><p>Download CSV and consent PDFs.</p></div>
      </div>
    </div>
  );
}
