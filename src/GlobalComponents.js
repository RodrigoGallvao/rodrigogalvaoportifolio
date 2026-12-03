import styled, { keyframes } from "styled-components";
import { ReactComponent as IconCircle } from "./assets/svg/RGLine.svg";

import logoBlueprint from "./assets/images/logoblueprintCut2.png";

export const AppWrapper = styled.div`
  background-color: ${({ theme }) => theme.pageBg};
  transition: background-color 0.5s ease-in-out;

  display: flex;
  flex-flow: column;

  ::selection {
    background-color: ${({ theme }) => theme.textSelection};
    color: #141414;
  }
`;

export const Section = styled.section`
  width: 100vw;
  height: 960px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  margin-bottom: 10rem;
  &:last-of-type {
    margin-bottom: 0px;
  }

  color: ${({ theme }) => theme.text};

  &.aboutMe {
    background-image: url(${logoBlueprint});
    background-size: auto 100%;
    background-repeat: no-repeat;
    background-position: center right;
  }
`;

export const SectionWrapper = styled.div`
  width: 85vw;
  height: 100%;
  display: flex;
  flex-flow: column;
  align-items: flex-start;
  justify-content: flex-start;

  //border: 1px solid red;
`;

const collapse = keyframes`
  to {
    opacity: 1;
    //font-size: 1.8rem;
    height: 60px;
  }
`;

export const NavBar = styled.nav`
  position: fixed;
  z-index: 2;
  top: 0;
  width: 100%;
  height: 0px;

  display: flex;
  flex-flow: row;
  align-items: center;
  justify-content: center;

  opacity: 0;
  font-size: 1.8rem;
  background-color: ${({ theme }) => theme.pageBg};
  transition: background-color 0.5s ease-in-out;

  animation: ${collapse} linear both;
  animation-timeline: scroll();
  animation-range: 10vh 20vh;

  > div {
    width: 79vw;
    display: flex;
    flex-flow: row;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;

    > span {
      display: flex;
      flex-flow: row;
      gap: 3.5rem;

      > button {
        background: none;
        color: ${({ theme }) => theme.text};
        font-weight: 500;
        padding: 0.45rem 0;
      }
    }
  }
`;

const fill = keyframes`
  0% {
    opacity: 0;
    stroke-dashoffset: 1370;
  }
  10% {
    opacity: 1;
  }
  100% {
    opacity: 1;
    stroke-dashoffset: 0;
  }
`;

const ProgressionBarStyle = styled.span`
  position: fixed;
  right: 0.4rem;
  bottom: 0.5rem;
  z-index: 3;

  svg {
    stroke-dasharray: 1370;
    stroke-dashoffset: 1370;
    pointer-events: none;
    stroke: ${({ theme }) => theme.invertPgBg};

    animation: ${fill} linear;
    animation-timeline: scroll();
  }
`;

export function ProgressionBar() {
  return (
    <ProgressionBarStyle>
      <IconCircle height={50} />
    </ProgressionBarStyle>
  );
}

export const NameCard = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding-bottom: 2rem;
  width: fit-content;
  height: fit-content;
`;

const nameAppear = keyframes`
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
`;

export const Name = styled.div`
  font-family: "Story Script", cursive, sans-serif;
  font-size: 8.55rem;
  text-align: center;
  color: ${({ theme }) => theme.text};
  overflow: hidden;
  letter-spacing: -3px;
  padding: 0 1rem;
  margin-bottom: -13px;
  text-box-trim: none;
  text-box-edge: auto;

  text {
    transform: translateY(100%);
    display: inline-block;
    animation: ${nameAppear} 0.8s ease-out forwards 0.5s;
  }
`;

export const Function = styled.div`
  font-size: 2rem;
  font-weight: 100;
  text-align: center;
  color: ${({ theme }) => theme.text};
  overflow: hidden;
  letter-spacing: 0.8rem;
  padding: 0 1rem;
  text-box-trim: none;
  text-box-edge: auto;

  text {
    transform: translateY(100%);
    display: inline-block;
    animation: ${nameAppear} 0.4s ease-out forwards 1s;
  }
`;

export const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

export const CardNavbar = styled.nav`
  width: 100%;
  display: flex;
  flex-flow: row;
  align-items: flex-start;
  justify-content: space-between;

  > span {
    display: flex;
    flex-flow: row;
    gap: 3.5rem;

    > button {
      background: none;
      color: ${({ theme }) => theme.text};
      font-size: 1.8rem;
      font-weight: 500;
      padding: 0.45rem 0;

      opacity: 0;
      animation: ${fadeIn} 1s ease forwards 2.8s;

      &::after {
        content: "";
        display: block;
        border-bottom: 3px solid ${({ theme }) => theme.text};
        width: 100%;
        max-width: 0%;
        transition: max-width 0.3s ease-in-out;
      }

      &:hover {
        &::after {
          max-width: 100%;
        }
      }

      &:active {
        padding: 8px 0 0;
        line-height: 2.2rem;
      }
    }
  }
`;

export const CardFooter = styled.div`
  display: flex;
  flex-flow: row-reverse;

  width: 100%;
  height: 8%;

  align-items: flex-end;
  justify-content: flex-start;
  gap: 1rem;

  a {
    cursor: pointer;
    opacity: 0;
    animation: ${fadeIn} 1s ease forwards 2.8s;

    background-color: transparent;
    padding: 0;
    height: 100%;

    transition: transform 0.2s ease;

    svg {
      height: 100%;
      fill: ${({ theme }) => theme.text};
      opacity: 0.15;
      transition: opacity 0.3s ease;
    }

    &:hover {
      transform: scale(1.2);
      svg {
        opacity: 0.8;
      }
    }

    &:active {
      transform: scale(0.9);
      svg {
        opacity: 0.8;
      }
    }
  }
`;

const moveRight = keyframes`
  0%, 10% {
    transform: translateX(-13rem);
    opacity: 0;
  }
  70% {
    opacity: 0.1;
    transform: translateX(1rem);
  }
  90%, 100% {
    opacity: 0;
    transform: translateX(4rem);
  }
`;

export const SectionTitle = styled.span`
  font-weight: 900;
  text-transform: uppercase;
  font-style: italic;
  margin-top: 90px;
  margin-left: 10px;
  font-size: 13rem;

  opacity: 0;

  animation: ${moveRight} both;
  animation-timeline: view();
`;

export const SectionDescription = styled.span`
  width: 100%;
  text-align: right;
  padding: 0 10rem;
  font-size: 5.1rem;
  font-weight: 800;
  margin-top: -8.5rem;
  line-height: 5rem;
`;

export const Text = styled.span`
  width: 54%;
  margin-left: 7px;
  margin-top: 45px;
  font-size: 1.78rem;
  line-height: 2.5rem;
`;
