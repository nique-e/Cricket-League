
function Teams() {
  const teams = [
    { name: "Royal Strikers", captain: "Rahul Sharma", players: 15, color: "bg-blue-100 text-blue-700", short: "RS" },
    { name: "Super Kings", captain: "Amit Patil", players: 15, color: "bg-yellow-100 text-yellow-700", short: "SK" },
    { name: "Warriors XI", captain: "Rohit Jadhav", players: 14, color: "bg-red-100 text-red-700", short: "WX" },
    { name: "Thunder Boys", captain: "Vijay Pawar", players: 15, color: "bg-purple-100 text-purple-700", short: "TB" },
  ]

  return (
    <section id="teams" className="bg-white py-16 px-5 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <p className="text-green-600 font-bold">OUR PARTICIPATING TEAMS</p>
        <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
          Tournament Teams
        </h2>
        <p className="text-slate-500 mt-2">
          Meet the teams competing in the tournament.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {teams.map((team) => (
            <div key={team.name} className="border border-slate-200 rounded-2xl p-6 text-center hover:shadow-lg transition">
              <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center text-xl font-extrabold ${team.color}`}>
                {team.short}
              </div>

              <h3 className="font-bold text-lg text-slate-900 mt-4">
                {team.name}
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                Captain: {team.captain}
              </p>

              <p className="text-sm text-slate-600 mt-2">
                {team.players} Players
              </p>

              <button className="w-full mt-5 bg-slate-900 hover:bg-green-600 text-white py-2 rounded-lg font-semibold transition">
                View Team
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Teams
