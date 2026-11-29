
function Hero() {
  return (
    <section className="w-full min-h-[550px] bg-gradient-to-br from-slate-950 via-slate-900 to-green-950 text-white flex items-center px-6 md:px-12 lg:px-20">

      <div className="w-full max-w-6xl mx-auto">

        {/* Live Badge */}
        <div className="inline-flex items-center gap-2 bg-red-500/10 text-red-400 px-4 py-2 rounded-full text-sm mb-6">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          LIVE CRICKET ACTION
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          YOUR LEAGUE.
          <span className="block text-green-400">
            YOUR GAME.
          </span>
          YOUR MOMENT.
        </h1>

        {/* Description */}
        <p className="text-slate-300 text-lg mt-6 max-w-xl leading-relaxed">
          Create tournaments, manage teams, track live scores
          and bring your cricket community together on one platform.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-8">

          <button className="bg-green-500 hover:bg-green-600 px-7 py-3 rounded-lg font-bold transition">
            Explore Tournaments
          </button>

          <button className="border border-white/40 hover:bg-white hover:text-slate-900 px-7 py-3 rounded-lg font-bold transition">
            View Live Scores
          </button>

        </div>

        {/* Statistics */}
        <div className="flex flex-wrap gap-12 mt-12">

          <div>
            <h3 className="text-3xl font-bold text-green-400">
              LIVE
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              Score Updates
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-green-400">
              ALL
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              Types of Leagues
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-green-400">
              ONE
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              Cricket Platform
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
