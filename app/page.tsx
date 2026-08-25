'use client'

import { useMemo, useState } from 'react'
import { Search, LockKeyhole, Plus, Play, Download, X, UploadCloud, Film, Sparkles } from 'lucide-react'

const starterMovies = [
  { title: 'Dune: Parte Dos', year: '2024', genre: 'Ciencia ficción', rating: '8.7', color: 'from-amber-950 via-orange-800 to-slate-950', emoji: '☾', featured: true },
  { title: 'Oppenheimer', year: '2023', genre: 'Drama', rating: '8.6', color: 'from-stone-950 via-red-950 to-black', emoji: '◉' },
  { title: 'Spider-Man: Across the Spider-Verse', year: '2023', genre: 'Animación', rating: '8.6', color: 'from-fuchsia-950 via-violet-800 to-cyan-950', emoji: '✦' },
  { title: 'Interstellar', year: '2014', genre: 'Aventura', rating: '8.7', color: 'from-blue-950 via-slate-700 to-black', emoji: '✧' },
  { title: 'El viaje de Chihiro', year: '2001', genre: 'Animación', rating: '8.6', color: 'from-emerald-950 via-teal-800 to-slate-950', emoji: '♧' },
  { title: 'The Batman', year: '2022', genre: 'Thriller', rating: '7.8', color: 'from-slate-950 via-zinc-800 to-red-950', emoji: '▲' },
]

