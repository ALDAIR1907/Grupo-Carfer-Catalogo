export default function Header({ search, setSearch }) {

  return (

    <header className="bg-black text-white px-8 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-5">

      <div className="flex items-center gap-4">

        <div className="w-12 h-12 bg-orange-500 rounded-xl"></div>

        <div>
          <h1 className="text-2xl font-bold text-orange-500">
            Grupo Carfer 
          </h1>

          <p className="text-sm text-gray-400">
            Herramientas profesionales
          </p>
        </div>

      </div>

      <input
        type="text"
        placeholder="Buscar productos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="bg-white text-black px-5 py-3 rounded-xl w-full md:w-[350px] outline-none"
      />

    </header>

  )
}