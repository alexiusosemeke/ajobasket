function AjoBasketApp() {
  return (
    <>
      <main className="min-h-screen overflow-hidden bg-[#FAF9F5] text-[#183B2B]">
        {/* Header */}
        <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
          <a href="/" className="text-2xl font-extrabold tracking-tight">
            Ajo<span className="text-[#D58A42]">Basket</span>
          </a>

          <span className="rounded-full border border-[#183B2B]/15 px-4 py-2 text-xs font-semibold tracking-wide">
            COMING SOON
          </span>
        </header>

        {/* Hero */}
        <section className="relative mx-auto grid min-h-[78vh] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-12">
          {/* Decorative background */}
          <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#E9E5D8] opacity-60 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-[#EAEFE8] px-4 py-2 text-sm font-medium text-[#315C40]">
              <span className="h-2 w-2 rounded-full bg-[#D58A42]" />A better way
              to plan your food
            </div>

            <h1 className="max-w-xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Good food.
              <br />
              Better planning.
              <br />
              <span className="text-[#D58A42]">Less worry.</span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-[#183B2B]/65">
              Your everyday food provisions, made easier. Plan ahead, contribute
              at your own pace, and get the food essentials you need without the
              pressure of paying all at once.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#how-it-works"
                className="rounded-full bg-[#183B2B] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#28553D]"
              >
                Discover AjoBasket
                <span className="ml-3">→</span>
              </a>
              <span className="text-sm text-[#183B2B]/55">
                Something good is on the way.
              </span>
            </div>
          </div>

          {/* Visual */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -left-5 top-12 h-24 w-24 rounded-full bg-[#E9B77F]/30 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2.5rem] bg-[#E9EBDD] p-7 sm:p-10">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold tracking-wide">
                  THE AJOBASKET WAY
                </span>
                <span className="text-2xl">✳</span>
              </div>

              <div className="my-10 flex items-center justify-center">
                <div className="relative flex h-64 w-64 items-center justify-center rounded-full bg-[#D9E1D1] sm:h-80 sm:w-80">
                  <div className="absolute h-52 w-52 rounded-full border border-[#183B2B]/10 sm:h-64 sm:w-64" />
                  <div className="text-center">
                    <span className="block text-7xl sm:text-8xl">🧺</span>
                    <span className="mt-3 block text-sm font-semibold tracking-widest">
                      YOUR BASKET
                    </span>
                  </div>
                  <span className="absolute right-3 top-10 text-4xl">🥑</span>
                  <span className="absolute bottom-8 left-5 text-4xl">🥕</span>
                  <span className="absolute bottom-5 right-12 text-4xl">
                    🌽
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-white/80 p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#183B2B]/50">
                  A little planning goes a long way
                </p>
                <p className="mt-2 text-lg font-bold">
                  Your food. Your pace. Your basket.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-white px-5 py-4 shadow-xl shadow-[#183B2B]/10 sm:-right-8">
              <p className="text-xs text-[#183B2B]/50">
                A better way to provide
              </p>
              <p className="mt-1 font-bold">Coming your way ✨</p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="bg-[#183B2B] px-6 py-20 text-white lg:px-12"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#E9B77F]">
                A simpler approach
              </p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Food provisioning, reimagined.
              </h2>
              <p className="mt-4 leading-7 text-white/65">
                AjoBasket helps you prepare for your household food needs
                through planned packages and flexible instalment payments.
              </p>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "Choose your basket",
                  description: "Find a food package that suits your needs.",
                },
                {
                  number: "02",
                  title: "Contribute over time",
                  description:
                    "Pay towards your basket in manageable instalments.",
                },
                {
                  number: "03",
                  title: "Receive your provisions",
                  description:
                    "Get your food package delivered or arrange collection.",
                },
              ].map((item) => (
                <div
                  key={item.number}
                  className="border-t border-white/20 pt-6"
                >
                  <span className="text-sm font-semibold text-[#E9B77F]">
                    {item.number}
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-white/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-[#183B2B]/55 sm:flex-row lg:px-12">
          <p>© {new Date().getFullYear()} AjoBasket. All rights reserved.</p>
          <p>Making everyday food provisions easier.</p>
        </footer>
      </main>
    </>
  );
}

export default AjoBasketApp;
