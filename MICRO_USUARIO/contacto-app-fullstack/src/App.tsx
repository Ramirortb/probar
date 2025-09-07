import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";


import { Usuario } from "./pages/Usuario/usuario";


function App() {
  return (
    
      <Router>
        <Routes>
          <Route path="/usuario" element={<Usuario />} />

          <Route
            path="/"
            
          >
            <Route index element={<Navigate to="/usuario" />} />
            
            <Route path="/usuario" element={<Usuario />} />
            
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
   
  );
}

export default App;
