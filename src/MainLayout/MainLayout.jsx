import React from "react";
import Navbar from "../components/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../components/Footer";
import { RingLoader } from "react-spinners";

const MainLayout = () => {
  const navigation = useNavigation();
  // console.log(navigation.state);
  return (
    <div>
      <Navbar />
      {navigation.state === "loading" ? (
        <div className="min-h-screen flex items-center justify-center">
          <RingLoader />
        </div>
      ) : (
        <main className="min-h-[calc(100vh-320px)] max-w-12/13 mx-auto mb-6">
          <Outlet />
        </main>
      )}

      <Footer />
    </div>
  );
};

export default MainLayout;
