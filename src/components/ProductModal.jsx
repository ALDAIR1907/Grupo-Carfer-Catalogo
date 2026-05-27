export default function ProductModal({ product, onClose }) {

  if (!product) return null

  const message =
    `Hola, estoy interesado en ${product.name}`

  return (

    <div className="
      fixed
      inset-0
      bg-black/70
      backdrop-blur-sm
      flex
      items-center
      justify-center
      z-50
      p-5
    ">

      <div className="
        bg-white
        rounded-3xl
        max-w-5xl
        w-full
        overflow-hidden
        grid
        md:grid-cols-2
        relative
        shadow-2xl
        max-h-[90vh]
        overflow-y-auto
      ">

        {/* BOTON CERRAR */}
        <button
          onClick={onClose}
          className="
            absolute
            top-4
            right-4
            bg-black
            hover:bg-orange-500
            text-white
            w-10
            h-10
            rounded-full
            transition
            z-50
          "
        >
          ✕
        </button>

        {/* IMAGEN */}
        <div className="bg-white flex items-center justify-center p-8">
          <img
          src={product.image}
          alt={product.name}
          className="
          max-h-[500px]
          w-full
          object-contain
          hover:scale-125
          transition
          duration-500
          cursor-zoom-in
          "
          />
        </div>

        {/* INFO */}
        <div className="p-8">

          {/* CATEGORIA */}
          <span className="
            bg-orange-100
            text-orange-600
            px-4
            py-2
            rounded-full
            text-sm
            font-semibold
          ">
            {product.category}
          </span>

          {/* NOMBRE */}
          <h2 className="text-4xl font-bold mt-5 leading-tight">
            {product.name}
          </h2>

          {/* DESCRIPCION */}
          <p className="text-gray-600 mt-5 leading-relaxed">
            {product.description}
          </p>

          {/* PRECIO */}
          <p className="
            text-4xl
            font-bold
            text-orange-500
            mt-8
          ">
            S/. {product.price}
          </p>

          {/* INFORMACION TECNICA */}
          <div className="mt-8 space-y-3">

            <p>
              <span className="font-bold">
                Marca:
              </span>{" "}
              {product.brand}
            </p>

            <p>
              <span className="font-bold">
                Código:
              </span>{" "}
              {product.code}
            </p>

            <p>
              <span className="font-bold">
                Potencia:
              </span>{" "}
              {product.power}
            </p>

            <p>
              <span className="font-bold">
                Voltaje:
              </span>{" "}
              {product.voltage}
            </p>

            <p>
              <span className="font-bold">
                Peso:
              </span>{" "}
              {product.weight}
            </p>

            <p>
              <span className="font-bold">
                Garantía:
              </span>{" "}
              {product.warranty}
            </p>

            <p>
              <span className="font-bold">
                Stock:
              </span>{" "}
              {product.stock}
            </p>

          </div>

          {/* CARACTERISTICAS */}
          <div className="mt-10">

            <h3 className="text-2xl font-bold mb-5">
              Características
            </h3>

            <ul className="space-y-3">

              {product.details?.map((item, index) => (

                <li
                  key={index}
                  className="
                    text-gray-600
                    flex
                    items-start
                    gap-2
                  "
                >
                  <span className="text-orange-500 font-bold">
                    •
                  </span>

                  {item}

                </li>

              ))}

            </ul>

          </div>

          {/* BOTON WHATSAPP */}
          <a
            href={`https://wa.me/51984287434?text=${encodeURIComponent(message)}`}
            target="_blank"
            className="
              block
              text-center
              bg-green-500
              hover:bg-green-600
              text-white
              py-4
              rounded-2xl
              mt-10
              font-semibold
              text-lg
              transition
            "
          >
            Consultar por WhatsApp
          </a>

        </div>

      </div>

    </div>

  )
}