import React from "react";
import Header from "../Components/Header";
import { Outlet, useNavigation } from "react-router";
import Footer from "../Components/Footer";
import Loading from "../Components/Loading";

const RootLayout = () => {
  const { state } = useNavigation();
  console.log(state);

  return (
    <div className="max-w-7xl mx-auto">
      <Header></Header>

      <main className="min-h-[70vh]">
        <section>
          {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
        </section>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default RootLayout;
