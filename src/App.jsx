import { useState } from "react"

import Header from "./components/Header"
import Hero from "./components/Hero"
import Footer from "./components/Footer"
import ProductCard from "./components/ProductCard"
import ProductModal from "./components/ProductModal"
import products from "./data/products"

export default function App() {

  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Todas")

  // PRODUCTO SELECCIONADO
  const [selectedProduct, setSelectedProduct] = useState(null)

  // categorias
  const categories = [
    "Todas",
    ...new Set(products.map(product => product.category))
  ]

  // filtros
  const filteredProducts = products.filter(product => {

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === "Todas" ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (

    <div>

      <Header
        search={search}
        setSearch={setSearch}
      />

      <Hero />

      <main className="px-8 py-16">

        {/* FILTROS */}
        <div className="flex flex-wrap gap-4 mb-14">

          {categories.map(category => (

            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`
                px-6 py-3 rounded-2xl font-semibold transition

                ${selectedCategory === category
                  ? "bg-orange-500 text-white"
                  : "bg-white hover:bg-orange-100"}
              `}
            >
              {category}
            </button>

          ))}

        </div>

        {/* SIN RESULTADOS */}
        {filteredProducts.length === 0 && (

          <div className="text-center py-20">

            <h2 className="text-4xl font-bold text-gray-700">
              No se encontraron productos
            </h2>

            <p className="text-gray-500 mt-3">
              Intenta otra búsqueda.
            </p>

          </div>

        )}

        {/* GRID PRODUCTOS */}
        <div className="grid md:grid-cols-3 gap-8">

          {filteredProducts.map(product => (

            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
            >

              <ProductCard product={product} />

            </div>

          ))}

        </div>

      </main>

      {/* MODAL */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <Footer />

    </div>

  )
}