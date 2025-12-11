import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductList() {
  const { addToCart } = useCart();

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center">Our Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((p) => {
          const finalPrice = p.price - (p.price * p.offer) / 100;

          return (
            <div
              key={p.id}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1"
            >
              {/* Product Image */}
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500">Product Image</span>
              </div>

              <div className="p-5">
                {/* Product Name */}
                <h3 className="text-xl font-semibold mb-2">{p.name}</h3>

                {/* Description */}
                <p className="text-gray-600 mb-4">{p.desc}</p>

                {/* Prices */}
                <div className="mb-2">
                  <span className="text-gray-500 line-through mr-2">
                    ₹{p.price}
                  </span>

                  <span className="text-green-600 font-bold text-lg">
                    ₹{finalPrice}
                  </span>
                </div>

                {/* Offer Badge */}
                <div className="mb-4">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    {p.offer}% OFF
                  </span>
                </div>

                {/* Add To Cart Button */}
                <button
                  onClick={() => addToCart({ ...p, finalPrice })}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
