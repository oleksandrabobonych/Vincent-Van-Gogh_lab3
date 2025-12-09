import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/Home/HomePage";
import LoginPage from "../pages/Auth/LoginPage";
import RegisterPage from "../pages/Auth/RegisterPage";
import TimelinePage from "../pages/Timeline/TimelinePage";
import GalleryPage from "../pages/Gallery/GalleryPage";
import DetailsPage from "../pages/Details/DetailsPage";
import QuizPage from "../pages/Quiz/QuizPage";

const Routing = () =>{
    return(
     <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/details" element={<DetailsPage />} />
        <Route path="/quiz" element={<QuizPage />} />
      </Routes>
    )
}
export default Routing;