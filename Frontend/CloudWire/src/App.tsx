import { Route, Routes } from "react-router";
import LoginPage from "@/pages/LoginPage";
import HomePage from "@/pages/HomePage";
import Layout from "./components/layout/layout";
import Testpage from "./pages/testpage";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/testpage" element={<Testpage />} />
      </Route>
    </Routes>
  );
}

export default App;
