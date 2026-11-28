

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import SearchResults from "./pages/SearchResults";

// Import your existing pages here
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />

        {/* Keep your other existing routes here */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
