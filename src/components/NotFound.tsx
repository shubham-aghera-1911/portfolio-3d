export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="font-display text-7xl font-semibold grad-text">404</h1>
      <p className="text-zinc-400">This page doesn't exist.</p>
      <a href="/" className="btn btn-primary">Back to portfolio</a>
    </main>)
}
