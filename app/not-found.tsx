export default function NotFound() {
  return (
    <div className="flex h-screen items-center justify-center bg-[#F5F0E6] text-[#6B1E16]">
      <div className="text-center">
        <h1 className="text-4xl font-serif font-bold mb-4">404 - Pagina non trovata</h1>
        <p>Il sentiero si è smarrito nella selva oscura.</p>
        <a href="/" className="mt-6 inline-block text-blue-600 underline">Torna all'inizio</a>
      </div>
    </div>
  );
}
