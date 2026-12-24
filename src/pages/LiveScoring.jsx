
import { useState } from 'react'
import { Link } from 'react-router-dom'

function LiveScoring() {
  const [runs, setRuns] = useState(0)
  const [team1, setTeam1] = useState('Royal Strikers')
  const [team2, setTeam2] = useState('Super Kings')
  const [totalOvers, setTotalOvers] = useState(20)

  const [tossWinner, setTossWinner] = useState('Royal Strikers')
  const [tossDecision, setTossDecision] = useState('bat')
  const [battingFirst, setBattingFirst] = useState('Royal Strikers')

  const [matchStarted, setMatchStarted] = useState(false)
  
  const [innings, setInnings] = useState(1)
  const [matchCompleted, setMatchCompleted] = useState(false)
  const [matchResult, setMatchResult] = useState('')
  const [firstInningsScore, setFirstInningsScore] = useState(null)

  const [firstInningsWickets, setFirstInningsWickets] = useState(0)
  const [firstInningsBalls, setFirstInningsBalls] = useState(0)
  const target = firstInningsScore !== null

  ? firstInningsScore + 1
  : null

  const currentBattingTeam =
  innings === 1
    ? battingFirst
    : battingFirst === team1
      ? team2
      : team1

  const [wickets, setWickets] = useState(0)
  const [balls, setBalls] = useState(0)
  const [history, setHistory] = useState([])
  const [fallOfWickets, setFallOfWickets] = useState([])

  const [extras, setExtras] = useState({
        wides: 0,
        noBalls: 0,
        byes: 0,
        legByes: 0,
      })

  const [partnership, setPartnership] = useState({
      runs: 0,
      balls: 0,
    })
  const [message, setMessage] = useState('')

  const [batsmen, setBatsmen] = useState([
    { name: 'Batsman 1', runs: 0, balls: 0, fours: 0, sixes: 0 },
    { name: 'Batsman 2', runs: 0, balls: 0, fours: 0, sixes: 0 },
  ])

    const [allPlayers, setAllPlayers] = useState([
      { name: 'Batsman 1', team: 'Royal Strikers' },
      { name: 'Batsman 2', team: 'Royal Strikers' },
    ])
    const [playerPerformances, setPlayerPerformances] = useState([])

  const [striker, setStriker] = useState(0)
  const [newBatsman, setNewBatsman] = useState('')
  const [showNewBatsman, setShowNewBatsman] = useState(false)

  const [bowler, setBowler] = useState({
    name: 'Bowler 1',
    runs: 0,
    wickets: 0,
    balls: 0,
    maidens: 0,
    currentOverRuns: 0,
  })

  const [previousBowlers, setPreviousBowlers] = useState([])
  const [nextBowlerName, setNextBowlerName] = useState('')
  const [overCompleted, setOverCompleted] = useState(false)
  const [inningsCompleted, setInningsCompleted] = useState(false)

  const overs = `${Math.floor(balls / 6)}.${balls % 6}`

   // Current Run Rate
      const currentRunRate =
        balls === 0 ? '0.00' : ((runs / balls) * 6).toFixed(2)

      // Required Run Rate
      const runsRequired =
        innings === 2 && target !== null
          ? Math.max(target - runs, 0)
          : 0

      const remainingBalls = Math.max(totalOvers * 6 - balls, 0)

      const requiredRunRate =
        innings === 2 && remainingBalls > 0
          ? ((runsRequired / remainingBalls) * 6).toFixed(2)
          : '0.00'

        // Toss decision
        const handleTossDecision = (decision) => {
          setTossDecision(decision)

          if (decision === 'bat') {
            setBattingFirst(tossWinner)
          } else {
            setBattingFirst(tossWinner === team1 ? team2 : team1)
          }
        }

  // Add runs, extras and wickets
    const addBall = (run, type = 'normal') => {
    if (!matchStarted) {
      setMessage('Please start the match first!')
      return
    }

    if (inningsCompleted) {
      setMessage('INNINGS COMPLETED!')
      return
    }

    if (overCompleted) {
      setMessage('Select the next bowler before continuing!')
      return
    }

    if (showNewBatsman) {
      setMessage('Please add the new batsman first!')
      return
    }

    const isWide = type === 'wide'
    const isNoBall = type === 'noBall'
    const isBye = type === 'bye'
    const isLegBye = type === 'legBye'
    const isWicket = type === 'wicket'

    const legalBall = !isWide && !isNoBall

    const nextRuns = runs + run
    const nextBalls = balls + (legalBall ? 1 : 0)
    const nextWickets = wickets + (isWicket ? 1 : 0)
    const isTargetReached =
    innings === 2 &&
    target !== null &&
    nextRuns >= target

  const isInningsComplete =
  nextBalls >= totalOvers * 6 ||
  nextWickets >= 10 ||
  isTargetReached


    // Save previous state for Undo
    setHistory((previousHistory) => [
      ...previousHistory,
      {
        runs,
        wickets,
        balls,
        batsmen: [...batsmen],
        playerPerformances: [...playerPerformances],
        fallOfWickets: [...fallOfWickets],
        partnership: { ...partnership },
        extras: { ...extras },
        striker,
        bowler: { ...bowler },
        overCompleted,
        inningsCompleted,
        showNewBatsman,
        newBatsman,
        label: isWicket
          ? 'W'
          : isWide
            ? 'WD'
            : isNoBall
              ? 'NB'
              : isBye
                ? `B${run}`
                : isLegBye
                  ? `LB${run}`
                  : run,
      },
    ])

    // Update batsman score and batting performance
    if (!isWide) {
      const currentBatsman = batsmen[striker]

      const batsmanRuns =
        isWicket || isBye || isLegBye || isNoBall ? 0 : run

      const batsmanFour =
        run === 4 && !isWicket && !isBye && !isLegBye && !isNoBall ? 1 : 0

      const batsmanSix =
        run === 6 && !isWicket && !isBye && !isLegBye && !isNoBall ? 1 : 0

      setBatsmen((previousBatsmen) =>
        previousBatsmen.map((player, index) => {
          if (index !== striker) return player

          return {
            ...player,
            runs: player.runs + batsmanRuns,
            balls: player.balls + 1,
            fours: player.fours + batsmanFour,
            sixes: player.sixes + batsmanSix,
          }
        })
      )

      setPlayerPerformances((previous) => {
        const existingIndex = previous.findIndex(
          (player) =>
            player.name === currentBatsman.name &&
            player.team === currentBattingTeam &&
            player.innings === innings
        )

        const existingPerformance =
          existingIndex !== -1
            ? previous[existingIndex]
            : {
                name: currentBatsman.name,
                team: currentBattingTeam,
                innings,
                runs: 0,
                balls: 0,
                fours: 0,
                sixes: 0,
                wickets: 0,
                bowlingRuns: 0,
                bowlingBalls: 0,
              }

        const updatedPerformance = {
          ...existingPerformance,
          runs: existingPerformance.runs + batsmanRuns,
          balls: existingPerformance.balls + 1,
          fours: existingPerformance.fours + batsmanFour,
          sixes: existingPerformance.sixes + batsmanSix,
        }

        if (existingIndex !== -1) {
          return previous.map((player, index) =>
            index === existingIndex ? updatedPerformance : player
          )
        }

        return [...previous, updatedPerformance]
      })

      if (!isWicket && !isNoBall && run % 2 === 1) {
        setStriker((previousStriker) => 1 - previousStriker)
      }
    }

    // Update Extras
      if (isWide || isNoBall || isBye || isLegBye) {
        setExtras((previous) => ({
          wides: previous.wides + (isWide ? run : 0),
          noBalls: previous.noBalls + (isNoBall ? run : 0),
          byes: previous.byes + (isBye ? run : 0),
          legByes: previous.legByes + (isLegBye ? run : 0),
        }))
      }

    // Update team score
    setRuns(nextRuns)
    setBalls(nextBalls)
    setWickets(nextWickets)

        // Update Partnership Score
    setPartnership((previous) => ({
      runs: previous.runs + run,
      balls: previous.balls + (legalBall ? 1 : 0),
    }))

    // Save Fall of Wickets
      if (isWicket) {
        setFallOfWickets((previous) => [
          ...previous,
          {
            wicket: nextWickets,
            batsman: batsmen[striker].name,
            score: nextRuns,
            overs: `${Math.floor(nextBalls / 6)}.${nextBalls % 6}`,
          },
        ])
      }

    // Update bowler statistics
    setBowler((previousBowler) => {
      const extraRuns = isWide || isNoBall ? 1 : 0

      const bowlerRuns =
        isBye || isLegBye
          ? 0
          : (isWide || isNoBall ? 0 : run) + extraRuns

      const nextOverRuns =
        previousBowler.currentOverRuns + bowlerRuns

      const nextBowlerBalls =
        previousBowler.balls + (legalBall ? 1 : 0)

      const overFinished =
        legalBall && nextBowlerBalls % 6 === 0

      return {
        ...previousBowler,
        runs: previousBowler.runs + bowlerRuns,
        wickets: previousBowler.wickets + (isWicket ? 1 : 0),
        balls: nextBowlerBalls,
        currentOverRuns: overFinished ? 0 : nextOverRuns,
        maidens:
          previousBowler.maidens +
          (overFinished && nextOverRuns === 0 ? 1 : 0),
      }
    })

    // Save bowling performance for Player of the Match calculation
    const bowlingTeam = currentBattingTeam === team1 ? team2 : team1
    const bowlerRunsConceded =
      isBye || isLegBye
        ? 0
        : (isWide || isNoBall ? 0 : run) + (isWide || isNoBall ? 1 : 0)

    setPlayerPerformances((previous) => {
      const existingIndex = previous.findIndex(
        (player) =>
          player.name === bowler.name &&
          player.team === bowlingTeam &&
          player.innings === innings
      )

      const existingPerformance =
        existingIndex !== -1
          ? previous[existingIndex]
          : {
              name: bowler.name,
              team: bowlingTeam,
              innings,
              runs: 0,
              balls: 0,
              fours: 0,
              sixes: 0,
              wickets: 0,
              bowlingRuns: 0,
              bowlingBalls: 0,
            }

      const updatedPerformance = {
        ...existingPerformance,
        wickets: existingPerformance.wickets + (isWicket ? 1 : 0),
        bowlingRuns:
          existingPerformance.bowlingRuns + bowlerRunsConceded,
        bowlingBalls:
          existingPerformance.bowlingBalls + (legalBall ? 1 : 0),
      }

      if (existingIndex !== -1) {
        return previous.map((player, index) =>
          index === existingIndex ? updatedPerformance : player
        )
      }

      return [...previous, updatedPerformance]
    })

    // Ask for new batsman after a wicket
    if (isWicket && !isInningsComplete) {
      setShowNewBatsman(true)
      setNewBatsman('')
    }

    // Start new partnership after wicket
    if (isWicket) {
      setPartnership({
        runs: 0,
        balls: 0,
      })
    }

    // Rotate strike after completed over
    if (legalBall && nextBalls % 6 === 0) {
      setStriker((previousStriker) => 1 - previousStriker)
    }

    // Check innings and over completion
    if (isInningsComplete) {
      setInningsCompleted(true)
      setOverCompleted(false)
      setShowNewBatsman(false)

     if (innings === 1) {
          setFirstInningsScore(nextRuns)
          setFirstInningsWickets(nextWickets)
          setFirstInningsBalls(nextBalls)

          setMessage('FIRST INNINGS COMPLETED!')
        }else {
        setMatchCompleted(true)

        if (isTargetReached) {
          const wicketsRemaining = 10 - nextWickets

          setMatchResult(
            `${battingFirst === team1 ? team2 : team1} won by ${wicketsRemaining} wickets!`
          )
        } else if (nextRuns < firstInningsScore) {
          setMatchResult(
            `${battingFirst} won by ${firstInningsScore - nextRuns} runs!`
          )
        } else if (nextRuns === firstInningsScore) {
          setMatchResult('Match Tied!')
        }

        setMessage('MATCH COMPLETED!')
      }
    } else if (legalBall && nextBalls % 6 === 0) {
      setOverCompleted(true)
      setMessage('Over completed! Select next bowler.')
    } else {
      setMessage('Score updated successfully!')
    }
  }

  // Change bowler
  const changeBowler = () => {
    if (inningsCompleted) {
      setMessage('Innings is completed. Bowler cannot be changed.')
      return
    }

    if (!overCompleted) {
      setMessage('You can change the bowler only after an over is completed.')
      return
    }

    if (!nextBowlerName.trim()) {
      alert('Please enter new bowler name')
      return
    }

    setPreviousBowlers((previous) => [
      ...previous,
      { ...bowler },
    ])

    setAllPlayers((previousPlayers) => [
      ...previousPlayers,
      {
        name: nextBowlerName.trim(),
        team: currentBattingTeam === team1 ? team2 : team1,
      },
    ])

    setBowler({
      name: nextBowlerName.trim(),
      runs: 0,
      wickets: 0,
      balls: 0,
      maidens: 0,
      currentOverRuns: 0,
    })

    setNextBowlerName('')
    setOverCompleted(false)
    setMessage('Bowler changed successfully!')
  }

  // Undo last ball
  const undoLastBall = () => {
    if (history.length === 0) return

    const previous = history[history.length - 1]

    setRuns(previous.runs)
    setWickets(previous.wickets)
    setBalls(previous.balls)
    setBatsmen(previous.batsmen)
    setPlayerPerformances(previous.playerPerformances ?? [])
    setFallOfWickets(previous.fallOfWickets ?? [])

    setPartnership(previous.partnership ?? {
        runs: 0,
        balls: 0,
      })

      setExtras(previous.extras ?? {
        wides: 0,
        noBalls: 0,
        byes: 0,
        legByes: 0,
      })

    setStriker(previous.striker)
    setBowler(previous.bowler)
    setOverCompleted(previous.overCompleted ?? false)
    setInningsCompleted(previous.inningsCompleted ?? false)
    setShowNewBatsman(previous.showNewBatsman ?? false)
    setNewBatsman(previous.newBatsman ?? '')

    setHistory(history.slice(0, -1))
    setMessage('Last ball undone.')
  }

  // Reset innings
  const resetInnings = () => {
        if (!window.confirm('Are you sure you want to reset the entire match?')) {
      return
    }

    setRuns(0)
    setMatchStarted(false)
    setInnings(1)
    setMatchCompleted(false)
    setMatchResult('')
    setFirstInningsScore(null)
    setFirstInningsWickets(0)
    setFirstInningsBalls(0)

    setBattingFirst(
      tossDecision === 'bat'
        ? tossWinner
        : tossWinner === team1
          ? team2
          : team1
    )


    setWickets(0)
    setBalls(0)
    setOverCompleted(false)
    setInningsCompleted(false)
    setShowNewBatsman(false)
    setNewBatsman('')
    setPreviousBowlers([])
    setNextBowlerName('')
    setHistory([])
    setFallOfWickets([])

    setPartnership({
        runs: 0,
        balls: 0,
      })

      setExtras({
        wides: 0,
        noBalls: 0,
        byes: 0,
        legByes: 0,
      })

      setPlayerPerformances([])

    setBatsmen([
      { name: 'Batsman 1', runs: 0, balls: 0, fours: 0, sixes: 0 },
      { name: 'Batsman 2', runs: 0, balls: 0, fours: 0, sixes: 0 },
    ])
   
    setAllPlayers((previousPlayers) => [
  ...previousPlayers,
  {
    name: 'Batsman 1',
    team: battingFirst === team1 ? team2 : team1,
  },
  {
    name: 'Batsman 2',
    team: battingFirst === team1 ? team2 : team1,
  },
  {
    name: 'Bowler 1',
    team: battingFirst,
  },
])


    setStriker(0)

    setBowler({
      name: 'Bowler 1',
      runs: 0,
      wickets: 0,
      balls: 0,
      maidens: 0,
      currentOverRuns: 0,
    })

    setMessage('Innings reset.')
  }

          const startSecondInnings = () => {
        setInnings(2)

        setRuns(0)
        setWickets(0)
        setBalls(0)

        setHistory([])
        setFallOfWickets([])
        setPreviousBowlers([])
        setNextBowlerName('')

        setExtras({
          wides: 0,
          noBalls: 0,
          byes: 0,
          legByes: 0,
        })

        setPartnership({
          runs: 0,
          balls: 0,
        })

        setBatsmen([
          { name: 'Batsman 1', runs: 0, balls: 0, fours: 0, sixes: 0 },
          { name: 'Batsman 2', runs: 0, balls: 0, fours: 0, sixes: 0 },
        ])

        setStriker(0)

        setBowler({
          name: 'Bowler 1',
          runs: 0,
          wickets: 0,
          balls: 0,
          maidens: 0,
          currentOverRuns: 0,
        })

        setOverCompleted(false)
        setInningsCompleted(false)
        setShowNewBatsman(false)
        setNewBatsman('')

        setMessage('SECOND INNINGS STARTED!')
      }

  // Calculate Player of the Match from both innings' batting and bowling records.
  const playerOfTheMatchCandidates = Object.values(
    playerPerformances.reduce((players, performance) => {
      const key = `${performance.name}__${performance.team}`

      if (!players[key]) {
        players[key] = {
          name: performance.name,
          team: performance.team,
          runs: 0,
          balls: 0,
          fours: 0,
          sixes: 0,
          wickets: 0,
          bowlingRuns: 0,
          bowlingBalls: 0,
        }
      }

      players[key].runs += performance.runs
      players[key].balls += performance.balls
      players[key].fours += performance.fours
      players[key].sixes += performance.sixes
      players[key].wickets += performance.wickets
      players[key].bowlingRuns += performance.bowlingRuns
      players[key].bowlingBalls += performance.bowlingBalls

      return players
    }, {})
  )

  const playerOfTheMatchWinner = playerOfTheMatchCandidates
    .map((player) => {
      // Batting strike rate = runs per 100 balls faced.
      const strikeRate =
        player.balls > 0
          ? (player.runs / player.balls) * 100
          : 0

      // Bowling economy = runs conceded per 6 legal balls.
      const economy =
        player.bowlingBalls > 0
          ? player.bowlingRuns / (player.bowlingBalls / 6)
          : 0

      // Give bonuses only when there is a meaningful sample size.
      const strikeRateBonus =
        player.balls >= 10
          ? Math.max(0, (strikeRate - 100) * 0.1)
          : 0

      const economyBonus =
        player.bowlingBalls >= 12
          ? Math.max(0, (8 - economy) * 2)
          : 0

      const points =
        player.runs +
        player.wickets * 25 +
        strikeRateBonus +
        economyBonus -
        player.bowlingRuns * 0.5

      return {
        ...player,
        strikeRate,
        economy,
        strikeRateBonus,
        economyBonus,
        points,
      }
    })
    .sort((a, b) => b.points - a.points)[0]

  const scoringDisabled =
    !matchStarted ||
    inningsCompleted ||
    showNewBatsman ||
    balls >= totalOvers * 6 ||
    wickets >= 10 ||
    overCompleted

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-slate-950 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          <span className="text-green-400">LEAGUE</span> CRICKET
        </h1>

        <Link
          to="/organizer-dashboard"
          className="text-sm hover:text-green-400"
        >
          Back to Dashboard
        </Link>
      </nav>

      <main className="max-w-4xl mx-auto px-5 py-10">

        {/* Heading */}
        <div className="mb-8">
          <p className="text-green-600 font-semibold">
            LIVE SCORING PANEL
          </p>

          <h2 className="text-3xl font-bold text-slate-900 mt-2">
            Live Cricket Scoring
          </h2>

          <p className="text-slate-500 mt-2">
            Update every ball of your cricket match.
          </p>
        </div>

        {/* Match Settings */}
        <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
          <h3 className="text-xl font-bold mb-5">
            Match Settings
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className="block font-semibold mb-2">
                Team 1
              </label>

              <input
                value={team1}
                disabled={matchStarted}
                onChange={(e) => {
                  setTeam1(e.target.value)
                  if (tossWinner === 'Royal Strikers') {
                    setTossWinner(e.target.value)
                  }
                  if (battingFirst === 'Royal Strikers') {
                    setBattingFirst(e.target.value)
                  }
                }}
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Team 2
              </label>

              <input
                value={team2}
                disabled={matchStarted}
                onChange={(e) => setTeam2(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Total Overs
              </label>

              <select
                value={totalOvers}
                disabled={matchStarted}
                onChange={(e) => setTotalOvers(Number(e.target.value))}
                className="w-full border rounded-lg px-4 py-3"
              >
                {[5, 10, 15, 20, 50].map((over) => (
                  <option key={over} value={over}>
                    {over} Overs
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Toss Winner
              </label>

              <select
                value={tossWinner}
                disabled={matchStarted}
                onChange={(e) => {
                  const winner = e.target.value
                  setTossWinner(winner)

                  setBattingFirst(
                    tossDecision === 'bat'
                      ? winner
                      : winner === team1
                        ? team2
                        : team1
                  )
                }}
                className="w-full border rounded-lg px-4 py-3"
              >
                <option value={team1}>{team1}</option>
                <option value={team2}>{team2}</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Toss Decision
              </label>

              <select
                value={tossDecision}
                disabled={matchStarted}
                onChange={(e) => handleTossDecision(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
              >
                <option value="bat">Bat First</option>
                <option value="bowl">Bowl First</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Batting First
              </label>

              <select
                value={battingFirst}
                disabled={matchStarted}
                onChange={(e) => setBattingFirst(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
              >
                <option value={team1}>{team1}</option>
                <option value={team2}>{team2}</option>
              </select>
            </div>

          </div>

          {/* Start Match */}
          <div className="text-center mt-6">
            {!matchStarted ? (
              <button
                onClick={() => {
                  if (!team1.trim() || !team2.trim() || team1 === team2) {
                    alert('Please enter two different team names.')
                    return
                  }

                 setAllPlayers([
                { name: 'Batsman 1', team: battingFirst },
                { name: 'Batsman 2', team: battingFirst },
                {
                  name: bowler.name,
                  team: battingFirst === team1 ? team2 : team1,
                },
              ])

                  setMatchStarted(true)
                  setMessage('Match started!')
                }}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-bold"
              >
                Start Match
              </button>
            ) : (
              <p className={`font-bold text-lg ${inningsCompleted ? 'text-red-600' : 'text-green-700'}`}>
                {inningsCompleted ? 'INNINGS COMPLETED' : 'MATCH STARTED'}
              </p>
            )}
          </div>
        </div>

        {/* Second Innings Button */}
        {inningsCompleted && innings === 1 && (
          <div className="bg-blue-50 border border-blue-300 rounded-xl p-6 mt-6 text-center">

            <h3 className="text-xl font-bold text-blue-800">
              First Innings Completed!
            </h3>

            <p className="text-blue-700 mt-2">
              First Innings Score: {firstInningsScore}
            </p>

            <p className="text-blue-700 mt-2">
              Target: {target}
            </p>

            <button
              onClick={startSecondInnings}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold mt-4"
            >
              Start Second Innings
            </button>

          </div>
        )}

       {/* Match Result */}
        {matchCompleted && (
          <div className="bg-green-50 border border-green-300 rounded-xl p-6 mt-6 text-center">

            <h3 className="text-xl font-bold text-green-800">
              Match Completed!
            </h3>

            <p className="text-green-700 font-semibold mt-2">
              {matchResult}
            </p>

            {/* Automatic Player of the Match */}
            <div className="mt-6">
              <h3 className="text-lg font-bold text-green-800">
                Player of the Match
              </h3>

              {playerOfTheMatchWinner ? (
                <>
                  <p className="mt-3 text-xl font-bold text-green-800">
                    {playerOfTheMatchWinner.name}
                  </p>
                  <p className="text-sm text-green-700">
                    {playerOfTheMatchWinner.team}
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
                    <div className="bg-white rounded-lg p-3">
                      <p className="text-xs text-slate-500">Runs</p>
                      <p className="text-lg font-bold text-slate-800">
                        {playerOfTheMatchWinner.runs}
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3">
                      <p className="text-xs text-slate-500">Wickets</p>
                      <p className="text-lg font-bold text-slate-800">
                        {playerOfTheMatchWinner.wickets}
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3">
                      <p className="text-xs text-slate-500">Strike Rate</p>
                      <p className="text-lg font-bold text-slate-800">
                        {playerOfTheMatchWinner.balls > 0
                          ? playerOfTheMatchWinner.strikeRate.toFixed(2)
                          : "Did Not Bat"}
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3">
                      <p className="text-xs text-slate-500">Economy</p>
                      <p className="text-lg font-bold text-slate-800">
                       {playerOfTheMatchWinner.bowlingBalls > 0
                        ? playerOfTheMatchWinner.economy.toFixed(2)
                        : "Not Bowled"}
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3">
                      <p className="text-xs text-slate-500">Fours</p>
                      <p className="text-lg font-bold text-slate-800">
                        {playerOfTheMatchWinner.fours}
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3">
                      <p className="text-xs text-slate-500">Sixes</p>
                      <p className="text-lg font-bold text-slate-800">
                        {playerOfTheMatchWinner.sixes}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-green-700 mt-4">
                    Performance Points: {playerOfTheMatchWinner.points.toFixed(2)}
                  </p>
                </>
              ) : (
                <p className="mt-3 text-sm text-slate-600">
                  No player performance data is available.
                </p>
              )}

              <p className="text-xs text-slate-500 mt-2">
                Points = runs + (wickets × 25) + strike rate bonus + economy bonus
                − (bowling runs × 0.5). Strike rate bonus applies after 10 balls;
                economy bonus applies after 12 legal balls. This is a custom
                project scoring rule, not an official cricket formula.
              </p>
            </div>
          </div>
        )}

        {/* Main Score */}
        <div className="bg-slate-950 text-white rounded-2xl p-8 text-center shadow-lg">
          <p className="text-green-400 font-semibold">
            {team1.toUpperCase()} vs {team2.toUpperCase()}
          </p>

          <p className="text-white mt-3">
           Batting: {currentBattingTeam}
          </p>

          {innings === 2 && firstInningsScore !== null && (
                <p className="text-yellow-400 font-semibold mt-3">
                  Target: {target}
                </p>
              )}

          <div className="text-5xl font-extrabold mt-5">
            {runs}/{wickets}
          </div>

          <p className="text-slate-300 mt-3">
            Overs: {overs} / {totalOvers}
          </p>

          <p className="text-slate-400 text-sm mt-2">
            Demo scoring panel
          </p>
        </div>

        {/* Match Result */}
        {matchCompleted && (
          <div className="bg-green-50 border border-green-300 rounded-xl p-6 mt-6 text-center">

            <h2 className="text-2xl font-bold text-green-800">
              MATCH RESULT
            </h2>

            <p className="text-xl font-semibold text-green-700 mt-3">
              {matchResult}
            </p>
             
            <p className="text-slate-600 mt-3">
                First Innings ({battingFirst}): {firstInningsScore}/{firstInningsWickets}
                ({Math.floor(firstInningsBalls / 6)}.{firstInningsBalls % 6} Overs)
              </p>

          <p className="text-slate-600 mt-3">
            Second Innings ({battingFirst === team1 ? team2 : team1}): {runs}/{wickets} ({overs} Overs)
          </p>
          
          </div>
        )}

        {/* Run Rate Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">

          <div className="bg-white rounded-xl p-5 text-center shadow-sm">
            <p className="text-slate-500 text-sm">Current Run Rate</p>
            <h3 className="text-2xl font-bold mt-2 text-green-600">
              {currentRunRate}
            </h3>
          </div>

          <div className="bg-white rounded-xl p-5 text-center shadow-sm">
            <p className="text-slate-500 text-sm">Required Run Rate</p>
            <h3 className="text-2xl font-bold mt-2 text-blue-600">
              {innings === 2 ? requiredRunRate : '-'}
            </h3>
          </div>

          <div className="bg-white rounded-xl p-5 text-center shadow-sm">
            <p className="text-slate-500 text-sm">Runs Required</p>
            <h3 className="text-2xl font-bold mt-2">
              {innings === 2 ? runsRequired : '-'}
            </h3>
          </div>

          <div className="bg-white rounded-xl p-5 text-center shadow-sm">
            <p className="text-slate-500 text-sm">Balls Remaining</p>
            <h3 className="text-2xl font-bold mt-2">
              {innings === 2 ? remainingBalls : '-'}
            </h3>
          </div>

        </div>
        

        {/* Statistics */}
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

        {/* Scoring Buttons */}
        <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm">

          <h3 className="text-xl font-bold mb-5">
            Add Runs
          </h3>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {[0, 1, 2, 3, 4, 6].map((run) => (
              <button
                key={run}
                disabled={scoringDisabled}
                onClick={() => addBall(run)}
                className="bg-green-500 hover:bg-green-600 disabled:opacity-40 text-white text-xl font-bold py-5 rounded-xl"
              >
                {run}
              </button>
            ))}
          </div>

          {/* Extras */}
          <h3 className="text-xl font-bold mt-8 mb-5">
            Extras & Wicket
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">

            <button
              disabled={scoringDisabled}
              onClick={() => addBall(1, 'wide')}
              className="bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl"
            >
              Wide +1
            </button>

            <button
              disabled={scoringDisabled}
              onClick={() => addBall(1, 'noBall')}
              className="bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl"
            >
              No Ball +1
            </button>

            <button
              disabled={scoringDisabled}
              onClick={() => addBall(1, 'bye')}
              className="bg-blue-500 hover:bg-blue-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl"
            >
              Bye +1
            </button>

            <button
              disabled={scoringDisabled}
              onClick={() => addBall(1, 'legBye')}
              className="bg-purple-500 hover:bg-purple-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl"
            >
              Leg Bye +1
            </button>

            <button
              disabled={scoringDisabled}
              onClick={() => addBall(0, 'wicket')}
              className="bg-red-500 hover:bg-red-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl"
            >
              Wicket
            </button>

          </div>

          {/* New Batsman Selection */}
          {showNewBatsman && (
            <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-5 mt-6">

              <h3 className="text-lg font-bold text-slate-800 mb-3">
                Wicket! Select New Batsman
              </h3>

              <input
                type="text"
                value={newBatsman}
                onChange={(e) => setNewBatsman(e.target.value)}
                placeholder="Enter new batsman name"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 mb-3"
              />

              <button
                onClick={() => {
                  if (!newBatsman.trim()) {
                    alert('Please enter batsman name')
                    return
                  }

                  const updatedBatsmen = [...batsmen]
                  const outIndex = striker

                  updatedBatsmen[outIndex] = {
                    name: newBatsman.trim(),
                    runs: 0,
                    balls: 0,
                    fours: 0,
                    sixes: 0,
                  }

                  setBatsmen(updatedBatsmen)

                  setAllPlayers((previousPlayers) => [
                      ...previousPlayers,
                      {
                        name: newBatsman.trim(),
                        team: currentBattingTeam,
                      },
                    ])
                    
                  setShowNewBatsman(false)
                  setMessage('New batsman added successfully!')
                }}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg font-semibold"
              >
                Add Batsman
              </button>
            </div>
          )}

        </div>

        {/* Batting Scorecard */}
        <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm border">

          <h3 className="text-xl font-bold mb-5">
            Batting Scorecard
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead>
                <tr className="border-b text-slate-500 text-sm">
                  <th className="py-3">Batsman</th>
                  <th>R</th>
                  <th>B</th>
                  <th>4s</th>
                  <th>6s</th>
                  <th>SR</th>
                </tr>
              </thead>

              <tbody>
                {batsmen.map((player, index) => (
                  <tr key={index} className="border-b">

                    <td className="py-3 font-semibold">
                      <div className="flex items-center gap-2">

                        <input
                          type="text"
                          value={player.name}
                         onChange={(e) => {
                            const updatedName = e.target.value
                            const oldName = batsmen[index].name

                            const updatedBatsmen = [...batsmen]

                            updatedBatsmen[index] = {
                              ...updatedBatsmen[index],
                              name: updatedName,
                            }

                            setBatsmen(updatedBatsmen)

                            setAllPlayers((previousPlayers) =>
                              previousPlayers.map((player) =>
                                player.name === oldName && player.team === currentBattingTeam
                                  ? { ...player, name: updatedName }
                                  : player
                              )
                            )
                          }}

                          className="w-28 sm:w-36 border border-slate-300 rounded px-2 py-1 text-sm"
                        />

                        {striker === index && (
                          <span className="text-green-600 font-bold">
                            ★
                          </span>
                        )}

                      </div>
                    </td>

                    <td>{player.runs}</td>
                    <td>{player.balls}</td>
                    <td>{player.fours}</td>
                    <td>{player.sixes}</td>

                    <td>
                      {player.balls === 0
                        ? '0.00'
                        : ((player.runs / player.balls) * 100).toFixed(2)}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>
        

          {/* Fall of Wickets */}
          <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm border">

            <h3 className="text-xl font-bold mb-5">
              Fall of Wickets
            </h3>

            {fallOfWickets.length === 0 ? (
              <p className="text-slate-500 text-center py-4">
                No wickets fallen yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">

                  <thead>
                    <tr className="border-b text-slate-500 text-sm">
                      <th className="py-3">Wicket</th>
                      <th>Batsman</th>
                      <th>Score</th>
                      <th>Overs</th>
                    </tr>
                  </thead>

                  <tbody>
                    {fallOfWickets.map((item, index) => (
                      <tr key={index} className="border-b">
                        <td className="py-3 font-semibold">
                          {item.wicket}
                        </td>
                        <td>{item.batsman}</td>
                        <td>{item.score}</td>
                        <td>{item.overs}</td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>
            )}

          </div>


          {/* Partnership Scorecard */}
          <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm border">

            <h3 className="text-xl font-bold mb-5">
              Current Partnership
            </h3>

            <div className="grid grid-cols-2 gap-4">

              <div className="bg-green-50 rounded-xl p-5 text-center">
                <p className="text-slate-500 text-sm">
                  Partnership Runs
                </p>
                <h2 className="text-3xl font-bold text-green-700 mt-2">
                  {partnership.runs}
                </h2>
              </div>

              <div className="bg-blue-50 rounded-xl p-5 text-center">
                <p className="text-slate-500 text-sm">
                  Partnership Balls
                </p>
                <h2 className="text-3xl font-bold text-blue-700 mt-2">
                  {partnership.balls}
                </h2>
              </div>
            </div>

          </div>

            {/* Extras Scorecard */}
          <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm border">

            <h3 className="text-xl font-bold mb-5">
              Extras Scorecard
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

              <div className="bg-slate-50 rounded-xl p-4 text-center">
                <p className="text-slate-500 text-sm">Wides</p>
                <h2 className="text-2xl font-bold">{extras.wides}</h2>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 text-center">
                <p className="text-slate-500 text-sm">No Balls</p>
                <h2 className="text-2xl font-bold">{extras.noBalls}</h2>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 text-center">
                <p className="text-slate-500 text-sm">Byes</p>
                <h2 className="text-2xl font-bold">{extras.byes}</h2>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 text-center">
                <p className="text-slate-500 text-sm">Leg Byes</p>
                <h2 className="text-2xl font-bold">{extras.legByes}</h2>
              </div>

              <div className="bg-green-50 rounded-xl p-4 text-center">
                <p className="text-green-700 text-sm">Total Extras</p>
                <h2 className="text-2xl font-bold text-green-700">
                  {extras.wides + extras.noBalls + extras.byes + extras.legByes}
                </h2>
              </div>

            </div>
          </div>


        {/* Over Completed Message */}
        {overCompleted && !inningsCompleted && (
          <div className="bg-yellow-100 border border-yellow-400 rounded-xl p-5 mt-6">

            <h3 className="text-lg font-bold text-yellow-800">
              Over Completed!
            </h3>

            <p className="text-yellow-700 mt-2">
              Please select the next bowler before continuing.
            </p>

          </div>
        )}

        {/* Change Bowler */}
        <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm border">

          <h3 className="text-xl font-bold mb-4">
            Change Bowler
          </h3>

          <p className="text-slate-600 mb-3">
            Current Bowler: <strong>{bowler.name}</strong>
          </p>

          <input
            type="text"
            value={nextBowlerName}
            disabled={!overCompleted || inningsCompleted}
            onChange={(e) => setNextBowlerName(e.target.value)}
            placeholder="Enter next bowler name"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 mb-3"
          />

          <button
            onClick={changeBowler}
            disabled={!overCompleted || inningsCompleted}
            className="bg-green-600 hover:bg-green-700 disabled:opacity-40 text-white px-5 py-3 rounded-lg font-semibold"
          >
            Change Bowler
          </button>

        </div>

        {/* Bowling Scorecard */}
        <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm border">

          <h3 className="text-xl font-bold mb-5">
            Bowling Scorecard
          </h3>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">
              Bowler Name
            </label>

            <input
              type="text"
              value={bowler.name}
              disabled={inningsCompleted}
            onChange={(e) => {
                  const updatedName = e.target.value
                  const oldName = bowler.name

                  setBowler({ ...bowler, name: updatedName })

                  setAllPlayers((previousPlayers) =>
                    previousPlayers.map((player) =>
                      player.name === oldName &&
                      player.team === (currentBattingTeam === team1 ? team2 : team1)
                        ? { ...player, name: updatedName }
                        : player
                    )
                  )
                }}

              className="w-full sm:w-64 border border-slate-300 rounded-lg px-4 py-2"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead>
                <tr className="border-b text-slate-500 text-sm">
                  <th className="py-3">Bowler</th>
                  <th>Overs</th>
                  <th>Runs</th>
                  <th>Maidens</th>
                  <th>Wickets</th>
                  <th>Economy</th>
                </tr>
              </thead>

              <tbody>
                {[...previousBowlers, bowler].map((player, index) => (
                  <tr key={index} className="border-b">

                    <td className="py-3 font-semibold">
                      {player.name}
                    </td>

                    <td>
                      {Math.floor(player.balls / 6)}.{player.balls % 6}
                    </td>

                    <td>{player.runs}</td>
                    <td>{player.maidens || 0}</td>
                    <td>{player.wickets}</td>

                    <td>
                      {player.balls === 0
                        ? '0.00'
                        : (player.runs / (player.balls / 6)).toFixed(2)}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>

        {/* Ball History */}
        <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm border">

          <h3 className="text-xl font-bold mb-5">
            Ball By Ball History
          </h3>

          {history.length === 0 ? (
            <p className="text-slate-500 text-center py-4">
              No balls played yet.
            </p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {history.map((ball, index) => (
                <div
                  key={index}
                  className="w-12 h-12 rounded-full bg-green-100 text-green-700 font-bold flex items-center justify-center"
                >
                  {ball.label}
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Message */}
        {message && (
          <p className="text-center text-green-600 font-semibold mt-5">
            {message}
          </p>
        )}

        {/* Undo and Reset */}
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
            Reset Match
          </button>

        </div>

      </main>
    </div>
  )
}


export default LiveScoring
