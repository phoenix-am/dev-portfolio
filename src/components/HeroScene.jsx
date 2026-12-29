import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";

/** The 3D scene beside the headline. Its code loads after the words are on screen. */
const HeroScene = ({ onFail }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const host = useRef(null);
  const scene = useRef(null);
  const dark = useRef(isDark);
  const [ready, setReady] = useState(false);
  const [isPage, setIsPage] = useState(true);

  useEffect(() => {
    let active = true;
    import("../utils/heroScene")
      .then(({ startHeroScene }) => {
        if (!active) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        scene.current = startHeroScene(host.current, { dark: dark.current, still });
        setReady(true);
      })
      .catch((err) => {
        console.error("The 3D scene could not start:", err);
        if (active) onFail();
      });
    return () => {
      active = false;
      scene.current?.stop();
      scene.current = null;
    };
  }, [onFail]);

  useEffect(() => {
    dark.current = isDark;
    scene.current?.setDark(isDark);
  }, [isDark]);

  const switchTo = () => {
    scene.current?.write(!isPage);
    setIsPage(!isPage);
  };

  return (
    <div className="flex flex-col h-[380px] sm:h-[460px] lg:h-full lg:min-h-[500px]">
      <div
        ref={host}
        aria-hidden="true"
        className={`relative flex-1 min-h-0 lg:-mr-8 lg:-mt-10 [&>canvas]:absolute [&>canvas]:inset-0 transition-opacity duration-300 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
      <button
        type="button"
        onClick={switchTo}
        className={`link self-center text-sm ${ready ? "" : "invisible"}`}
      >
        {isPage ? "Build it again" : "Write it down"}
      </button>
    </div>
  );
};

HeroScene.propTypes = { onFail: PropTypes.func.isRequired };

export default HeroScene;
