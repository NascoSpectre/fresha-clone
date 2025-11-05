export default function ClassificaPage() {
  const standings = [
    { position: 1, team: "SS Aquila", played: 11, won: 8, drawn: 2, lost: 1, gf: 26, ga: 10, gd: 16, points: 26 },
    { position: 2, team: "FC Leone", played: 11, won: 7, drawn: 3, lost: 1, gf: 22, ga: 9, gd: 13, points: 24 },
    { position: 3, team: "FC Paradiso", played: 11, won: 7, drawn: 2, lost: 2, gf: 24, ga: 12, gd: 12, points: 23, highlight: true },
    { position: 4, team: "AC Tigre", played: 11, won: 6, drawn: 3, lost: 2, gf: 19, ga: 11, gd: 8, points: 21 },
    { position: 5, team: "US Falco", played: 11, won: 5, drawn: 4, lost: 2, gf: 18, ga: 13, gd: 5, points: 19 },
    { position: 6, team: "SS Lupo", played: 11, won: 5, drawn: 3, lost: 3, gf: 17, ga: 14, gd: 3, points: 18 },
    { position: 7, team: "AC Rivale", played: 11, won: 4, drawn: 4, lost: 3, gf: 15, ga: 13, gd: 2, points: 16 },
    { position: 8, team: "US Orso", played: 11, won: 4, drawn: 3, lost: 4, gf: 14, ga: 15, gd: -1, points: 15 },
    { position: 9, team: "US Stella", played: 11, won: 3, drawn: 3, lost: 5, gf: 12, ga: 17, gd: -5, points: 12 },
    { position: 10, team: "FC Gatto", played: 11, won: 2, drawn: 4, lost: 5, gf: 10, ga: 16, gd: -6, points: 10 },
    { position: 11, team: "SS Volpe", played: 11, won: 2, drawn: 2, lost: 7, gf: 9, ga: 20, gd: -11, points: 8 },
    { position: 12, team: "AC Cervo", played: 11, won: 1, drawn: 3, lost: 7, gf: 8, ga: 24, gd: -16, points: 6 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-center mb-4">Classifica</h1>
          <p className="text-center text-primary-100 text-lg">
            Campionato 2024/25 - Giornata 11
          </p>
        </div>
      </div>

      {/* Standings Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary-600 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Pos</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Squadra</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">G</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">V</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">N</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">P</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">GF</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">GS</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">DR</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">Pt</th>
                </tr>
              </thead>
              <tbody>
                {standings.map((team, index) => (
                  <tr
                    key={index}
                    className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                      team.highlight ? "bg-primary-50 font-bold" : ""
                    }`}
                  >
                    <td className="px-4 py-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        team.position <= 3 ? "bg-green-500 text-white" : 
                        team.position <= 6 ? "bg-blue-500 text-white" : 
                        "bg-gray-200 text-gray-700"
                      }`}>
                        {team.position}
                      </div>
                    </td>
                    <td className={`px-4 py-4 ${team.highlight ? "text-primary-700" : "text-gray-900"}`}>
                      {team.team}
                    </td>
                    <td className="px-4 py-4 text-center text-gray-700">{team.played}</td>
                    <td className="px-4 py-4 text-center text-gray-700">{team.won}</td>
                    <td className="px-4 py-4 text-center text-gray-700">{team.drawn}</td>
                    <td className="px-4 py-4 text-center text-gray-700">{team.lost}</td>
                    <td className="px-4 py-4 text-center text-gray-700">{team.gf}</td>
                    <td className="px-4 py-4 text-center text-gray-700">{team.ga}</td>
                    <td className={`px-4 py-4 text-center font-semibold ${
                      team.gd > 0 ? "text-green-600" : team.gd < 0 ? "text-red-600" : "text-gray-700"
                    }`}>
                      {team.gd > 0 ? `+${team.gd}` : team.gd}
                    </td>
                    <td className="px-4 py-4 text-center font-bold text-primary-700">{team.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Legenda</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-green-500"></div>
              <span className="text-gray-700">Zona Champions</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-blue-500"></div>
              <span className="text-gray-700">Zona Europa League</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-gray-200"></div>
              <span className="text-gray-700">Zona Normale</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
