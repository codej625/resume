import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";

function useHiddenCornerTrigger(onTrigger: () => void) {
  const clickCountRef = useRef(0);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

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
  width: 64,
  height: 64,
  p: 0,
  m: 0,
  border: 0,
  bgcolor: "transparent",
  opacity: 0,
  cursor: "default",
  zIndex: 9999,
  display: "none",
  "@media (min-width: 1280px)": {
    display: "block",
  },
  "@media print": {
    display: "none",
  },
} as const;

export default function HiddenCornerTriggers({
  switchTo,
}: {
  switchTo: string;
}) {
  const navigate = useNavigate();

  const handleTopLeftClick = useHiddenCornerTrigger(() => {
    window.addEventListener(
      "afterprint",
      () => {
        document.title = "";
      },
      { once: true }
    );
    window.print();
  });

  const handleBottomLeftClick = useHiddenCornerTrigger(() => {
    window.open("https://web.archive.org/", "_blank", "noopener,noreferrer");
  });

  const handleTopRightClick = useHiddenCornerTrigger(() => {
    navigate(switchTo);
    window.scrollTo(0, 0);
  });

  return (
    <>
      <Box
        component="button"
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={handleTopLeftClick}
        sx={{ ...hiddenCornerButtonSx, top: 0, left: 0 }}
      />
      <Box
        component="button"
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={handleBottomLeftClick}
        sx={{ ...hiddenCornerButtonSx, bottom: 0, left: 0 }}
      />
      <Box
        component="button"
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={handleTopRightClick}
        sx={{ ...hiddenCornerButtonSx, top: 0, right: 0 }}
      />
    </>
  );
}
