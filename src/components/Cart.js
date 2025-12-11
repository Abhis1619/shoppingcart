import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, increment, decrement, removeItem, total } = useCart();

  if (!cart.length)
    return <h2 className="text-center mt-10 text-gray-500">Your Cart is Empty 🛒</h2>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {cart.map(item => (
        <div key={item.id} className="border p-4 mb-4 flex justify-between">
          <div>
            <h3>{item.name}</h3>
            <p>₹{item.finalPrice} × {item.qty}</p>
          </div>

          <div className="flex gap-2">
            <button onClick={() => decrement(item.id)} className="btn-secondary">-</button>
            <button onClick={() => increment(item.id)} className="btn-secondary">+</button>
            <button onClick={() => removeItem(item.id)} className="btn-danger">Remove</button>
          </div>
        </div>
      ))}

      <h2 className="text-xl font-bold">Total: ₹{total}</h2>
    </div>
  );
}
