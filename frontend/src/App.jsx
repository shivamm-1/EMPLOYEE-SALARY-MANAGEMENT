import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import SalaryDetailPage from "./pages/SalaryDetailPage";
import ReportPage from "./pages/ReportPage";
import { Toaster } from "react-hot-toast";
const App = () => {
  return (
    <div className="App">
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/salary/:id" element={<SalaryDetailPage />} />
      </Routes>
    </div>
  );
};

export default App;
