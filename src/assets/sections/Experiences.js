import styled, { keyframes } from "styled-components";
import { SectionDescription, SectionTitle } from "../../GlobalComponents";
import { Intersection } from "../../components/Intersection";

import { ReactComponent as SvgAdobe } from "../../assets/svg/logos/logoAdobe.svg";
import { ReactComponent as SvgBlender } from "../../assets/svg/logos/logoBlender.svg";
import { ReactComponent as SvgCss } from "../../assets/svg/logos/logoCss.svg";
import { ReactComponent as SvgFigma } from "../../assets/svg/logos/logoFigma.svg";
import { ReactComponent as SvgGit } from "../../assets/svg/logos/logoGit.svg";
import { ReactComponent as SvgHtml5 } from "../../assets/svg/logos/logoHtml5.svg";
import { ReactComponent as SvgNode } from "../../assets/svg/logos/logoNode.svg";
import { ReactComponent as SvgReact } from "../../assets/svg/logos/logoReact.svg";
import { ReactComponent as SvgSass } from "../../assets/svg/logos/logoSass.svg";
import { ReactComponent as SvgUml } from "../../assets/svg/logos/logoUml.svg";

const WindowWrapper = styled.section`
  width: 100%;
  height: 900px;

  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;
`;

const open = keyframes`
    0%{
      clip-path: inset(50% 0% 50% 0%);
    }
    50%{
      clip-path: inset(45% 0% 45% 0%);
    }
    100% {
      clip-path: inset(0% 0% 0% 0%);
    }
  `;

const Window = styled.div`
  width: 100vw;
  height: 100%;

  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;

  overflow-y: hidden;

  transform: skewY(-3deg);

  background-color: ${({ theme }) => theme.invertPgBg};
  color: ${({ theme }) => theme.invertText};

  will-change: background-color;
  transition: background-color 0.2s ease-in-out;

  -webkit-box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.4);
  -moz-box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.4);
  box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.4);

  clip-path: inset(50% 0% 50% 0%);
  &.onScreen {
    animation: ${open} 1.5s ease forwards;
  }
`;

const Content = styled.div`
  flex-shrink: 0;
  transform: skewY(3deg);
  width: 80vw;
  height: 100%;

  display: flex;
  flex-flow: column;
  align-items: flex-start;
  justify-content: flex-start;

  .title {
    margin-top: 10px;
  }
`;

const Info = styled.div`
  width: 100%;
  min-height: 10rem;

  display: flex;
  flex-flow: row;
  align-items: center;
  justify-content: space-between;

  margin: auto 0;

  aside {
    width: 45%;
    height: 100%;
  }
`;

const Left = styled.aside`
  display: flex;
  flex-flow: row;

  &.onScreen {
    div span span {
      max-width: 100%;
    }
    hr {
      max-height: 100%;
    }
  }

  > div {
    display: flex;
    flex-flow: column;

    font-size: 2.2rem;
    font-weight: 500;

    width: 100%;

    span span {
      max-width: 0%;
    }
  }
`;

const Division = styled.hr`
  width: 0.3rem;
  border-radius: 99px;
  height: 70%;
  background-color: #8d8d8d;
  margin: auto 0 auto auto;
  border: none;

  will-change: max-height;
  max-height: 0%;
  transition: max-height 2s ease 3s;
`;

const Bar = styled.span`
  width: 70%;
  height: 0.5rem;
  background-color: rgba(128, 128, 128, 0.5);
  border-radius: 99px;
  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: flex-start;

  span {
    height: 100%;
    width: ${({ $size }) => `${$size}%` || "100%"};
    background-color: ${({ theme }) => theme.invertText};
    border-radius: 99px;

    will-change: max-width;
    transition: max-width 2s ease-out 1.5s;
  }
`;

const Right = styled.aside`
  display: flex;
  flex-flow: column;

  &.onScreen div .icon {
    transform: translateY(0rem);
    opacity: 1;
    color: ${({ theme }) => theme.invertText};
  }

  div {
    display: flex;
    flex-flow: row wrap;
    align-items: center;
    justify-content: center;
    width: 100%;

    margin-bottom: 1rem;

    &:last-of-type .icon {
      width: 16%;
      margin: 0 1%;
    }
  }
`;

const Icon = styled.span`
  display: flex;
  flex-flow: column;

  align-items: center;
  justify-content: center;

  line-height: 1.5rem;
  font-size: 1.7rem;

  width: 20%;

  transform: translateY(2rem);
  opacity: 0;

  color: ${({ theme }) => theme.invertPgBg};

  transition: ${({ $delay }) =>
    `transform 0.3s ease-out ${3.7 + $delay}s, opacity 0.6s ease-out ${3.7 + $delay}s`};

  svg {
    width: 100%;
    height: auto;
    fill: ${({ theme }) => theme.pageBg};

    .html {
      fill: ${({ theme }) => theme.invertPgBg};
      opacity: 0.1;
    }
  }
`;

export function Experiences() {
  const [refWindow, windowVis] = Intersection({ threshold: 0.6 });

  return (
    <WindowWrapper ref={refWindow}>
      <Window className={`card ${windowVis ? "onScreen" : ""}`}>
        <Content>
          <SectionTitle className="title"> Expêriencias </SectionTitle>
          <SectionDescription
            style={{
              paddingRight: "20vw",
              textAlign: "left",
              fontWeight: "600",
            }}
          >
            <span>
              Planejamento e <br /> Execução
            </span>
          </SectionDescription>

          <Info>
            <Left className={`card ${windowVis ? "onScreen" : ""}`}>
              <div>
                <p>Front-End</p>
                <Bar $size={100} className="bar">
                  <span />
                </Bar>
                <p>Backend-End</p>
                <Bar $size={80} className="bar">
                  <span />
                </Bar>
                <p>Web</p>
                <Bar $size={100} className="bar">
                  <span />
                </Bar>
                <p>Mobile</p>
                <Bar $size={85} className="bar">
                  <span />
                </Bar>
                <p>Ui/Ux</p>
                <Bar $size={90} className="bar">
                  <span />
                </Bar>
              </div>
              <Division />
            </Left>
            <Right className={`card ${windowVis ? "onScreen" : ""}`}>
              <div>
                <Icon $delay={0.3} className="icon">
                  <SvgHtml5 height={150} />
                  HTML5
                </Icon>
                <Icon $delay={0.6} className="icon">
                  <SvgCss height={150} />
                  CSS3
                </Icon>
                <Icon $delay={0.9} className="icon">
                  <SvgReact height={150} />
                  React
                </Icon>
                <Icon $delay={1.2} className="icon">
                  <SvgNode height={150} />
                  Node
                </Icon>
                <Icon $delay={1.5} className="icon">
                  <SvgAdobe height={150} />
                  Pacote <br /> Adobe
                </Icon>
              </div>
              <div>
                <Icon $delay={1.8} className="icon">
                  <SvgSass height={120} />
                  SASS
                </Icon>
                <Icon $delay={2.1} className="icon">
                  <SvgGit height={120} />
                  Git
                </Icon>
                <Icon $delay={2.4} className="icon">
                  <SvgUml height={120} />
                  UML
                </Icon>
                <Icon $delay={2.7} className="icon">
                  <SvgFigma height={120} />
                  Figma
                </Icon>
                <Icon $delay={3} className="icon">
                  <SvgBlender height={120} />
                  Blender
                </Icon>
              </div>
            </Right>
          </Info>
        </Content>
      </Window>
    </WindowWrapper>
  );
}
