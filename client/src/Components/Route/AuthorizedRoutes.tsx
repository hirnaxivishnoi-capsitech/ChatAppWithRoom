import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../Dashboard/MainLayout";

const AuthorizedRoutes = () => {
  return (
    <Routes>
      <Route path="/chat" element={<MainLayout />} />
      <Route path="*" element={<Navigate to="/chat" />} />
    </Routes>
  );
};

export default AuthorizedRoutes;
