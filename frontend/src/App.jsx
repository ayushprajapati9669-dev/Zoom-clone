import LandingPage from "./pages/LandingPage.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx";
import { BrowserRouter, Routes, Route } from "react-router"; // Fixed: Removed unused Router
import "./App.css";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import VideoMeet from "./pages/VideoMeet.jsx"; // Fixed: Import VideoMeet component
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Fixed: Pass your actual component to the element prop */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/:url" element={<VideoMeet />} />{" "}
          {/* Fixed: Add route for VideoMeet */}
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
