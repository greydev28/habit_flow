import { Route, Routes } from "react-router-dom";

import HomePage from "./pages/HomePage";
import SignUpPage from "./pages/SignUpPage";
import Login from "./pages/LoginPage";
import PasswordRecoveryPage from "./pages/PasswordRecoveryPage";
import DashboardPage from "./pages/DashboardPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/SignUpPage" element={<SignUpPage />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/PasswordRecovery" element={<PasswordRecoveryPage />} />
      <Route path="/DashboardPage" element={<DashboardPage />} />
    </Routes>
  );
}
