import { Route, Routes } from "react-router";
import LoginPage from "@/pages/LoginPage";
import MainPage from "@/pages/MainPage";
import DocumentationPage from "@/pages/DocumentationPage";
import MeasurementPage from "@/pages/MeasurementPage";
import ContractorsPage from "@/pages/ContractorsPage";
import Layout from "./components/layout/layout";
import SettingsPage from "./pages/SettingsPage";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<Layout />}>
        <Route path="/" element={<MainPage />} />
        <Route path="/measurement" element={<MeasurementPage />} />
        <Route path="/documentation" element={<DocumentationPage />} />
        <Route path="/contractors" element={<ContractorsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
