import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // ✅ Fetch details of one clothing product
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch(() => setProduct(null));
  }, [id]);

  if (!product) return <p className="text-center">Loading product details...</p>;

  return (
    <div className="p-6 text-center">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-60 mx-auto object-contain mb-4"
      />
      <h2 className="text-2xl font-bold">{product.title}</h2>
      <p className="text-gray-600 mb-2">${product.price}</p>

      <button
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        onClick={() => dispatch(addToCart(product))}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetail;
