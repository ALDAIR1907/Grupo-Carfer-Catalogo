export default function ProductCard({ product }) {

  const message =
    `Hola, estoy interesado en ${product.name}`

  return (

    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-300">

      <div className="overflow-hidden">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover hover:scale-110 transition duration-500"
        />

      </div>

      <div className="p-5">

        <h2 className="text-xl font-bold">
          {product.name}
        </h2>

        <p className="text-gray-600 mt-2">
          {product.description}
        </p>

        <p className="text-2xl font-bold text-orange-500 mt-4">
          S/. {product.price}
        </p>

        <a
          href={`https://wa.me/51984287434?text=${encodeURIComponent(message)}`}
          target="_blank"
          className="block text-center bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl mt-5 font-semibold"
        >
          Consultar por WhatsApp
        </a>

      </div>

    </div>

  )
}