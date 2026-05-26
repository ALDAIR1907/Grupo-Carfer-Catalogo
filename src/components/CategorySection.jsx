import ProductCard from "./ProductCard"

export default function CategorySection({ title, products }) {

  return (

    <section className="mb-20">

      <h2 className="text-3xl font-bold mb-8 border-l-8 border-orange-500 pl-4">

        {title}

      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {products.map(product => (

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </section>

  )
}