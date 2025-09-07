import { Link, Outlet, useNavigate } from "react-router-dom";

import { FiLogOut } from "react-icons/fi";
import { Usuario } from "../pages/Usuario/usuario";

export const Layout = () => {
  
  const navigate = useNavigate();

  const handleLogout = () => {
    
    navigate("/usuario");
  };

  
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4">
        <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <h1 className="text-xl font-bold">USUARIOS</h1>

          <div className="flex gap-6 items-center">
           
            <Link to="/usuario" className="hover:text-blue-300 transition">
              Usuario
            </Link>
            
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleLogout}
              className="text-white hover:text-red-300 text-lg"
            >
              <FiLogOut />
            </button>
          </div>
        </div>
      </nav>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};
