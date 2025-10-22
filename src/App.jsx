import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home/HomePage";
import TimelinePage from "./pages/Timeline/TimelinePage";
import GalleryPage from "./pages/Gallery/GalleryPage";
import LoginPage from "./pages/Auth/LoginPage";
import DetailsPage from "./pages/Details/DetailsPage";
import QuizPage from "./pages/Quiz/QuizPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/details" element={<DetailsPage />} />
        <Route path="/details" element={<DetailsPage />} />
        <Route path="/quiz" element={<QuizPage />} />
      </Routes>
    </Router>
  );
}

export default App;
