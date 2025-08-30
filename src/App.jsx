import React from "react";
import LandingPage from "./pages/LandingPage";
import GeneratePage from "./pages/GeneratePage";
import Header from "./components/Header";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/generate" element={<GeneratePage />} />
      </Routes>
    </div>
  );
};

export default App;
