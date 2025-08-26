import { useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "../redux/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex justify-between items-center border-b p-2">
      <div className="flex items-center gap-4">
        <img src={item.image || item.thumbnail} alt={item.title} className="h-16 object-contain" />
        <div>
          <h3 className="font-bold">{item.title}</h3>
          <p>${item.price} x {item.quantity}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={() => dispatch(decreaseQty(item.id))} className="px-2 bg-gray-300">-</button>
        <button onClick={() => dispatch(increaseQty(item.id))} className="px-2 bg-gray-300">+</button>
        <button onClick={() => dispatch(removeFromCart(item.id))} className="px-2 bg-red-500 text-white">Remove</button>
      </div>
    </div>
  );
};

export default CartItem;
