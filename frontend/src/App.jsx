import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import NetworkGraph from "./pages/NetworkGraph";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/graph" element={<NetworkGraph />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;