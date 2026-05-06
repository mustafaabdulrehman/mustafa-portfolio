export default function MustafaPortfolio() {
  const projects = [
    {
      title: "Business Storytelling Reel",
      type: "Instagram Reel",
      link: "https://www.instagram.com/reel/DQO-3ffCKF-/",
    },
    {
      title: "High Retention Edit",
      type: "Instagram Reel",
      link: "https://www.instagram.com/reel/DPRZnchCLlV/",
    },
    {
      title: "Cinematic Short Form",
      type: "Instagram Reel",
      link: "https://www.instagram.com/reel/DXjooh9kQkm/",
    },
    {
      title: "Creative Showcase 01",
      type: "Drive Project",
      link: "https://drive.google.com/file/d/10Xmj6GxH2Jz-M4Y0D3ZeoR_jsWYAikR1/view",
    },
    {
      title: "Creative Showcase 02",
      type: "Drive Project",
      link: "https://drive.google.com/file/d/19y90Gpf9r9E0yESKXhGXx0JXHOWipzJC/view",
    },
    {
      title: "Creative Showcase 03",
      type: "Drive Project",
      link: "https://drive.google.com/file/d/10bl9UhgoKdnhSkq_y8e5L4bXC_-owi5t/view",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* HERO */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-black to-black opacity-95" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-zinc-400">
            Video Editor • Storytelling Specialist
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Mustafa AbdulRehman
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl">
            Retention-focused video editor helping creators and brands turn
            attention into growth through cinematic storytelling and engaging
            short-form content.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#work"
              className="rounded-2xl bg-white px-8 py-4 text-sm font-semibold text-black transition hover:scale-105"
            >
              View Work
            </a>

            <a
              href="#contact"
              className="rounded-2xl border border-zinc-700 px-8 py-4 text-sm font-semibold transition hover:border-white"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-8">
            <h2 className="text-5xl font-bold">200K+</h2>
            <p className="mt-4 text-zinc-400">
              Helped scale a business storytelling page from 0 to 200k followers
              in 1 year.
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-8">
            <h2 className="text-5xl font-bold">Solo</h2>
            <p className="mt-4 text-zinc-400">
              Independently handling editing workflow and creative execution.
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-8">
            <h2 className="text-5xl font-bold">Short + Long</h2>
            <p className="mt-4 text-zinc-400">
              Experience across high-retention reels and long-form storytelling.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500">
              About
            </p>

            <h2 className="text-4xl font-bold leading-tight">
              More than just editing.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-relaxed text-zinc-400">
              I specialize in creating engaging short-form and long-form content
              designed to retain attention and improve viewer engagement. My
              work focuses heavily on pacing, storytelling, emotional flow, and
              hook optimization.
            </p>

            <p className="mt-6 text-lg leading-relaxed text-zinc-400">
              Alongside editing, I’ve also started contributing to scripting —
              especially creating strong hooks that improve retention in the
              first few seconds of a video.
            </p>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 flex items-end justify-between">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500">
                Featured Work
              </p>

              <h2 className="text-4xl font-bold">Selected Projects</h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group rounded-3xl border border-zinc-900 bg-zinc-950 p-8 transition duration-300 hover:border-zinc-700 hover:bg-zinc-900"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                      {project.type}
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold transition group-hover:translate-x-1">
                      {project.title}
                    </h3>
                  </div>

                  <div className="text-zinc-600 transition group-hover:text-white">
                    ↗
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500">
            Services
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-8">
              <h3 className="text-2xl font-semibold">Reel Editing</h3>
              <p className="mt-4 leading-relaxed text-zinc-400">
                High-retention short-form content optimized for engagement,
                storytelling, pacing, and watch time.
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-8">
              <h3 className="text-2xl font-semibold">Long-form Editing</h3>
              <p className="mt-4 leading-relaxed text-zinc-400">
                Structured long-form edits focused on narrative flow, audience
                retention, and clean cinematic presentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* JOB CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[40px] border border-zinc-900 bg-zinc-950 p-10 text-center md:p-16">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500">
            Open To Work
          </p>

          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Looking for opportunities with creators, brands, and content teams.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Currently seeking video editing opportunities where storytelling,
            retention, and content quality matter.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="border-t border-zinc-900 px-6 py-24"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500">
            Contact
          </p>

          <h2 className="text-4xl font-bold">Let’s work together.</h2>

          <div className="mt-12 space-y-5 text-lg text-zinc-400">
            <p>
              Email:{" 
