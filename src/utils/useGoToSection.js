import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/** Scrolls to a homepage section, opening the homepage first when on another page. */
export const useGoToSection = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return useCallback((id) => {
    const scroll = () => document.getElementById(id)?.scrollIntoView();
    if (pathname === "/") {
      scroll();
    } else {
      navigate("/");
      setTimeout(scroll, 150);
    }
  }, [pathname, navigate]);
};
