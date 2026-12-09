import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#dce7eb] bg-white/95 shadow-sm backdrop-blur">
      <div className="container-main flex min-h-[68px] flex-wrap items-center justify-between gap-3 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-[#245f78] sm:text-2xl">
          <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-xl bg-[#2b7a9e] text-lg text-white">✚</span>
          <span>MediChannel<span className="ml-1 text-[#e8734a]">.</span></span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-[#526a75] sm:gap-x-5">
          <Link className="transition hover:text-[#2b7a9e]" href="/">Home</Link>
          <Link className="transition hover:text-[#2b7a9e]" href="/doctors">Find Doctors</Link>
          <Link className="transition hover:text-[#2b7a9e]" href="/notices">Notices</Link>
          <Link className="transition hover:text-[#2b7a9e]" href="/appointments">Appointments</Link>
          <Link className="transition hover:text-[#2b7a9e]" href="/login">Login</Link>
          <Link href="/register" className="rounded-lg bg-[#e8734a] px-4 py-2.5 text-white shadow-sm transition hover:bg-[#d9633c]">Register</Link>
        </nav>
      </div>
    </header>
  );
}
