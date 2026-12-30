import styled, { keyframes } from "styled-components";
import { SectionTitle } from "../../GlobalComponents";

import { ReactComponent as SvgLogo } from "../../assets/svg/FooterInfo-RgLogo.svg";
import { ReactComponent as SvgLogoLight } from "../../assets/svg/FooterInfo-RgLogoLight.svg";

import { ReactComponent as SvgPhone } from "../../assets/svg/FooterInfo-Phone.svg";
import { ReactComponent as SvgMail } from "../../assets/svg/FooterInfo-Mail.svg";
import { ReactComponent as SvgPin } from "../../assets/svg/FooterInfo-Pin.svg";

import mapD from "../../assets/images/LocalMapDark.png";
import mapL from "../../assets/images/LocalMapLight.png";

import { Intersection } from "../../components/Intersection";

const WindowWrapper = styled.section`
  width: 100%;
  height: 960px;

  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: flex-start;

  overflow: hidden;
  padding-top: 3%;
  position: relative;
`;

const Window = styled.div`
  flex-shrink: 0;
  width: 100%;
  height: 110%;

  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;

  overflow: hidden;

  transform: skewY(-3deg);

  background-color: ${({ theme }) => theme.invertPgBg};
  color: ${({ theme }) => theme.invertText};

  will-change: background-color;
  transition: background-color 0.2s ease-in-out;

  -webkit-box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.4);
  -moz-box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.4);
  box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.4);
`;

const Content = styled.div`
  flex-shrink: 0;
  transform: skewY(3deg);
  width: 80vw;
  height: 100%;
  padding-bottom: 6%;

  display: flex;
  flex-flow: column;
  align-items: flex-start;
  justify-content: flex-start;

  .title {
    margin-top: 10px;
  }
`;

const Info = styled.div`
  margin-top: -5.5rem;
  display: flex;
  flex-flow: column;
  padding-left: 1.5rem;
  z-index: 1;
  height: 100%;

  &.anim {
    > div {
      transform: translateY(3rem);
      opacity: 0;
      transition:
        opacity 0.4s ease-out,
        transform 0.4s ease-out;

      &:nth-of-type(1) {
        transition-delay: 0.2s;
      }
      &:nth-of-type(2) {
        transition-delay: 0.4s;
      }
      &:nth-of-type(3) {
        transition-delay: 0.6s;
      }
      &:nth-of-type(4) {
        transition-delay: 0.8s;
      }
    }

    .note {
      opacity: 0;
      transition: opacity 1s ease-out 1.2s;
    }

    &.onScreen {
      > div {
        transform: translateY(0rem);
        opacity: 1;
      }
      .note {
        opacity: 1;
      }
    }
  }
`;

const Item = styled.div`
  display: flex;
  flex-flow: row;

  &:not(&:last-of-type) {
    margin-bottom: 2rem;
  }

  &.name {
    font-size: 2rem;
    line-height: 2.5rem;
    h3 {
      font-size: 3rem;
      line-height: 2.5rem;
      font-style: italic;
    }
  }

  font-size: 1.6rem;
  line-height: 2.3rem;
  h3 {
    font-size: 2.4rem;
    line-height: 2.3rem;
  }
`;

const Icon = styled.span`
  width: 5rem;
  height: 5rem;
  margin-right: 0.9rem;

  &.logo {
    width: 6.2rem;
    height: 6.2rem;
  }

  svg {
    height: 100%;
    width: auto;
    z-index: 1;
  }
`;

const Text = styled.span`
  display: flex;
  flex-flow: column;
  align-items: flex-start;
  justify-content: center;

  font-weight: 600;
  vertical-align: middle;
`;

const H3 = styled.h3`
  font-weight: 800;
  letter-spacing: -0.1rem;
  vertical-align: middle;
`;

const Note = styled.span`
  margin: auto 0 0 0;
  display: flex;
  flex-flow: column;
  align-items: flex-start;

  font-weight: 600;
  vertical-align: middle;
  font-size: 1.5rem;
  font-weight: 300;
  font-style: italic;
  line-height: 2.5rem;
`;

const H4 = styled.h4`
  font-size: 2.1rem;
  font-weight: 800;
  letter-spacing: -0.1rem;
  vertical-align: middle;
  font-style: normal;
`;

const pulse = keyframes`
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(3);
  }
`;

const parallaxMap = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.2) rotate(20deg) translate(21rem, -50rem);
  }
  50% {
    opacity: 0.1;
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(31deg) translate(21rem, -30rem);
  }
`;

const Map = styled.div`
  pointer-events: none;
  position: absolute;
  top: 0;
  right: 0;

  height: 83rem;

  z-index: 1;

  transform: rotate(31deg) translate(21rem, -30rem);
  will-change: transform opacity;

  animation: ${parallaxMap} linear both;
  animation-timeline: scroll(root);
  animation-range: cover 88% cover 100%;

  display: flex;

  image {
    height: 100%;
    width: auto;
  }

  > span {
    width: 1rem;
    height: 1rem;
    background-color: ${({ theme }) => theme.highLight};
    position: absolute;
    top: 63.7%;
    left: 50.7%;
    transform: translate(-50%, -50%);
    border-radius: 99px;
    display: flex;

    span {
      width: 100%;
      height: 100%;
      background-color: ${({ theme }) => theme.highLight};
      border-radius: 99px;

      animation: ${pulse} 1.5s ease-in-out infinite;
    }
  }
`;

export function Contact({ id, theme }) {
  const [refInfo, infoVis] = Intersection({ threshold: 0.8 });

  return (
    <WindowWrapper id={id}>
      <Window>
        <Map>
          <img
            src={theme.mode === "light" ? mapL : mapD}
            alt="mapa"
            aria-hidden
          />
          <span>
            <span />
          </span>
        </Map>

        <Content>
          <SectionTitle className="title"> Contato </SectionTitle>

          <Info ref={refInfo} className={`anim ${infoVis ? "onScreen" : ""}`}>
            <Item className="name">
              <Icon className="logo icon">
                {theme.mode === "light" ? (
                  <SvgLogoLight height={10} />
                ) : (
                  <SvgLogo height={10} />
                )}
              </Icon>
              <Text className="text">
                <H3>Rodrigo Galvão Teste 1</H3>
                Desenvolvedor & Designer
              </Text>
            </Item>

            <Item>
              <Icon className="icon">
                <SvgPhone height={10} />
              </Icon>
              <Text className="text">
                Telefone:
                <H3>(34) 9 9968-3135</H3>
              </Text>
            </Item>

            <Item>
              <Icon className="icon">
                <SvgMail height={10} />
              </Icon>
              <Text className="text">
                E-Mail:
                <H3>rodrigogallvao@gmail.com</H3>
              </Text>
            </Item>

            <Item>
              <Icon className="icon">
                <SvgPin height={10} />
              </Icon>
              <Text className="text">
                Atualmente em:
                <H3>Minas Gerais, Brasil</H3>
              </Text>
            </Item>

            <Note className="note">
              <H4>Obrigado por chegar até aqui.</H4>©2026 Rodrigo Galvão Barbosa
            </Note>
          </Info>
        </Content>
      </Window>
    </WindowWrapper>
  );
}
