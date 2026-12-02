import { createBrowserRouter, Navigate } from "react-router-dom";
import Index from "@/pages/index/Index";
import Resume from "@/pages/resume/Resume";

// 라우트 설정을 객체 배열로 정의 (최신 권장 방식)
export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Index />,
    },
    {
      path: "/career",
      element: <Index />,
    },
    {
      path: "/resume",
      element: <Resume />,
    },
    {
      path: "*",
      element: <Navigate to="/" replace />,
    },
  ],
  {
    future: {
      v7_startTransition: true,
    },
  }
);
