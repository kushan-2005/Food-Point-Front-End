import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import ResponsiveAppBar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MakeOrder from "./pages/MakeOrder";
import Aboutus from "./pages/Aboutus";
import TrackOrder from "./pages/TrackOrder";
import BrowseCategory from "./pages/BrowseCategory";
import Payment from "./pages/Payment";



function UserLayout() {
  return (
    <>
      <ResponsiveAppBar />
      <Outlet />
      <Footer />
    </>
  );
}



function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* User Pages */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/makeorder" element={<MakeOrder />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/browse" element={<BrowseCategory />} />
          <Route path="/payment" element={<Payment />} />
        </Route>

        {/* Auth Pages */}
        <Route path="/mylogin" element={<Login />} />
        <Route path="/myregister" element={<Register />} />



      </Routes>
    </BrowserRouter>
  );
}

export default App;
