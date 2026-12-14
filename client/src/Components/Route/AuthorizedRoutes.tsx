import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../Dashboard/MainLayout";
import PublicPage from "../PublicPage";
import { publicPages } from "../PublicPageRoutes";

const AuthorizedRoutes = () => {
  return (
    <Routes>
      {publicPages.map((page) => (
        <Route
          key={page.path}
          path={page.path}
          element={
            <PublicPage
              page={page.id}
              articleSectionIndex={page.articleSectionIndex}
            />
          }
        />
      ))}
      <Route path="/chat" element={<MainLayout />} />
      <Route path="*" element={<Navigate to="/chat" />} />
    </Routes>
  );
};

export default AuthorizedRoutes;
