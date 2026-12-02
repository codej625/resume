import { useEffect } from "react";
import HiddenCornerTriggers from "@/components/HiddenCornerTriggers";
import Header from "@/pages/index/Header";
// import Footer from "@/pages/index/Footer";
import Main from "@/pages/index/Main";
import { pageTitle } from "@/assets/js/data";
import "@/assets/css/common.css";

export default function Index() {
  useEffect(() => {
    document.title = pageTitle;
  }, []);

  return (
    <>
      <HiddenCornerTriggers switchTo="/resume" />
      <Header />
      <Main />
      {/* <Footer /> */}
    </>
  );
}
