
function PlayerRankings() {
  const orangeCap = [
    { name: "Rahul Sharma", team: "Royal Strikers", runs: 245, matches: 5 },
    { name: "Amit Patil", team: "Super Kings", runs: 210, matches: 5 },
    { name: "Rohit Jadhav", team: "Warriors XI", runs: 185, matches: 4 },
  ]

  const purpleCap = [
    { name: "Akash More", team: "Royal Strikers", wickets: 12, matches: 5 },
    { name: "Vijay Pawar", team: "Thunder Boys", wickets: 9, matches: 5 },
    { name: "Sagar Shinde", team: "Super Kings", wickets: 8, matches: 4 },
  ]

  return (
    <section className="bg-white py-16 px-5 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <p className="text-green-600 font-bold">PLAYER PERFORMANCE</p>
        <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
          Player Rankings
        </h2>

        <div className="grid md:grid-cols-2 gap-7 mt-8">
          <div className="bg-orange-50 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-orange-600 mb-5">
              🏆 Orange Cap
            </h3>
            {orangeCap.map((player, index) => (
              <div key={player.name} className="flex justify-between items-center border-b border-orange-200 py-4 gap-3">
                <div>
                  <p className="font-bold text-slate-800">
                    {index + 1}. {player.name}
                  </p>
                  <p className="text-sm text-slate-500">{player.team}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-orange-600">{player.runs}</p>
                  <p className="text-xs text-slate-500">Runs</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-purple-50 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-purple-600 mb-5">
              🏆 Purple Cap
            </h3>
            {purpleCap.map((player, index) => (
              <div key={player.name} className="flex justify-between items-center border-b border-purple-200 py-4 gap-3">
                <div>
                  <p className="font-bold text-slate-800">
                    {index + 1}. {player.name}
                  </p>
                  <p className="text-sm text-slate-500">{player.team}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-purple-600">{player.wickets}</p>
                  <p className="text-xs text-slate-500">Wickets</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PlayerRankings
