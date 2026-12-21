import { ThemeProvider } from "styled-components";
import { AppWrapper, ProgressionBar, NavBar } from "./GlobalComponents";

import { useEffect, useState } from "react";
import { darkTheme, lightTheme } from "./theme";
import { ThemeToogleButton } from "./components/ToogleTheme";
import { Home } from "./assets/sections/Home";
import { AboutMe } from "./assets/sections/AboutMe";
import { Experiences } from "./assets/sections/Experiences";
import { Projects } from "./assets/sections/Projects";
import { Contact } from "./assets/sections/Contact";

function getInitialTheme() {
  if (typeof window === "undefined") return lightTheme;
  const saved = localStorage.getItem("theme-mode");
  console.log(saved);
  if (saved === "light") return lightTheme;
  if (saved === "dark") return darkTheme;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  console.log(prefersDark);
  return prefersDark ? darkTheme : lightTheme;
}

function App() {
  const [showScrollIcon, setShowScrollIcon] = useState(true);
  const [hideGoUp, setHideGoUp] = useState(false);

  const [theme, setTheme] = useState(getInitialTheme);

  const handleToggleTheme = () => {
    localStorage.setItem(
      "theme-mode",
      theme.mode === "light" ? "dark" : "light",
    );
    setTheme((prev) => (prev.mode === "light" ? darkTheme : lightTheme));
  };

  const scrollToTop = async () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });

    setHideGoUp(true);
    await new Promise((i) => setTimeout(i, 3000));
    setHideGoUp(false);
  };

  useEffect(() => {
    const prevRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const onScroll = () => {
      setShowScrollIcon(window.scrollY < 300);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.history.scrollRestoration = prevRestoration;
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <AppWrapper className="App">
        <NavBar className="fixed">
          <div className="container">
            <span className="links">
              <button>Sobre Mim</button>
              <button>Projetos</button>
              <button>Contato</button>
            </span>
            <ThemeToogleButton
              active={theme.mode === "light"}
              height="30px"
              OnClick={handleToggleTheme}
            />
          </div>
        </NavBar>

        <ProgressionBar
          OnClick={() => scrollToTop()}
          Active={!hideGoUp && !showScrollIcon}
        />

        <Home
          theme={theme}
          onToggleTheme={handleToggleTheme}
          showScrollIcon={showScrollIcon}
        />

        <AboutMe />

        <Experiences />

        <Projects />

        <Contact />
      </AppWrapper>
    </ThemeProvider>
  );
}

export default App;
