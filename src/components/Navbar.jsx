import { Link } from "react-router-dom";

const Navbar = () => {
  const total = 25000;
  const token = false; 

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        
        <Link className="navbar-brand" to="/">🍕 Pizzería Mamma Mía!</Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link border border-white rounded me-2" to="/">🏠 Home</Link>
            </li>

            {token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link border border-white rounded me-2" to="/profile">🔓 Profile</Link>
                </li>
                <li className="nav-item">
                  <button className="nav-link border border-white rounded">🔒 Logout</button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link border border-white rounded me-2" to="/login">🔐 Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link border border-white rounded me-2" to="/register">🔐 Register</Link>
                </li>
              </>
            )}
          </ul>

          
          <Link to="/cart" className="btn btn-outline-info text-info">
            🛒 Total: ${total.toLocaleString()}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;