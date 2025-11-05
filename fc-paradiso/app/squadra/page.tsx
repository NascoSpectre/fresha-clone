export default function SquadraPage() {
  const players = [
    { name: "Marco Rossi", role: "Portiere", number: "1", age: 28 },
    { name: "Luca Bianchi", role: "Difensore", number: "3", age: 25 },
    { name: "Andrea Verdi", role: "Difensore", number: "5", age: 27 },
    { name: "Matteo Giallo", role: "Difensore", number: "4", age: 24 },
    { name: "Francesco Azzurri", role: "Difensore", number: "2", age: 26 },
    { name: "Giovanni Neri", role: "Centrocampista", number: "8", age: 23 },
    { name: "Paolo Gialli", role: "Centrocampista", number: "10", age: 29 },
    { name: "Roberto Viola", role: "Centrocampista", number: "6", age: 25 },
    { name: "Alessandro Arancio", role: "Centrocampista", number: "7", age: 22 },
    { name: "Stefano Blu", role: "Attaccante", number: "9", age: 26 },
    { name: "Davide Rosa", role: "Attaccante", number: "11", age: 24 },
    { name: "Simone Marrone", role: "Attaccante", number: "18", age: 21 },
  ];

  const staff = [
    { name: "Giuseppe Mancini", role: "Allenatore" },
    { name: "Carlo Ferretti", role: "Vice Allenatore" },
    { name: "Antonio Medici", role: "Preparatore Atletico" },
    { name: "Laura Bianchi", role: "Fisioterapista" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-center mb-4">Rosa Completa</h1>
          <p className="text-center text-primary-100 text-lg">
            Stagione 2024/25
          </p>
        </div>
      </div>

      {/* Players */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-8 text-gray-900">Giocatori</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {players.map((player, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-all"
            >
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 h-40 flex items-center justify-center relative">
                <div className="absolute top-4 right-4 bg-white text-primary-700 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                  {player.number}
                </div>
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                  <span className="text-primary-700 text-4xl font-bold">
                    {player.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{player.name}</h3>
                <p className="text-primary-600 font-semibold text-sm mb-1">{player.role}</p>
                <p className="text-gray-500 text-sm">{player.age} anni</p>
              </div>
            </div>
          ))}
        </div>

        {/* Staff */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Staff Tecnico</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {staff.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-all"
              >
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-700 text-3xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
