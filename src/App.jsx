import React, { Suspense, lazy } from "react";
import { Routes, Route, Link } from "react-router-dom";

// Eager load Home (small component)
import Home from "./pages/Home";

// Lazy load heavy pages
const About = lazy(() => import("./pages/About"));
const Products = lazy(() => import("./pages/Products"));

function App() {
  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <nav
        style={{
          display: "flex",
          gap: "1rem",
          padding: "1rem",
          borderBottom: "1px solid #ccc",
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
      </nav>

      {/* Suspense will show fallback while lazy components load */}
      <Suspense
        fallback={<div style={{ padding: "1rem" }}>Loading page...</div>}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
