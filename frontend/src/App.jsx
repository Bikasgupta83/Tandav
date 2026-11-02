import { Route, Routes } from "react-router-dom";
import TemplateEditor from "./Editor/TemplateEditor";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import WebsitePreview from "./Editor/WebsitePreview";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard"; // 1. Import your Dashboard component

export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/editor" element={<TemplateEditor />} />
        <Route path="/dashboard" element={<Dashboard />} /> {/* 2. Add this route */}
        <Route path="/store/:id/*" element={<WebsitePreview />} />
      </Routes>
    </div>
  );
}