import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>My Portfolio</h2>
      <Link to="/">Home</Link>
    </nav>
  );
}

export default Navbar;