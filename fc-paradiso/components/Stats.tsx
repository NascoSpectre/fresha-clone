export default function Stats() {
  const stats = [
    { label: "Partite Giocate", value: "11", color: "bg-blue-500" },
    { label: "Vittorie", value: "7", color: "bg-green-500" },
    { label: "Pareggi", value: "2", color: "bg-yellow-500" },
    { label: "Sconfitte", value: "2", color: "bg-red-500" },
    { label: "Gol Fatti", value: "24", color: "bg-primary-500" },
    { label: "Gol Subiti", value: "12", color: "bg-orange-500" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Statistiche Stagione 2024/25
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-all"
            >
              <div className={`${stat.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                <span className="text-white text-2xl font-bold">{stat.value}</span>
              </div>
              <p className="text-gray-600 font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">3°</div>
              <p className="text-gray-600 font-semibold">Posizione in Classifica</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">23</div>
              <p className="text-gray-600 font-semibold">Punti Totali</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">+12</div>
              <p className="text-gray-600 font-semibold">Differenza Reti</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
