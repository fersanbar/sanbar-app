import { useState, useEffect } from "react";
import AppRouter from "./router/AppRouter";

function App() {
  const [torneos, setTorneos] = useState(() => {
    const data = localStorage.getItem("torneos");
    return data ? JSON.parse(data) : [];
  });
  
  useEffect(() => {
    localStorage.setItem("torneos", JSON.stringify(torneos));
  }, [torneos]);

  return (
    <AppRouter torneos={torneos} setTorneos={setTorneos} />
  );
}

export default App;