import { HomeCard } from "../../components/HomeCard";
import { ThemeToogleButton } from "../../components/ToogleTheme";
import {
  CardFooter,
  CardNavbar,
  Function,
  Name,
  NameCard,
  Section,
} from "../../GlobalComponents";
import { ScrollIcon } from "../../components/ScrollIcon";

import { ReactComponent as IconBh } from "../../assets/svg/Behance.svg";
import { ReactComponent as IconIn } from "../../assets/svg/Linkedin.svg";

export function Home({ theme, onToggleTheme, showScrollIcon }) {
  return (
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
            OnClick={onToggleTheme}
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

        <ScrollIcon show={showScrollIcon} />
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
  );
}
