export default function ProductCard({ product }) {

  const message =
    `Hola, estoy interesado en ${product.name}`

  return (

    <div className="
      bg-white
      rounded-3xl
      overflow-hidden
      shadow-lg
      hover:shadow-2xl
      hover:-translate-y-3
      transition
      duration-300
    ">

      <div className="overflow-hidden">

        <img
          src={product.image}
          alt={product.name}
          className="
            w-full
            h-60
            object-contain
            hover:scale-110
            transition
            duration-500
          "
        />

      </div>

      <div className="p-6">

        <span className="
          inline-block
          bg-orange-100
          text-orange-600
          text-sm
          px-3
          py-1
          rounded-full
          font-semibold
        ">
          {product.category}
        </span>

        <h2 className="text-2xl font-bold mt-4">
          {product.name}
        </h2>

        <p className="text-gray-600 mt-3 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-6">

          <p className="text-3xl font-bold text-orange-500">
            S/. {product.price}
          </p>

        </div>

        <a
          href={`https://wa.me/51984287434?text=${encodeURIComponent(message)}`}
          target="_blank"
          className="
            block
            text-center
            mt-6
            bg-green-500
            hover:bg-green-600
            text-white
            py-3
            rounded-2xl
            font-semibold
            transition
          "
        >
          Consultar
        </a>

      </div>

    </div>

  )
}