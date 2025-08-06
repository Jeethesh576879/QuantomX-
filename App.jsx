import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import TokenDetails from "./pages/TokenDetails";
import Header from "./components/Header";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/token/:tokenId" element={<TokenDetails />} />
      </Routes>
    </Router>
  );
}

export default App;