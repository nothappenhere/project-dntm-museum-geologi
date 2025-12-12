import { BrowserRouter, Route, Routes } from "react-router";
import "./assets/App.css"

import { HomePage } from "./pages/HomePage";
import { IgneousRockPage } from "./pages/IgneousRockPage";
import { SedimentaryRockPage } from "./pages/SedimentaryRockPage";
import { MetamorphicRockPage } from "./pages/MetamorphicRockPage";
import { MeteoritPage } from "./pages/MeteoritPage";
import { MineralPage } from "./pages/MineralPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/igneous-rock" element={<IgneousRockPage />} />
        <Route path="/sedimentary-rock" element={<SedimentaryRockPage />} />
        <Route path="/metamorphic-rock" element={<MetamorphicRockPage />} />
        <Route path="/meteorit" element={<MeteoritPage />} />
        <Route path="/mineral" element={<MineralPage />} />
      </Routes>
    </BrowserRouter>
  );
}