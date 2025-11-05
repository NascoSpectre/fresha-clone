export default function CalendarioPage() {
  const matches = [
    { date: "15 Set", home: "FC Paradiso", away: "US Stella", score: "3-1", status: "played" },
    { date: "22 Set", home: "AC Rivale", away: "FC Paradiso", score: "1-1", status: "played" },
    { date: "29 Set", home: "FC Paradiso", away: "SS Aquila", score: "2-0", status: "played" },
    { date: "6 Ott", home: "FC Leone", away: "FC Paradiso", score: "0-2", status: "played" },
    { date: "13 Ott", home: "FC Paradiso", away: "US Falco", score: "4-1", status: "played" },
    { date: "20 Ott", home: "AC Tigre", away: "FC Paradiso", score: "2-1", status: "played" },
    { date: "27 Ott", home: "FC Paradiso", away: "SS Lupo", score: "1-0", status: "played" },
    { date: "3 Nov", home: "US Orso", away: "FC Paradiso", score: "1-1", status: "played" },
    { date: "10 Nov", home: "FC Paradiso", away: "AC Rivale", score: "-", status: "next" },
    { date: "17 Nov", home: "SS Aquila", away: "FC Paradiso", score: "-", status: "upcoming" },
    { date: "24 Nov", home: "FC Paradiso", away: "FC Leone", score: "-", status: "upcoming" },
    { date: "1 Dic", home: "US Falco", away: "FC Paradiso", score: "-", status: "upcoming" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-center mb-4">Calendario</h1>
          <p className="text-center text-primary-100 text-lg">
            Tutte le partite della stagione 2024/25
          </p>
        </div>
      </div>

      {/* Matches */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-4">
          {matches.map((match, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-lg p-6 transform hover:scale-102 transition-all ${
                match.status === "next" ? "ring-4 ring-primary-400" : ""
              }`}
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex-shrink-0 w-24">
                  <div className={`text-center ${match.status === "next" ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-700"} rounded-lg py-2 px-3`}>
                    <p className="font-bold">{match.date}</p>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-3 items-center gap-4 text-center">
                  <div className="text-right">
                    <p className={`font-bold text-lg ${match.home === "FC Paradiso" ? "text-primary-600" : "text-gray-900"}`}>
                      {match.home}
                    </p>
                  </div>

                  <div>
                    {match.status === "played" ? (
                      <p className="text-2xl font-bold text-gray-900">{match.score}</p>
                    ) : match.status === "next" ? (
                      <div className="bg-primary-600 text-white px-4 py-2 rounded-lg font-bold">
                        PROSSIMA
                      </div>
                    ) : (
                      <p className="text-gray-400 font-semibold">VS</p>
                    )}
                  </div>

                  <div className="text-left">
                    <p className={`font-bold text-lg ${match.away === "FC Paradiso" ? "text-primary-600" : "text-gray-900"}`}>
                      {match.away}
                    </p>
                  </div>
                </div>

                <div className="flex-shrink-0 w-24">
                  {match.status === "played" && (
                    <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      Giocata
                    </span>
                  )}
                  {match.status === "upcoming" && (
                    <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                      Prossima
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
