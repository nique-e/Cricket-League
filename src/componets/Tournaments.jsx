
function Tournaments() {
  const tournaments = [
    {
      name: "Village Cricket League",
      type: "LOCAL TOURNAMENT",
      description: "Manage your village cricket tournaments and local teams.",
      icon: "🏏"
    },
    {
      name: "School Cricket League",
      type: "SCHOOL TOURNAMENT",
      description: "Organize school cricket competitions and matches.",
      icon: "🎓"
    },
    {
      name: "College Cricket League",
      type: "COLLEGE TOURNAMENT",
      description: "Bring college cricket teams together.",
      icon: "🏆"
    },
    {
      name: "Corporate Cricket League",
      type: "CORPORATE TOURNAMENT",
      description: "Create cricket tournaments for companies and employees.",
      icon: "💼"
    }
  ]

  return (
    <section id="tournaments" className="bg-white py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">

        <p className="text-green-600 font-bold">
          EXPLORE LEAGUES
        </p>

        <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
          Tournaments For Everyone
        </h2>

        <p className="text-slate-500 mt-3 max-w-xl">
          Create and manage cricket tournaments for your community.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

          {tournaments.map((tournament, index) => (
            <div
              key={index}
              className="border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >

              <div className="text-5xl mb-5">
                {tournament.icon}
              </div>

              <p className="text-green-600 text-xs font-bold">
                {tournament.type}
              </p>

              <h3 className="text-xl font-bold text-slate-900 mt-3">
                {tournament.name}
              </h3>

              <p className="text-slate-500 text-sm mt-3 leading-relaxed">
                {tournament.description}
              </p>

              <button className="mt-6 text-green-600 font-bold hover:text-green-800">
                Explore League →
              </button>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Tournaments
