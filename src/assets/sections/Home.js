import { HomeCard } from "../../components/HomeCard";
import { ThemeToogleButton } from "../../components/ToogleTheme";
import {
  CardFooter,
  CardNavbar,
  Function,
  Name,
  NameCard,
  NavBar,
  Section,
} from "../../GlobalComponents";
import { ScrollIcon } from "../../components/ScrollIcon";

import { ReactComponent as IconBh } from "../../assets/svg/Behance.svg";
import { ReactComponent as IconIn } from "../../assets/svg/Linkedin.svg";

export function Home({ theme, onToggleTheme, showScrollIcon }) {
  return (
    <Section>
      <HomeCard>
        <NavBar className="card">
          <div className="container">
            <span className="links">
              <button>Sobre Mim</button>
              <button>Projetos</button>
              <button>Contato</button>
            </span>
            <ThemeToogleButton
              active={theme.mode === "light"}
              height="30px"
              OnClick={onToggleTheme}
            />
          </div>
        </NavBar>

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

          <ScrollIcon show={showScrollIcon} />
        </CardFooter>
      </HomeCard>

      <NameCard>
        <Name>
          <span>Rodrigo Galvão B.</span>
        </Name>
        <Function>
          <span>Designer & Developer</span>
        </Function>
      </NameCard>
    </Section>
  );
}
