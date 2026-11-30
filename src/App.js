import styled, { ThemeProvider } from "styled-components";
import {
  Function,
  Name,
  NameCard,
  Section,
  Wrapper,
  ProgressionBar,
  CardNavbar,
  CardFooter,
} from "./styledComponents";

import sketchImg from "./assets/sketch/Screen1.png";
import { useEffect, useState } from "react";
import { darkTheme, lightTheme } from "./theme";
import { HomeCard } from "./components/HomeCard";
import { ThemeToogleButton } from "./components/ToogleTheme";
import { ScrollIcon } from "./components/ScrollIcon";

import { ReactComponent as IconBh } from "./assets/svg/Behance.svg";
import { ReactComponent as IconIn } from "./assets/svg/Linkedin.svg";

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
  const [skVis, setSkVis] = useState(false);
  const [showScrollIcon, setShowScrollIcon] = useState(true);

  const Sketch = styled.img`
    border: 1px solid red;
    width: 100vw;
    height: 100vh;
    position: absolute;
    object-fit: contain;
    left: 0;
    top: ${({ $section }) => $section * 100}vh;
    z-index: 9999;
    pointer-events: none;
    opacity: ${skVis ? 0.5 : 0};
  `;

  const SketchVisible = styled.button`
    position: fixed;
    bottom: 10px;
    left: 10%;
    width: 20px;
    height: 10px;
    z-index: 99999;
  `;

  const [theme, setTheme] = useState(getInitialTheme);

  const handleToggleTheme = () => {
    localStorage.setItem(
      "theme-mode",
      theme.mode === "light" ? "dark" : "light",
    );
    setTheme((prev) => (prev.mode === "light" ? darkTheme : lightTheme));
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prevRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const onScroll = () => {
      setShowScrollIcon(window.scrollY < 500);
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
      <Wrapper className="App">
        <ProgressionBar />

        <Sketch $section={0} src={sketchImg} alt="Rascunho da tela 1" />
        <SketchVisible
          value={skVis}
          onClick={() => setSkVis((prev) => !prev)}
        />

        <Section>
          <HomeCard>
            <CardNavbar>
              <span>
                <button>Sobre Mim</button>
                <button>Projetos</button>
                <button>Contato</button>
              </span>
              <ThemeToogleButton
                active={theme.mode === "light"}
                height="30px"
                OnClick={handleToggleTheme}
              />
            </CardNavbar>

            <CardFooter>
              <a
                href="https://www.behance.net/rodrigogalvo1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBh height={58.6} />
              </a>
              <a
                href="https://www.linkedin.com/in/rodrigogallvao/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconIn height={58.6} />
              </a>
            </CardFooter>

            {showScrollIcon && <ScrollIcon />}
          </HomeCard>

          <NameCard>
            <Name>
              <text>Rodrigo Galvão B.</text>
            </Name>
            <Function>
              <text>Designer & Developer</text>
            </Function>
          </NameCard>
        </Section>

        <Section></Section>
        <Section></Section>
        <Section></Section>
        <Section></Section>
        <Section></Section>
      </Wrapper>
    </ThemeProvider>
  );
}

export default App;
