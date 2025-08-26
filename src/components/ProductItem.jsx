import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const ProductItem = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="border p-4 rounded-lg shadow-md text-center">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-32 mx-auto object-contain mb-2"
      />
      <h2 className="font-bold">{product.title}</h2>
      <p className="text-gray-600">${product.price}</p>
      <div className="mt-2 flex justify-center gap-2">
        <button
          className="bg-blue-600 text-white px-3 py-1 rounded"
          onClick={() => dispatch(addToCart(product))}
        >
          Add to Cart
        </button>
        <Link
          to={`/product/${product.id}`}
          className="bg-gray-600 text-white px-3 py-1 rounded"
        >
          View
        </Link>
      </div>
    </div>
  );
};

export default ProductItem;
