import { Route, Routes } from "react-router";
import LoginPage from "@/pages/LoginPage";
import MainPage from "@/pages/MainPage";
import DocumentationPage from "@/pages/DocumentationPage";
import MeasurementPage from "@/pages/MeasurementPage";
import Layout from "./components/layout/layout";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<Layout />}>
        <Route path="/" element={<MainPage />} />
        <Route path="/measurement" element={<MeasurementPage />} />
        <Route path="/documentation" element={<DocumentationPage />} />
      </Route>
    </Routes>
  );
}

export default App;
