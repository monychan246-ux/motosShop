
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./routes/Navbar";

import PRODUCT from "./Homepage/PRODUCT";
import Dealer from "./Homepage/Dealer";
import Services from "./Homepage/Services";
import SparePart from "./Homepage/SparePart";
import Login from "./Homepage/Login";

import HondaDream from "./ListProduct/HondaDream";
import HondaBeat from "./ListProduct/HondaBeat";
import HondaPcx from "./ListProduct/HondaPcx";
import HondaAdv from "./ListProduct/HondaAdv";
import HondaZoomerX from "./ListProduct/HondaZoomerX";
import HondaScoopy from "./ListProduct/HondaScoopy";

import ProductSpare from "./ListSparepart/ProductSpare";
import Kandal from "./Alllocation/Kandal";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Homepage */}
        <Route path="/" element={<PRODUCT />} />
        <Route path="/product" element={<PRODUCT />} />

        {/* Main pages */}
        <Route path="/services" element={<Services />} />
        <Route path="/Spare-part" element={<SparePart />} />
        <Route path="/product-spare" element={<ProductSpare />} />
        <Route path="/dealer" element={<Dealer />} />
        <Route path="/all" element={<Dealer />} />
        <Route path="/login" element={<Login />} />

        {/* Honda products */}
        <Route path="/honda-dream" element={<HondaDream />} />
        <Route path="/honda-beat" element={<HondaBeat />} />
        <Route path="/honda-pcx" element={<HondaPcx />} />
        <Route path="/honda-adv" element={<HondaAdv />} />
        <Route path="/honda-zoomerx" element={<HondaZoomerX />} />
        <Route path="/honda-scoopy" element={<HondaScoopy />} />

        {/* Locations */}
        <Route path="/kandal-province" element={<Kandal />} />

        {/* 404 - Page Not Found */}
        <Route
          path="*"
          element={
            <div className="p-10 text-center">
              <h1 className="text-3xl font-bold">
                404 - Page Not Found
              </h1>

              <p className="mt-3">
                Sorry, this page does not exist.
              </p>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
