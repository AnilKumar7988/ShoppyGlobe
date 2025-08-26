import { useSelector, useDispatch } from "react-redux";
import CartItem from "./CartItem";
import { clearCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {items.map(item => <CartItem key={item.id} item={item} />)}
          <div className="mt-4 flex justify-between">
            <h3 className="font-bold">Total: ${total}</h3>
            <button onClick={() => dispatch(clearCart())} className="bg-red-500 text-white px-3 py-1 rounded">
              Clear Cart
            </button>
          </div>
          <Link to="/checkout" className="mt-4 inline-block bg-green-600 text-white px-4 py-2 rounded">
            Checkout
          </Link>
        </>
      )}
    </div>
  );
};

export default Cart;