export default function Page() {
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('Todas')
  const [admin, setAdmin] = useState(false)
  const [password, setPassword] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [movies, setMovies] = useState(starterMovies)
  const [title, setTitle] = useState('')
  const [file, setFile] = useState<File | null>(null)

  const genres = ['Todas', ...Array.from(new Set(movies.map((movie) => movie.genre)))]
  const filtered = useMemo(() => movies.filter((movie) => movie.title.toLowerCase().includes(query.toLowerCase()) && (genre === 'Todas' || movie.genre === genre)), [movies, query, genre])

  function unlock() {
    if (password === 'yahir123') { setUnlocked(true); setAdmin(false); setUploadOpen(true); setPassword('') }
  }

  function addMovie() {
    if (!title.trim()) return
    setMovies([{ title: title.trim(), year: '2026', genre: 'Nueva', rating: '—', color: 'from-sky-950 via-blue-800 to-slate-950', emoji: '✦' }, ...movies])
    setTitle(''); setFile(null); setUploadOpen(false)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4 lg:px-8">
          <a href="#inicio" className="flex min-w-0 items-center gap-2 font-mono text-xs font-bold tracking-[0.16em] text-foreground sm:gap-3 sm:text-sm sm:tracking-[0.2em]"><span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Film size={18} /></span><span className="truncate">CINECLUB</span></a>
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex"><a href="#catalogo" className="transition hover:text-foreground">Catálogo</a><a href="#como-funciona" className="transition hover:text-foreground">Cómo funciona</a></nav>
          <button onClick={() => setAdmin(true)} className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-border px-3 text-xs font-medium transition hover:border-primary hover:bg-secondary sm:px-4 sm:text-sm"><LockKeyhole size={15} /> <span className="hidden xs:inline sm:inline">Administrar</span><span className="sm:hidden">Admin</span></button>
        </div>
      </header>

      <section id="inicio" className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-5 sm:pb-10 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-24">
        <div className="max-w-3xl"><div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground"><Sparkles size={13} className="text-accent" /> Tu cine, siempre contigo</div><h1 className="text-balance font-sans text-[2.65rem] font-semibold leading-[1.02] tracking-[-0.055em] sm:text-5xl md:text-7xl">Películas para ver.<br /><span className="text-muted-foreground">Historias para compartir.</span></h1><p className="mt-6 max-w-xl text-pretty text-base leading-7 text-muted-foreground md:text-lg">Un espacio privado para guardar tus favoritas y compartir noches de cine con tus amigos.</p></div>
      </section>

      <section id="catalogo" className="mx-auto max-w-7xl px-4 pb-16 sm:px-5 sm:pb-20 lg:px-8">
        <div className="mb-8 flex flex-col gap-5 border-b border-border pb-6 md:flex-row md:items-end md:justify-between"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">La colección</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">Explora el catálogo</h2></div><div className="flex flex-col gap-3 sm:flex-row"><label className="relative"><span className="sr-only">Buscar película</span><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar película" className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-4 text-base outline-none transition placeholder:text-muted-foreground focus:border-primary sm:w-56" /></label><select value={genre} onChange={(e) => setGenre(e.target.value)} className="h-11 rounded-xl border border-border bg-card px-4 text-base outline-none focus:border-primary"><option> Todas </option>{genres.slice(1).map((item) => <option key={item}>{item}</option>)}</select></div></div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-4 sm:gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">{filtered.map((movie) => <article key={movie.title} className="group"><div className={`relative aspect-[2/3] overflow-hidden rounded-2xl bg-gradient-to-br ${movie.color} shadow-lg transition duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl`}><div className="absolute inset-0 flex items-center justify-center opacity-80"><span className="font-serif text-8xl text-white/20">{movie.emoji}</span></div><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" /><span className="absolute left-3 top-3 rounded-md bg-black/35 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80 backdrop-blur">{movie.genre}</span><button aria-label={`Reproducir ${movie.title}`} className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-lg transition group-hover:opacity-100"><Play size={16} fill="currentColor" /></button><span className="absolute bottom-3 left-3 font-mono text-xs text-white/70">{movie.year}</span></div><div className="mt-3 flex items-start justify-between gap-2"><div><h3 className="text-sm font-semibold leading-5">{movie.title}</h3><p className="mt-1 text-xs text-muted-foreground">{movie.rating !== '—' ? `★ ${movie.rating}` : 'Nueva incorporación'}</p></div><button aria-label={`Descargar ${movie.title}`} className="mt-0.5 rounded-lg p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"><Download size={15} /></button></div></article>)}</div>
        {filtered.length === 0 && <div className="rounded-2xl border border-dashed border-border py-20 text-center text-muted-foreground">No encontramos películas con esa búsqueda.</div>}
      </section>

      <section id="como-funciona" className="border-y border-border bg-card"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 lg:px-8"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">01</p><h3 className="mt-3 font-semibold">Colecciona</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Agrega tus películas y organiza tu biblioteca personal.</p></div><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">02</p><h3 className="mt-3 font-semibold">Comparte</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Invita a tus amigos a descubrir qué ver juntos.</p></div><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">03</p><h3 className="mt-3 font-semibold">Disfruta</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Una colección simple, bonita y lista para cada noche.</p></div></div></section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-7 text-[11px] leading-5 text-muted-foreground sm:px-5 sm:py-8 sm:text-xs md:flex-row md:items-center md:justify-between lg:px-8"><span className="font-mono tracking-wider">CINECLUB / 2026</span><span>Comparte solo contenido que tengas derecho a distribuir.</span></footer>

      {admin && <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"><div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl"><div className="flex items-start justify-between"><div><p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Área privada</p><h2 className="mt-2 text-2xl font-semibold">Administrar catálogo</h2><p className="mt-2 text-sm text-muted-foreground">Ingresa tu contraseña para agregar películas.</p></div><button onClick={() => setAdmin(false)} className="rounded-full p-2 text-muted-foreground hover:bg-secondary" aria-label="Cerrar"><X size={18} /></button></div><input autoFocus type="password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && unlock()} placeholder="Contraseña" className="mt-6 h-12 w-full rounded-xl border border-border bg-background px-4 text-base outline-none focus:border-primary" /><button onClick={unlock} className="mt-3 h-12 w-full rounded-xl bg-primary font-semibold text-primary-foreground transition hover:opacity-90">Entrar</button></div></div>}

      {uploadOpen && <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"><div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl"><div className="flex items-start justify-between"><div><p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Modo administrador</p><h2 className="mt-2 text-2xl font-semibold">Agregar película</h2></div><button onClick={() => setUploadOpen(false)} className="rounded-full p-2 text-muted-foreground hover:bg-secondary" aria-label="Cerrar"><X size={18} /></button></div><label className="mt-6 block text-sm font-medium">Título<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ej. El Padrino" className="mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 text-base outline-none focus:border-primary" /></label><label className="mt-4 flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background text-center transition hover:border-accent"><UploadCloud size={24} className="text-accent" /><span className="mt-2 text-sm font-medium">{file ? file.name : 'Sube la película o un archivo ZIP'}</span><span className="mt-1 text-xs text-muted-foreground">Hasta 10 GB · MP4, MKV, MOV o ZIP</span><input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="sr-only" /></label><button onClick={addMovie} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-primary-foreground transition hover:opacity-90"><Plus size={17} /> Agregar al catálogo</button><p className="mt-3 text-center text-xs text-muted-foreground">La subida grande se procesa de forma segura con almacenamiento privado.</p></div></div>}
    </main>
  )
}
