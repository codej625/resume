import { useEffect, useRef } from "react";
import { Box } from "@mui/material";
import Header from "@/pages/index/Header";
import ResumeMain from "@/pages/resume/ResumeMain";
import { pageTitle, resumeHeaderTitle } from "@/assets/js/data";
import "@/assets/css/common.css";

function useHiddenCornerTrigger(onTrigger: () => void) {
  const clickCountRef = useRef(0);
  const resetTimerRef = useRef<number | null>(null);

  return () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }

    clickCountRef.current += 1;

    if (clickCountRef.current >= 5) {
      clickCountRef.current = 0;
      resetTimerRef.current = null;
      onTrigger();
      return;
    }

    resetTimerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
      resetTimerRef.current = null;
    }, 2000);
  };
}

const hiddenCornerButtonSx = {
  position: "fixed",
  left: 0,
  width: 64,
  height: 64,
  p: 0,
  m: 0,
  border: 0,
  bgcolor: "transparent",
  opacity: 0,
  cursor: "default",
  zIndex: 9999,
  "@media print": {
    display: "none",
  },
} as const;

export default function Resume() {
  useEffect(() => {
    document.title = `${pageTitle} - ${resumeHeaderTitle}`;
  }, []);

  const handleHiddenCornerClick = useHiddenCornerTrigger(() => {
    window.addEventListener(
      "afterprint",
      () => {
        document.title = "";
      },
      { once: true }
    );
    window.print();
  });

  return (
    <>
      <Box
        component="button"
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={handleHiddenCornerClick}
        sx={{ ...hiddenCornerButtonSx, top: 0 }}
      />
      <Header title={resumeHeaderTitle} />
      <ResumeMain />
    </>
  );
}
