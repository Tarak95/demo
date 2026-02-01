import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LoginPage from "./LoginPage/LoginPage";
import HeaderArea from "./HeaderArea/HeaderArea";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          {/* Default route */}
          <Route path="/" element={<LoginPage />} />

          {/* Login Page */}
          <Route path="/login" element={<LoginPage />} />

          {/* Header Area */}
          <Route path="/header" element={<HeaderArea />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
