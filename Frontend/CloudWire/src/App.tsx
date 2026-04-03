import { Route, Routes, Navigate } from "react-router";
import LoginPage from "@/pages/LoginPage";
import MainPage from "@/pages/MainPage";
import DocumentationPage from "@/pages/DocumentationPage";
import MeasurementPage from "@/pages/MeasurementPage";
import ContractorsPage from "@/pages/ContractorsPage";
import Layout from "./components/layout/layout";
import SettingsPage from "./pages/SettingsPage";
import useAuthStore from "@/store/useAuthStore";
import ProjectPage from "./pages/ProjectPage";
import RoomPage from "./pages/PagesforRoom/RoomPage";
import NestPage from "./pages/NestPage";

function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />}
      />
      <Route
        element={
          // isAuthenticated ? <Layout /> : <Navigate to="/login" replace />
          isAuthenticated ? <Navigate to="/login" replace /> : <Layout />
        }
      >
        <Route path="/" element={<MainPage />} />
        <Route path="/measurement" element={<MeasurementPage />} />
        <Route path="/documentation" element={<DocumentationPage />} />
        <Route path="/contractors" element={<ContractorsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/project" element={<ProjectPage />} />
        <Route path="/room" element={<RoomPage />} />
        <Route path="/nest" element={<NestPage />} />
      </Route>
    </Routes>
  );
}

export default App;
