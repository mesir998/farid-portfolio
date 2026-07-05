import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home"; // Nanti kita bikin

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route Utama dengan MainLayout */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />

          {/* Kalau nanti ada halaman lain, gampang ditambahin di sini */}
          {/* <Route path="projects" element={<Projects />} /> */}
          {/* <Route path="about" element={<About />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
