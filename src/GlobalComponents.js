import styled, { keyframes } from "styled-components";
import { ReactComponent as IconCircle } from "./assets/svg/RGLine.svg";

export const AppWrapper = styled.div`
  background-color: ${({ theme }) => theme.pageBg};

  will-change: background-color;
  transition: background-color 0.5s ease-in-out;

  display: flex;
  flex-flow: column;

  ::selection {
    background-color: ${({ theme }) => theme.highLight};
    color: #141414;
  }

  @media (prefers-reduced-motion: no-preference) {
    scroll-behavior: smooth;
  }
`;

export const Section = styled.section`
  width: 100vw;
  min-height: 960px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  margin-bottom: 15rem;
  &:first-of-type {
    margin-bottom: 5rem;
  }
  &:last-of-type {
    margin-bottom: 0px;
  }

  color: ${({ theme }) => theme.text};
`;

export const SectionWrapper = styled.div`
  width: 85vw;
  height: 100%;
  display: flex;
  flex-flow: column;
  align-items: flex-start;
  justify-content: flex-start;
`;

const collapse = keyframes`
  to {
    opacity: 1;
    height: 4rem;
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

export const NavBar = styled.nav`
  z-index: 99;
  width: 100%;

  display: flex;
  flex-flow: row;
  align-items: center;
  justify-content: center;

  font-size: 1.8rem;

  will-change: background-color;
  transition: background-color 0.5s ease-in-out;

  &.fixed {
    position: fixed;
    top: 0;
    height: 0px;
    opacity: 0;

    background-color: ${({ theme }) => theme.pageBg};

    animation: ${collapse} linear both;
    animation-timeline: scroll();
    animation-range: 10vh 20vh;

    .container {
      width: 79vw;
    }
  }

  &.card {
    background-color: transparent;
    opacity: 0;
    animation: ${fadeIn} 1s ease forwards 2.8s;

    .container {
      width: 100%;

      .links::before {
        opacity: 0;
      }
    }
  }

  .container {
    display: flex;
    flex-flow: row;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;

    .links {
      display: flex;
      flex-flow: row;
      align-items: flex-start;
      justify-content: flex-start;
      position: relative;
      gap: 3.5rem;

      &:not(&:has(:hover)) button:first-of-type {
        anchor-name: --NavItem;
      }

      &::before {
        content: "";
        z-index: -1;
        border-radius: 99px;
        background-color: ${({ theme }) => theme.invertPgBg};

        height: 5px;
        position: absolute;
        transition:
          inset 0.4s ease,
          opacity 0.3s ease;
        opacity: 0;

        position-anchor: --NavItem;
        inset: anchor(bottom) anchor(right) anchor(bottom) anchor(left);
      }

      &:hover::before {
        opacity: 1;
      }

      button {
        background: none;
        color: ${({ theme }) => theme.text};
        font-weight: 500;
        text-align: center;
        padding: 0;
        line-height: 2rem;

        &:hover {
          anchor-name: --NavItem;
        }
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

const rollUp = keyframes`
  0% {
    transform: translateY(160%) scale(0.8);
  }
  30%,70% {
    transform: translateY(0%) scale(1);
  }
  100% {
    transform: translateY(-160%) scale(0.8);
  }
`;

const ProgressionBarWrapper = styled.button`
  position: fixed;
  right: 0.4rem;
  bottom: 0.5rem;
  z-index: 3;
  background-color: ${({ theme }) => theme.pageBg};

  width: 4rem;
  height: 4rem;
  border-radius: 2rem;

  display: flex;
  align-items: flex-end;
  justify-content: flex-end;

  transition: background-color 0.5s ease-in-out;

  * {
    pointer-events: none;
  }

  &:hover .goUp:not(.hide) {
    transform: scale(1);
    opacity: 1;

    span {
      animation: ${rollUp} 1s ease infinite;
    }
  }
`;

const ProgressionBarIcon = styled.span`
  svg {
    stroke-dasharray: 1370;
    stroke-dashoffset: 1370;
    pointer-events: none;
    stroke: ${({ theme }) => theme.invertPgBg};

    animation: ${fill} linear;
    animation-timeline: scroll();

    height: 100%;
    width: auto;
  }
`;

const GoUp = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: ${({ theme }) => theme.pageBg};
  color: ${({ theme }) => theme.text};
  border-radius: 2rem;

  display: flex;
  align-items: center;
  justify-content: center;

  will-change: opacity transform;
  transition:
    opacity 0.1s ease,
    transform 0.2s ease;
  opacity: 0;
  transform: scale(0.8);

  overflow: hidden;
`;

export function ProgressionBar({ OnClick, Active }) {
  return (
    <ProgressionBarWrapper aria-hidden onClick={OnClick}>
      <ProgressionBarIcon>
        <IconCircle height={50} />
      </ProgressionBarIcon>
      <GoUp className={`goUp ${!Active ? "hide" : ""}`}>
        <span>Go Up</span>
      </GoUp>
    </ProgressionBarWrapper>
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
  pointer-events: none;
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

      &::after {
        content: "";
        display: block;
        border-bottom: 3px solid ${({ theme }) => theme.text};
        width: 100%;
        max-width: 0%;

        will-change: max-width;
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

  opacity: 0;
  animation: ${fadeIn} 1s ease forwards 2.8s;

  a {
    cursor: pointer;

    background-color: transparent;
    padding: 0;
    height: 100%;

    will-change: transform;
    transition: transform 0.2s ease;

    svg {
      height: 100%;
      fill: ${({ theme }) => theme.text};
      opacity: 0.15;

      will-change: opacity;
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
  0%, 20% {
    transform: translateX(-8rem);
    opacity: 0;
  }
  40% {
    transform: translateX(0rem);
  }
  90%, 100% {
    opacity: 0.2;
    transform: translateX(0rem);
  }
`;

export const SectionTitle = styled.span`
  font-weight: 900;
  text-transform: uppercase;
  font-style: italic;
  margin-top: 90px;
  font-size: 13rem;

  opacity: 0.2;

  text-wrap: balance;

  &.scrollAnimated {
    margin-left: 45px;
    animation: ${moveRight} both;
    animation-timeline: view();
  }
`;

export const SectionDescription = styled.span`
  width: 100%;
  text-align: right;
  padding: 0 10rem;
  font-size: 5.1rem;
  font-weight: 800;
  margin-top: -8.5rem;
  line-height: 5rem;

  display: flex;
  justify-content: flex-end;

  span.animated {
    opacity: 0;
    transform: translateY(5rem);

    will-change: opacity transform;
    transition:
      opacity 0.5s ease 0.25s,
      transform 0.5s ease 0.25s;

    &.onScreen {
      opacity: 1;
      transform: translateY(0rem);
    }
  }
`;

export const Text = styled.span`
  width: 56%;
  margin-left: 7px;
  margin-top: 45px;
  font-size: 1.78rem;
  line-height: 2.5rem;

  display: flex;

  text-wrap: pretty;

  span.animated {
    opacity: 0;
    transform: translateY(5rem);

    will-change: opacity transform;
    transition:
      opacity 0.5s ease 0.5s,
      transform 0.5s ease 0.5s;

    &.onScreen {
      opacity: 1;
      transform: translateY(0rem);
    }
  }
`;
