export default function Footer() {

  return (

    <footer className="bg-black text-white px-8 py-10 mt-20">

      <div className="grid md:grid-cols-3 gap-10">

        <div>

          <h2 className="text-2xl font-bold text-orange-500">
            Grupo Carfer
          </h2>

          <p className="text-gray-400 mt-3">
            Herramientas profesionales y productos de calidad.
          </p>

        </div>

        <div>

          <h3 className="font-bold text-lg mb-3">
            Contacto
          </h3>

          <p className="text-gray-400">
            WhatsApp: +51 984 287 434
          </p>

          <p className="text-gray-400">
            Lima, Perú
          </p>

        </div>

        <div>

          <h3 className="font-bold text-lg mb-3">
            Horarios
          </h3>

          <p className="text-gray-400">
            Lunes - Sábado
          </p>

          <p className="text-gray-400">
            8:00 AM - 7:00 PM
          </p>

        </div>

      </div>

      <div className="border-t border-gray-700 mt-10 pt-5 text-center text-gray-500">

        © 2026 Grupo Carfer - Todos los derechos reservados

      </div>

    </footer>

  )
}