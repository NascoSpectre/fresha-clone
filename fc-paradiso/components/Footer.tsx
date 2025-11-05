export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">FC Paradiso</h3>
            <p className="text-gray-400">
              La squadra che gioca con il cuore e vince con la passione.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Contatti</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Email: info@fcparadiso.it</li>
              <li>Tel: +39 123 456 7890</li>
              <li>Via dello Sport, 1 - Milano</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Seguici</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Twitter
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} FC Paradiso. Tutti i diritti riservati.</p>
        </div>
      </div>
    </footer>
  );
}
