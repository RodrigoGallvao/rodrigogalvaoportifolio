import styled, { keyframes } from "styled-components";
import { ReactComponent as ArrowLine } from "../assets/svg/ArrowLine.svg";

export const fadeIn = keyframes`
  from {
      opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

export const fadeOut = keyframes`
  from {
      opacity: 1;
  }
  to {
    opacity: 0;
  }
`;

const roll = keyframes`
  0% {
    opacity: 0;
    transform: translateY(0em) scaleY(1);
  }
  20% {
    opacity: 1;
    transform: translateY(0em) scaleY(1);
  }
  70% {
    opacity: 1;
    transform: translateY(0em) scaleY(1);
  }
  85% {
    opacity: 1;
    transform: translateY(0.03em) scaleY(2.2);
  }
  92% {
    opacity: 1;
    transform: translateY(0.08em) scaleY(3);
  }
  96% {
    opacity: 1;
    transform: translateY(0.130em) scaleY(1);
  }
  99%,
  100% {
    opacity: 0;
    transform: translateY(0.130em) scaleY(1);
  }
`;

const blink = keyframes`
    0%,10% { opacity: 0.2 }
    18% { opacity: 1 }
    90%,100% { opacity: 0.2 }
`;

export const ScrollIconWrapper = styled.button`
  opacity: 0;
  background-color: transparent;
  font-size: ${({ $height }) => $height};

  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);

  display: flex;
  flex-flow: column;
  align-items: center;
  gap: 0.06em;

  transition: transform 0.2s ease;

  &.show {
    animation: ${fadeIn} 5s ease both 10s;
  }

  &.hide {
    animation: ${fadeOut} 1s ease both;
  }

  &:hover {
    transform: translateX(-50%) scale(1.4);
  }

  &:active {
    transform: translateX(-50%) scale(0.9);
  }

  .mouse {
    flex-shrink: 0;
    height: 0.5em;
    aspect-ratio: 2 / 3;
    border: 0.05em solid ${({ theme }) => theme.text};
    border-radius: 0.23em;
    box-sizing: border-box;

    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 0.08em 0;

    .scroll {
      display: block;
      width: 0.06em;
      height: 0.06em;
      border-radius: 0.02em;
      background-color: ${({ theme }) => theme.text};

      animation: ${roll} 2s linear infinite;
    }
  }

  .arrows {
    flex-shrink: 0;
    height: 0.35em;
    display: flex;
    flex-flow: column;
    align-items: center;
    justify-content: flex-end;

    > svg {
      flex-shrink: 0;
      height: 0.13em;
      margin-top: -0.05em;

      animation: ${blink} 2s ease infinite;

      stroke: ${({ theme }) => theme.text};

      &:nth-child(1) {
        animation-delay: 0s;
      }
      &:nth-child(2) {
        animation-delay: 0.5s;
      }
      &:nth-child(3) {
        animation-delay: 1s;
      }
    }
  }
`;

function handleClick() {
  window.scrollBy({
    top: window.innerHeight / 2,
    behavior: "smooth",
  });
}

export function ScrollIcon({ show, height = "64px" }) {
  return (
    <ScrollIconWrapper
      $height={height}
      type="button"
      onClick={handleClick}
      className={show ? "show" : "hide"}
    >
      <span className="mouse">
        <span className="scroll" />
      </span>
      <span className="arrows">
        <ArrowLine />
        <ArrowLine />
        <ArrowLine />
      </span>
    </ScrollIconWrapper>
  );
}
