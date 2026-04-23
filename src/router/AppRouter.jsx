import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Torneo from "../pages/Torneo";
import TorneoPublico from "../pages/TorneoPublico";

export default function AppRouter({ torneos, setTorneos }) {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Dashboard torneos={torneos} setTorneos={setTorneos} />}
        />
        <Route
          path="/torneo/:id"
          element={<Torneo torneos={torneos} setTorneos={setTorneos} />}
        />
        <Route
          path="/public/:id"
          element={<TorneoPublico torneos={torneos} />}
        />
      </Routes>
    </BrowserRouter>
  );
}
