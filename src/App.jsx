import { useState } from "react"

import Header from "./components/Header"
import Hero from "./components/Hero"
import Footer from "./components/Footer"
import CategorySection from "./components/CategorySection"

import products from "./data/products"

export default function App() {

  const [search, setSearch] = useState("")

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )

  const categories = [...new Set(filteredProducts.map(
    product => product.category
  ))]

  return (

    <div>

      <Header
        search={search}
        setSearch={setSearch}
      />

      <Hero />

      <main className="px-8 py-20">

        {categories.map(category => (

          <CategorySection
            key={category}
            title={category}
            products={
              filteredProducts.filter(
                product => product.category === category
              )
            }
          />

        ))}

      </main>

      <Footer />

    </div>

  )
}