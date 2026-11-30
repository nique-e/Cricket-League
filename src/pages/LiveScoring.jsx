
import { useState } from 'react'
import { Link } from 'react-router-dom'

function LiveScoring() {
  const [runs, setRuns] = useState(0)
  const [wickets, setWickets] = useState(0)
  const [balls, setBalls] = useState(0)
  const [history, setHistory] = useState([])
  const [message, setMessage] = useState('')

  const overs = `${Math.floor(balls / 6)}.${balls % 6}`

  const addBall = (run, type = 'normal') => {
    if (balls >= 120 || wickets >= 10) {
      setMessage('Innings completed!')
      return
    }

    const nextRuns = runs + run
    const nextBalls = type === 'wide' || type === 'noBall' ? balls : balls + 1
    const nextWickets = wickets + (type === 'wicket' ? 1 : 0)

    setHistory([
      ...history,
      { runs, wickets, balls, label: type === 'wicket' ? 'W' : type === 'wide' ? 'WD' : type === 'noBall' ? 'NB' : run }
    ])

    setRuns(nextRuns)
    setBalls(nextBalls)
    setWickets(nextWickets)
    setMessage(
      nextWickets >= 10 || nextBalls >= 120
        ? 'Innings completed!'
        : 'Score updated successfully!'
    )
  }

  const undoLastBall = () => {
    if (history.length === 0) return

    const previous = history[history.length - 1]
    setRuns(previous.runs)
    setWickets(previous.wickets)
    setBalls(previous.balls)
    setHistory(history.slice(0, -1))
    setMessage('Last ball undone.')
  }

  const resetInnings = () => {
    if (!window.confirm('Are you sure you want to reset this innings?')) return

    setRuns(0)
    setWickets(0)
    setBalls(0)
    setHistory([])
    setMessage('Innings reset.')
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-slate-950 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          <span className="text-green-400">LEAGUE</span> CRICKET
        </h1>
        <Link to="/organizer-dashboard" className="text-sm hover:text-green-400">
          Back to Dashboard
        </Link>
      </nav>

      <main className="max-w-4xl mx-auto px-5 py-10">
        <div className="mb-8">
          <p className="text-green-600 font-semibold">LIVE SCORING PANEL</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">Live Cricket Scoring</h2>
          <p className="text-slate-500 mt-2">Update every ball of your cricket match.</p>
        </div>

        <div className="bg-slate-950 text-white rounded-2xl p-8 text-center shadow-lg">
          <p className="text-green-400 font-semibold">ROYAL STRIKERS vs SUPER KINGS</p>
          <div className="text-5xl font-extrabold mt-5">
            {runs}/{wickets}
          </div>
          <p className="text-slate-300 mt-3">Overs: {overs} / 20</p>
          <p className="text-slate-400 text-sm mt-2">Demo scoring panel</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white rounded-xl p-5 text-center shadow-sm">
            <p className="text-slate-500 text-sm">Runs</p>
            <h3 className="text-3xl font-bold mt-2">{runs}</h3>
          </div>
          <div className="bg-white rounded-xl p-5 text-center shadow-sm">
            <p className="text-slate-500 text-sm">Wickets</p>
            <h3 className="text-3xl font-bold mt-2">{wickets}</h3>
          </div>
          <div className="bg-white rounded-xl p-5 text-center shadow-sm">
            <p className="text-slate-500 text-sm">Overs</p>
            <h3 className="text-3xl font-bold mt-2">{overs}</h3>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm">
          <h3 className="text-xl font-bold mb-5">Add Runs</h3>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {[0, 1, 2, 3, 4, 6].map((run) => (
              <button
                key={run}
                disabled={balls >= 120 || wickets >= 10}
                onClick={() => addBall(run)}
                className="bg-green-500 hover:bg-green-600 disabled:opacity-40 text-white text-xl font-bold py-5 rounded-xl"
              >
                {run}
              </button>
            ))}
          </div>

          <h3 className="text-xl font-bold mt-8 mb-5">Extras & Wicket</h3>

          <div className="grid grid-cols-3 gap-3">
            <button
              disabled={balls >= 120 || wickets >= 10}
              onClick={() => addBall(1, 'wide')}
              className="bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl"
            >
              Wide +1
            </button>

            <button
              disabled={balls >= 120 || wickets >= 10}
              onClick={() => addBall(1, 'noBall')}
              className="bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl"
            >
              No Ball +1
            </button>

            <button
              disabled={balls >= 120 || wickets >= 10}
              onClick={() => addBall(0, 'wicket')}
              className="bg-red-500 hover:bg-red-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl"
            >
              Wicket
            </button>
          </div>

          {message && (
            <p className="text-center text-green-600 font-semibold mt-5">
              {message}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <button
              onClick={undoLastBall}
              disabled={history.length === 0}
              className="flex-1 bg-slate-700 hover:bg-slate-800 disabled:opacity-40 text-white py-3 rounded-lg font-semibold"
            >
              Undo Last Ball
            </button>

            <button
              onClick={resetInnings}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold"
            >
              Reset Innings
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default LiveScoring
