import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] p-10 text-center">
      <div className="animate-scale-in animate-float">
        <Image
          src="/images/profile.jpg"
          alt="Swatantra Yadav"
          width={150}
          height={150}
          className="rounded-full mb-6 shadow-lg"
          priority
        />
      </div>
      <h1 className="text-5xl font-bold opacity-0 animate-fade-in animate-delay-100">
        Swatantra Yadav
      </h1>
      <p className="mt-2 text-xl text-foreground/70 opacity-0 animate-fade-in animate-delay-200">
        Senior Software Engineer @ Microsoft
      </p>
      <p className="mt-6 max-w-2xl text-lg text-foreground/60 opacity-0 animate-fade-in animate-delay-300">
        Architecting microservices that handle tens of billions of calls daily. 
        Focused on precision, performance, and security within high-scale environments.
      </p>
      <div className="mt-8 flex gap-4 opacity-0 animate-fade-in animate-delay-400">
        <a
          href="/about"
          className="px-6 py-3 bg-foreground text-background rounded-lg hover:opacity-90 hover:scale-105 transition-all duration-300"
        >
          About Me
        </a>
        <a
          href="/projects"
          className="px-6 py-3 border border-foreground rounded-lg hover:bg-foreground/10 hover:scale-105 transition-all duration-300"
        >
          View Projects
        </a>
        <a
          href="/telemetry-uploader.html"
          className="px-6 py-3 border border-foreground rounded-lg hover:bg-foreground/10 hover:scale-105 transition-all duration-300"
        >
          Read Telemetry Uploader Blog
        </a>
      </div>

      <section className="mt-16 w-full max-w-4xl rounded-2xl border border-foreground/10 p-6 text-left shadow-sm opacity-0 animate-fade-in animate-delay-400">
        <div className="grid gap-6 md:grid-cols-[220px_1fr] md:items-center">
          <Image
            src="/images/college-explorer-search.png"
            alt="College Explorer app"
            width={220}
            height={220}
            className="h-56 w-full rounded-xl object-cover"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-foreground/60">
              Featured app
            </p>
            <h2 className="mt-1 text-3xl font-bold">College Explorer – US Colleges</h2>
            <p className="mt-3 text-foreground/70">
              A free college research app for students, parents, and counselors. Explore more than 5,000 U.S. colleges, compare admissions and costs, discover majors, and build Reach, Match, and Safety lists.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://apps.apple.com/us/app/college-explorer-us-colleges/id6838979861"
                className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90"
                target="_blank"
                rel="noreferrer"
              >
                Download on the App Store →
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.gavs.college_app"
                className="rounded-md border border-foreground/20 px-4 py-2 text-sm font-medium hover:border-foreground/50 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Get it on Google Play →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 w-full max-w-4xl rounded-2xl border border-foreground/10 p-6 text-left shadow-sm opacity-0 animate-fade-in animate-delay-400">
        <div className="grid gap-6 md:grid-cols-[220px_1fr] md:items-center">
          <Image
            src="/images/redmond-rentals.jpg"
            alt="Redmond Rentals website"
            width={220}
            height={220}
            className="h-56 w-full rounded-xl object-cover"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-foreground/60">
              Featured marketplace
            </p>
            <h2 className="mt-1 text-3xl font-bold">Redmond Rentals</h2>
            <p className="mt-3 text-foreground/70">
              A community tool-sharing marketplace for renting lawn equipment, power tools, ladders, and other household equipment from nearby neighbors.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://redmond-rentals.org"
                className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90"
                target="_blank"
                rel="noreferrer"
              >
                Visit website →
              </a>
              <a
                href="https://apps.apple.com/us/app/redmond-rentals/id6850050495"
                className="rounded-md border border-foreground/20 px-4 py-2 text-sm font-medium hover:border-foreground/50 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Download on the App Store →
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.gavs.whybuy&pcampaignid=web_share"
                className="rounded-md border border-foreground/20 px-4 py-2 text-sm font-medium hover:border-foreground/50 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Get it on Google Play →
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
