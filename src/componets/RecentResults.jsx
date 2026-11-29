
function RecentResults() {
  const results = [
    {
      team1: "Royal Strikers",
      team2: "Super Kings",
      score1: "165/6",
      score2: "148/9",
      overs1: "20 Overs",
      overs2: "20 Overs",
      result: "Royal Strikers won by 17 runs",
    },
    {
      team1: "Warriors XI",
      team2: "Thunder Boys",
      score1: "142/5",
      score2: "143/4",
      overs1: "20 Overs",
      overs2: "18.4 Overs",
      result: "Thunder Boys won by 6 wickets",
    },
  ]

  return (
    <section className="bg-slate-100 py-16 px-5 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <p className="text-green-600 font-bold">MATCH HISTORY</p>
        <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
          Recent Match Results
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {results.map((match, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex justify-between items-center mb-5">
                <span className="text-sm font-semibold text-slate-500">
                  Match {index + 1}
                </span>
                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
                  COMPLETED
                </span>
              </div>

              <div className="flex justify-between items-center gap-3">
                <div>
                  <h3 className="font-bold text-slate-800">{match.team1}</h3>
                  <p className="text-2xl font-extrabold mt-2">{match.score1}</p>
                  <p className="text-sm text-slate-500">{match.overs1}</p>
                </div>

                <span className="text-slate-400 font-bold">VS</span>

                <div className="text-right">
                  <h3 className="font-bold text-slate-800">{match.team2}</h3>
                  <p className="text-2xl font-extrabold mt-2">{match.score2}</p>
                  <p className="text-sm text-slate-500">{match.overs2}</p>
                </div>
              </div>

              <div className="bg-green-50 text-green-700 font-semibold text-sm rounded-lg p-3 mt-6">
                {match.result}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RecentResults
