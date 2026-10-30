import { Route, Routes } from "react-router-dom";
import TemplateEditor from "./Editor/TemplateEditor";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/editor" element={<TemplateEditor />} />
      </Routes>
    </div>
  );
}