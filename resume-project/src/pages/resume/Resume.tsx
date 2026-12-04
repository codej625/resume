import { useEffect } from "react";
import HiddenCornerTriggers from "@/components/HiddenCornerTriggers";
import Header from "@/pages/index/Header";
import ResumeMain from "@/pages/resume/ResumeMain";
import { pageTitle, resumeHeaderTitle } from "@/assets/js/data";
import "@/assets/css/common.css";

export default function Resume() {
  useEffect(() => {
    document.title = `${pageTitle} - ${resumeHeaderTitle}`;
  }, []);

  return (
    <>
      <HiddenCornerTriggers switchTo="/career" />
      <Header title={resumeHeaderTitle} />
      <ResumeMain />
    </>
  );
}
