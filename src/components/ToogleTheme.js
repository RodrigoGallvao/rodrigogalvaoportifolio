import styled, { keyframes } from "styled-components";
import { ReactComponent as IconSun } from "../assets/svg/sun.svg";

export const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const ThemeToogle = styled.button`
  background-color: #808080;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  height: ${({ $height }) => $height};
  border-radius: ${({ $height }) => `calc(${$height} / 2)`};
  aspect-ratio: 1.75/1;

  will-change: background-color;
  transition:
    background-color 0.2s ease,
    transform 0.3s ease-out;

  opacity: 0;
  animation: ${fadeIn} 1s ease forwards 2.8s;

  .knob {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    height: 90%;
    aspect-ratio: 1/1;

    transform: translateX(-35%);

    will-change: transform;
    transition: transform 0.5s ease;

    .circle {
      position: absolute;
      background-color: #f9f6ef;
      border-radius: 50%;

      width: 100%;
      height: 100%;
      max-width: 52%;
      max-height: 52%;

      will-change: max-width max-height background-color;
      transition:
        max-width 0.3s ease-in-out,
        max-height 0.3s ease-in-out,
        background-color 0.2s ease;
    }

    .mask {
      position: absolute;
      width: 90%;
      height: 90%;
      border-radius: 50%;
      background-color: gray;

      transform: translate(-95%, -95%);

      will-change: transform background-color;
      transition:
        transform 0.6s ease-in-out,
        background-color 0.2s ease;
    }

    .sunRays {
      transform: rotate(0deg) scale(1);

      will-change: transform;
      transition: transform 0.8s ease-out;

      width: 100%;
      aspect-ratio: 1/1;
    }
  }

  &.moon {
    background-color: #faf9f6;

    transition:
      background-color 0.3s ease-in-out 0.5s,
      transform 0.3s ease-out;

    .knob {
      transform: translateX(40%) scale(0.9);

      .circle {
        background-color: #1c1c1c;
        transition:
          max-width 0.3s ease-in-out,
          max-height 0.3s ease-in-out,
          background-color 0.3s ease-in-out 0.5s;
        max-width: 100%;
        max-height: 100%;
      }

      .mask {
        background-color: #faf9f6;
        transition:
          transform 0.4s ease-in-out,
          background-color 0.3s ease-in-out 0.5s;
        transform: translate(-35%, -25%);
      }

      .sunRays {
        transform: rotate(180deg) scale(0.5);
      }
    }
  }
`;

export function ThemeToogleButton({ active, OnClick, height = "50px" }) {
  return (
    <ThemeToogle
      $active={active}
      $height={height}
      onClick={OnClick}
      className={active ? "sun" : "moon"}
    >
      <div className="knob">
        <IconSun className="sunRays" />
        <div className="circle" />
        <div className="mask" />
      </div>
    </ThemeToogle>
  );
}
