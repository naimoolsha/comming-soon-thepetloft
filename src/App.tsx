import backgroundImage from "@/assets/background.png";

function App() {

  const facebookLink = "https://www.facebook.com/thepetloftuk";
  const instagramLink = "https://www.instagram.com/thepetloft_uk";
  const tiktokLink = "http://www.tiktok.com/@thepetloft_uk";

  return (
    <div className="relative min-h-screen bg-deep-teal text-white font-heavy overflow-x-hidden selection:bg-primary selection:text-forest-black">
      {/* Background */}
      <div
        className="fixed inset-0 z-0 overflow-hidden"
        aria-hidden
      >
        <img
          src={backgroundImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center grayscale contrast-125 brightness-75"
        />
        <div className="absolute inset-0 bg-deep-teal/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-primary/20 mix-blend-lighten" />
        <div className="absolute inset-0 duotone-overlay" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row">
        <main className="flex-grow flex flex-col justify-center px-6 lg:px-20 py-20 lg:py-0 w-full lg:w-2/3">
          <header className="absolute top-10 left-6 lg:left-20">
            <div className="flex items-center gap-4">
              <img
                src="/logo.svg"
                alt=""
                className="h-20 w-auto"
              />
              <h1 className="font-mono text-sm tracking-tighter uppercase font-bold text-primary">
                The Pet Loft
              </h1>
            </div>
          </header>

          <div className="mt-12">
            <span className="font-mono text-xs tracking-[0.3em] uppercase bg-primary text-forest-black px-2 py-1 mb-6 inline-block font-bold mt-12">
              Launching Soon
            </span>
            <h2 className="title-break font-magazine text-[15vw] lg:text-[10vw] uppercase flex flex-col items-start leading-none tracking-tighter">
              <span className="block">Something</span>
              <span className="block text-primary italic -mt-2 lg:-mt-4 relative z-10">
                Pawsome
              </span>
              <span className="block text-outline text-transparent lg:-mt-4">
                is Coming
              </span>
            </h2>
            <p className="max-w-md mt-8 font-mono text-sm lg:text-base leading-relaxed text-ice-white border-l-2 border-primary pl-6">
              We're building the ultimate destination for your furry friends. From
              premium treats to cozy beds, the best is yet to bark!
            </p>
          </div>
        </main>

        <aside className="w-full lg:w-1/3 bg-ice-white flex flex-col justify-between p-8 lg:p-16 text-forest-black">
          <div className="flex flex-col gap-12 lg:mt-24">
            {/*   <section>
              <h3 className="font-magazine text-4xl uppercase leading-none mb-6">
                Stay Updated
              </h3>
              <form
                className="flex flex-col gap-4"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="relative border-b-2 border-deep-teal py-2">
                  <input
                    className="w-full bg-transparent border-none focus:ring-0 text-forest-black placeholder:text-sage-mist font-mono text-sm px-0 focus:outline-none"
                    placeholder="EMAIL ADDRESS"
                    required
                    type="email"
                  />
                </div>
                <button
                  className="bg-deep-teal hover:bg-forest-black text-primary font-mono font-bold px-6 py-4 transition-all duration-300 uppercase tracking-widest text-sm text-center"
                  type="submit"
                >
                  Notify Me
                </button>
              </form>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-moss-grey font-bold">
                Join 2,500+ pet lovers already on the waitlist.
              </p>
            </section> */}

            <section>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.4em] mb-8 font-bold text-moss-grey">
                Follow the journey
              </h4>
              <nav className="flex flex-col gap-6">
                <a
                  className="flex items-center justify-between group border-b border-sage-mist/40 pb-4 hover:border-primary transition-colors"
                  href={instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="font-magazine text-2xl uppercase group-hover:text-primary transition-colors">
                    Instagram
                  </span>
                  <span className="material-symbols-outlined text-moss-grey group-hover:text-primary">
                    arrow_forward
                  </span>
                </a>
                <a
                  className="flex items-center justify-between group border-b border-sage-mist/40 pb-4 hover:border-primary transition-colors"
                  href={tiktokLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="font-magazine text-2xl uppercase group-hover:text-primary transition-colors">
                    TikTok
                  </span>
                  <span className="material-symbols-outlined text-moss-grey group-hover:text-primary">
                    arrow_forward
                  </span>
                </a>
                <a
                  className="flex items-center justify-between group border-b border-sage-mist/40 pb-4 hover:border-primary transition-colors"
                  href={facebookLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="font-magazine text-2xl uppercase group-hover:text-primary transition-colors">
                    Facebook
                  </span>
                  <span className="material-symbols-outlined text-moss-grey group-hover:text-primary">
                    arrow_forward
                  </span>
                </a>
              </nav>
              <p className="font-mono text-sm font-bold text-primary mt-8">
                @thepetloftUK
              </p>
            </section>
          </div>

          <footer className="mt-20 lg:mt-0">
            <p className="font-mono text-[9px] uppercase tracking-widest text-moss-grey leading-relaxed">
              © 2026 The Pet Loft UK.
              <br />
              Crafted with love for pets.
            </p>
          </footer>
        </aside>
      </div>
    </div>
  );
}

export default App;
