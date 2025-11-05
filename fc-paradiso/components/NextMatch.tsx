export default function NextMatch() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Prossima Partita
        </h2>
        
        <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-6">
            <span className="bg-primary-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
              CAMPIONATO - GIORNATA 12
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Home Team */}
            <div className="text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-primary-700 font-bold text-3xl">FC</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">FC Paradiso</h3>
              <p className="text-gray-600">Casa</p>
            </div>
            
            {/* Match Info */}
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-700 mb-4">VS</div>
              <div className="space-y-2">
                <p className="text-xl font-semibold text-gray-900">Domenica 10 Novembre</p>
                <p className="text-lg text-gray-600">Ore 15:00</p>
                <p className="text-gray-600">Stadio Comunale</p>
              </div>
            </div>
            
            {/* Away Team */}
            <div className="text-center">
              <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white font-bold text-3xl">AC</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">AC Rivale</h3>
              <p className="text-gray-600">Trasferta</p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <a
              href="/calendario"
              className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Vedi Calendario Completo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
