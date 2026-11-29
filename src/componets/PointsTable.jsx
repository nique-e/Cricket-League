
function PointsTable() {
  const teams = [
    { position: 1, name: "Royal Strikers", played: 5, won: 4, lost: 1, points: 8, nrr: "+1.250" },
    { position: 2, name: "Super Kings", played: 5, won: 4, lost: 1, points: 8, nrr: "+0.850" },
    { position: 3, name: "Warriors XI", played: 5, won: 3, lost: 2, points: 6, nrr: "+0.420" },
    { position: 4, name: "Thunder Boys", played: 5, won: 2, lost: 3, points: 4, nrr: "-0.320" },
    { position: 5, name: "Eagle Club", played: 5, won: 1, lost: 4, points: 2, nrr: "-0.850" },
  ]

  return (
    <section id="points" className="bg-slate-100 py-16 px-4 md:px-12 lg:px-20">

      <div className="max-w-6xl mx-auto">

        <p className="text-green-600 font-bold">
          TOURNAMENT STANDINGS
        </p>

        <div className="flex flex-wrap justify-between items-center gap-4 mt-2">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Points Table
          </h2>

          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-semibold">
            Village Premier League
          </span>
        </div>

        <div className="bg-white rounded-xl shadow-md mt-8 overflow-x-auto">

          <table className="w-full min-w-[650px] text-left">

            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-4">#</th>
                <th className="p-4">Team</th>
                <th className="p-4">P</th>
                <th className="p-4">W</th>
                <th className="p-4">L</th>
                <th className="p-4">NRR</th>
                <th className="p-4">PTS</th>
              </tr>
            </thead>

            <tbody>
              {teams.map((team) => (
                <tr key={team.position} className="border-b border-slate-200 hover:bg-green-50">

                  <td className="p-4 font-bold text-green-600">
                    {team.position}
                  </td>

                  <td className="p-4 font-semibold text-slate-800">
                    {team.name}
                  </td>

                  <td className="p-4">{team.played}</td>
                  <td className="p-4 text-green-600 font-semibold">{team.won}</td>
                  <td className="p-4 text-red-500">{team.lost}</td>
                  <td className="p-4">{team.nrr}</td>

                  <td className="p-4 font-bold text-slate-900">
                    {team.points}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>

        <p className="text-sm text-slate-500 mt-4">
          P = Played | W = Won | L = Lost | NRR = Net Run Rate | PTS = Points
        </p>

      </div>
    </section>
  )
}

export default PointsTable
