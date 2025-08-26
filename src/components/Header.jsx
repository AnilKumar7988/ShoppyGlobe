import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const cartCount = useSelector(state => state.cart.items.length);

  return (
    <header className="bg-blue-600 p-4 flex justify-between items-center text-white">
      <h1 className="text-xl font-bold">ShoppyGlobe</h1>
      <nav className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
      </nav>
    </header>
  );
};

export default Header;
