import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";


const isAuth = () => {
  const token = localStorage.getItem("token");
  return token && token !== "undefined" && token !== "null";
};


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={<Dashboard /> }
        />
        <Route path="/register" element={<Register />} />

        
      </Routes>
    </BrowserRouter>
  );
}
