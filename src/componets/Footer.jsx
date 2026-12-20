function Footer() {
  return (
    <footer className="bg-slate-950 text-white px-6 md:px-12 lg:px-20 pt-14 pb-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-2xl font-extrabold">
              <span className="text-green-400">LEAGUE</span> CRICKET
            </h2>
            <p className="text-slate-400 mt-4 leading-7">
              One platform for village, school, college and corporate
              cricket leagues. Create tournaments and follow every match.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3 text-slate-400">
              <a href="#" className="hover:text-green-400">Home</a>
              <a href="#matches" className="hover:text-green-400">Live Matches</a>
              <a href="#tournaments" className="hover:text-green-400">Tournaments</a>
              <a href="#points" className="hover:text-green-400">Points Table</a>
              <a href="#teams" className="hover:text-green-400">Teams</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <p className="text-slate-400">Email: ~</p>
            <p className="text-slate-400 mt-3">
              Follow your favourite leagues and teams.
            </p>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-800 mt-12 pt-6 text-center">

          <p className="text-slate-400 text-sm">
            Developed by <span className="text-green-400 font-semibold">Nitesh Mule</span>
          </p>

          <p className="text-slate-400 text-sm mt-2">
            Made with <span className="text-red-500">❤️</span> in Maharashtra
          </p>

          <p className="text-slate-500 text-xs mt-3">
            © 2026 League Cricket Live. All Rights Reserved.
          </p>

        </div>
      </div>
    </footer>
  )
}

export default Footer