
function LiveMatches() {
  const matches = [
    {
      team1: "Royal Strikers",
      team2: "Super Kings",
      score1: "156/4",
      score2: "112/6",
      overs1: "18.2 Overs",
      overs2: "15.0 Overs",
      status: "LIVE",
      message: "Super Kings need 45 runs in 30 balls"
    },
    {
      team1: "Warriors XI",
      team2: "Thunder Boys",
      score1: "189/7",
      score2: "190/5",
      overs1: "20 Overs",
      overs2: "19.3 Overs",
      status: "COMPLETED",
      message: "Thunder Boys won by 5 wickets"
    }
  ]

  return (
     <section id="matches" className="bg-slate-100 py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-green-600 font-bold">CRICKET UPDATES</p>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              Live Matches
            </h2>
          </div>

          <button className="text-green-600 font-semibold">
            View All →
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {matches.map((match, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md p-6 border border-slate-200">

              <div className="flex justify-between items-center mb-6">
                <span className="text-slate-500 text-sm">
                  LOCAL CRICKET LEAGUE
                </span>

                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  match.status === "LIVE"
                    ? "bg-red-100 text-red-600"
                    : "bg-green-100 text-green-700"
                }`}>
                  {match.status}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg text-slate-900">
                    {match.team1}
                  </h3>
                  <p className="text-2xl font-extrabold mt-2 text-slate-900">
                    {match.score1}
                  </p>
                  <p className="text-slate-500 text-sm">
                    {match.overs1}
                  </p>
                </div>

                <span className="font-bold text-slate-400">VS</span>

                <div className="text-right">
                  <h3 className="font-bold text-lg text-slate-900">
                    {match.team2}
                  </h3>
                  <p className="text-2xl font-extrabold mt-2 text-slate-900">
                    {match.score2}
                  </p>
                  <p className="text-slate-500 text-sm">
                    {match.overs2}
                  </p>
                </div>
              </div>

              <div className="bg-slate-100 rounded-lg p-3 mt-6 text-sm text-slate-700">
                {match.message}
              </div>

              <button className="w-full mt-5 bg-slate-900 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition">
                View Scorecard
              </button>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default LiveMatches
