import type { FC } from "react";
import { Route, Routes } from "react-router-dom";
import { AboutPage, DashboardPage, HomePage } from "./pages";

const AppRouter: FC = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
};

export default AppRouter;
