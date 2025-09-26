import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./Pages/HomePage";
import MainPage from "./Pages/MainPage";

import IgneousImagePage from "./components/rock-page/IgneousRock/IgneousImagePage";
import SedimentaryImagePage from "./components/rock-page/SedimentaryRock/SedimentaryImagePage";
import MetamorphicImagePage from "./components/rock-page/MetamorphicRock/MetamorphicImagePage";
import RockDetailRoute from "./Pages/RockDetailRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/main" element={<MainPage />} />

        <Route path="/igneous-rock">
          <Route index element={<IgneousImagePage />} />
          <Route
            path=":rockName"
            element={<RockDetailRoute rockType="igneous" />}
          />
        </Route>

        <Route path="/sedimentary-rock">
          <Route index element={<SedimentaryImagePage />} />
          <Route
            path=":rockName"
            element={<RockDetailRoute rockType="sedimentary" />}
          />
        </Route>

        <Route path="/metamorphic-rock">
          <Route index element={<MetamorphicImagePage />} />
          <Route
            path=":rockName"
            element={<RockDetailRoute rockType="metamorphic" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
