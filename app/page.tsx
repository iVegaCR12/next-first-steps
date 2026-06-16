import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center p-24 gap-4">
      <span className="text-5xl">Hola mundo</span>
      <p className="text-lg text-slate-600">Bienvenido a la página principal.</p>
      <Link
        href="/about"
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Ir a About Page
      </Link>
    </div>
  );
}