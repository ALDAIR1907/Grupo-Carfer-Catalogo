import { useState } from "react"
import products from "../data/products"
import logo from "../assets/logo_carfer.jpeg"

export default function Header({ search, setSearch }) {

  const [showSuggestions, setShowSuggestions] = useState(false)

  // sugerencias filtradas
  const suggestions = products.filter(product =>

    product.name
      .toLowerCase()
      .includes(search.toLowerCase())

  )

  // click producto
  const handleSelectProduct = (productName) => {

    setSearch(productName)

    // ocultar dropdown
    setShowSuggestions(false)
  }

  return (

    <header className="bg-black text-white px-8 py-5 sticky top-0 z-50 shadow-xl">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

        {/* LOGO */}
        <div className="flex items-center gap-4">

          <img
            src={logo}
            alt="Grupo Carfer"
            className="
            w-14
            h-14
            object-cover
            rounded-2xl
            bg-white
            p-1
            "
          />

          <div>

            <h1 className="text-2xl font-bold text-orange-500">
              Grupo Carfer
            </h1>

            <p className="text-gray-400 text-sm">
              Herramientas profesionales
            </p>

          </div>

        </div>

        {/* BUSCADOR */}
        <div className="relative w-full md:w-[400px]">

          <input
            type="text"
            placeholder="Buscar herramientas..."
            value={search}
            onChange={(e) => {

              setSearch(e.target.value)

              setShowSuggestions(true)
            }}
            className="
              w-full
              bg-white
              text-black
              px-5
              py-3
              rounded-2xl
              outline-none
              shadow-lg
            "
          />

          {/* COMBOBOX */}
          {showSuggestions && search.length > 0 && (

            <div className="
              absolute
              top-16
              left-0
              w-full
              bg-white
              rounded-2xl
              shadow-2xl
              overflow-hidden
              z-50
            ">

              {suggestions.length > 0 ? (

                suggestions.slice(0, 5).map(product => (

                  <div
                    key={product.id}
                    onClick={() =>
                      handleSelectProduct(product.name)
                    }
                    className="
                      flex
                      items-center
                      gap-4
                      px-4
                      py-4
                      hover:bg-orange-100
                      cursor-pointer
                      border-b
                      text-black
                      transition
                    "
                  >

                    {/* IMAGEN */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="
                        w-16
                        h-16
                        object-cover
                        rounded-xl
                        border
                      "
                    />

                    {/* INFO */}
                    <div>

                      <p className="font-semibold">
                        {product.name}
                      </p>

                      <span className="text-sm text-gray-500">
                        {product.category}
                      </span>

                    </div>

                  </div>

                ))

              ) : (

                <div className="px-5 py-4 text-gray-500">

                  No se encontraron productos

                </div>

              )}

            </div>

          )}

        </div>

      </div>

    </header>

  )
}