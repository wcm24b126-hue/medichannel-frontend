import Link from "next/link";
import PublicLayout from "@/components/common/public-layout";
import DoctorSearch from "@/components/doctors/doctor-search";

export default function HomePage() {
  return (
    <PublicLayout>
      <div className="grid gap-7">
        <section className="relative isolate overflow-hidden rounded-2xl border border-[#d8e9ee] bg-gradient-to-r from-[#eef8fb] via-white to-[#fff3ec] shadow-sm">
          <div className="grid items-center gap-7 p-6 sm:p-9 lg:grid-cols-[1.15fr_.85fr] lg:p-12">
            <div className="max-w-2xl">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#2b7a9e]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#226583]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Welcome to Lanka Care Hospital, Colombo
              </p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#183b49] sm:text-5xl lg:text-6xl">
                Your doctor, <span className="text-[#2b7a9e]">one tap away</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#607782] sm:text-lg">
                Book a visit, follow your number live, or chat with your doctor online.
                Manage your hospital appointments in one convenient place.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/doctors" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#e8734a] px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-[#d9633c]">
                  Find a doctor <span aria-hidden="true" className="ml-2">→</span>
                </Link>
                <Link href="/login" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#d9e2e6] bg-white px-6 py-3 font-semibold text-[#526a75] transition hover:bg-[#f7fbfc]">
                  Log in
                </Link>
                <Link href="/register" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#2b7a9e] px-6 py-3 font-semibold text-[#2b7a9e] transition hover:bg-[#2b7a9e]/5">
                  Create an account
                </Link>
              </div>
              <p className="mt-5 text-xs text-[#78909a]">Lanka Care Hospital · Digital channelling and appointment services</p>
            </div>
            <div className="relative mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-white/80 bg-white shadow-lg">
              <div className="aspect-[5/4] bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-doctor-1000.jpg')" }} role="img" aria-label="Doctor at Lanka Care Hospital" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#143c4b]/90 via-[#143c4b]/35 to-transparent p-5 pt-16 text-white">
                <p className="text-sm font-semibold">Care that keeps you connected</p>
                <p className="mt-1 text-xs text-white/80">Appointments, queue updates and online consultations in one place.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <article className="rounded-xl border border-[#e2e9ec] bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2b7a9e]">01 · Discover</p>
            <h2 className="mt-3 text-lg font-bold text-[#243e49]">Find your specialist</h2>
            <p className="mt-2 text-sm leading-6 text-[#687d86]">Browse hospital doctors and review their specialisations and consultation details.</p>
          </article>
          <article className="rounded-xl border border-[#e2e9ec] bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2b7a9e]">02 · Book</p>
            <h2 className="mt-3 text-lg font-bold text-[#243e49]">Choose a session</h2>
            <p className="mt-2 text-sm leading-6 text-[#687d86]">Select a suitable consultation session and manage your booking online.</p>
          </article>
          <article className="rounded-xl border border-[#e2e9ec] bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2b7a9e]">03 · Stay informed</p>
            <h2 className="mt-3 text-lg font-bold text-[#243e49]">Follow your queue</h2>
            <p className="mt-2 text-sm leading-6 text-[#687d86]">Keep up with appointment progress and access your consultation workspace.</p>
          </article>
        </section>

        <section className="rounded-2xl border border-[#e2e9ec] bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2b7a9e]">Our medical team</p>
              <h2 className="mt-2 text-2xl font-bold text-[#183b49]">Find a doctor</h2>
              <p className="mt-2 text-sm text-[#687d86]">Search the available doctors and specialisations at Lanka Care Hospital.</p>
            </div>
            <Link href="/doctors" className="text-sm font-semibold text-[#2b7a9e] hover:underline">View all doctors →</Link>
          </div>
          <DoctorSearch />
        </section>
      </div>
    </PublicLayout>
  );
}
