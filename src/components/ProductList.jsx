import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    // ✅ Fetch Groceries (Dry Fruits / Food Items) - Fast API
    fetch("https://dummyjson.com/products/category/groceries?limit=30")
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []))
      .catch(() => setProducts([]));
  }, []);

  if (!products.length)
    return <p className="text-center text-gray-600">Loading dry fruits & groceries...</p>;

  return (
    <div className="p-6 grid md:grid-cols-4 gap-6 justify-center">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-2xl shadow-md p-4 text-center transition hover:shadow-lg"
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy" // ✅ Lazy load for faster performance
            className="h-40 mx-auto object-contain mb-4"
          />
          <h2 className="text-md font-semibold line-clamp-2">{product.title}</h2>
          <p className="text-gray-600 mb-2 font-medium">${product.price}</p>

          <div className="mt-4 flex justify-center gap-3">
            <Link
              to={`/product/${product.id}`}
              className="bg-gray-700 text-white px-3 py-2 rounded-md text-sm hover:bg-gray-800"
            >
              View Details
            </Link>
            <button
              className="bg-green-600 text-white px-3 py-2 rounded-md text-sm hover:bg-green-700"
              onClick={() => dispatch(addToCart(product))}
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
