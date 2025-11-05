export default function Squad() {
  const players = [
    { name: "Marco Rossi", role: "Portiere", number: "1" },
    { name: "Luca Bianchi", role: "Difensore", number: "3" },
    { name: "Andrea Verdi", role: "Difensore", number: "5" },
    { name: "Giovanni Neri", role: "Centrocampista", number: "8" },
    { name: "Paolo Gialli", role: "Centrocampista", number: "10" },
    { name: "Stefano Blu", role: "Attaccante", number: "9" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
          La Nostra Squadra
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          I protagonisti del FC Paradiso
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {players.map((player, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary-50 to-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-all"
            >
              <div className="bg-primary-600 h-48 flex items-center justify-center relative">
                <div className="absolute top-4 right-4 bg-white text-primary-700 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                  {player.number}
                </div>
                <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center">
                  <span className="text-primary-700 text-5xl font-bold">
                    {player.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{player.name}</h3>
                <p className="text-primary-600 font-semibold">{player.role}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a
            href="/squadra"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-all transform hover:scale-105 shadow-lg"
          >
            Vedi Rosa Completa
          </a>
        </div>
      </div>
    </section>
  );
}
