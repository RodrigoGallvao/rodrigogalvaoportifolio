import { useRef, useState } from "react";
import styled, { keyframes } from "styled-components";

export const expand1 = keyframes`
  0% {
    opacity: 0;
    width: 50vw;
    max-height: 35vh;
  }
  18% {
    opacity: 1;
    width: 50vw;
    max-height: 35vh;
  }
  80% {
    width: 50vw;
    max-height: 35vh;
  }
  95% {
    width: 85vw;
    max-height: 90vh;
  }
  100% {
    width: 80vw;
    max-height: 85vh;
  }
`;

const TiltStage = styled.div`
  perspective: 900px;
  width: 100%;
  aspect-ratio: 2/1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-bottom: 1rem;
`;

const TiltCardSurface = styled.div`
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 25px 27px 28px 40px;

  width: 80vw;
  aspect-ratio: 1.9/1;
  border-radius: 1.5rem;
  border: 1px solid ${({ theme }) => theme.cardBorder};

  background: radial-gradient(
    circle at bottom right,
    ${({ theme }) => theme.cardGrR} 0%,
    ${({ theme }) => theme.cardGrL} 100%
  );

  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
  will-change: transform;
  transform: rotateX(0deg) rotateY(0deg) scale(1);
  transition: ${({ $isHovering }) =>
    $isHovering ? "none" : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"};

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    z-index: 0;
    opacity: 0.4;
    mix-blend-mode: normal;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='paper-grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.4' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0.22 0 0 0 0.14  0 0.20 0 0 0.12  0 0 0.18 0 0.10  0 0 0 0.35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper-grain)'/%3E%3C/svg%3E");
  }

  animation: ${expand1} 3s ease-in-out forwards;
`;

const ElevatedLayer = styled.div`
  position: relative;
  transform: translateZ(28px);
  z-index: 1;
  width: 100%;
  height: 100%;

  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: space-between;
`;

export function HomeCard({ children }) {
  const maxTilt = 5;
  const hoverScale = 1.015;

  const cardRef = useRef(null);
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const rectRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  const applyTilt = (clientX, clientY) => {
    const el = cardRef.current;
    const stage = stageRef.current;
    if (!el || !stage) return;

    const rect = rectRef.current || stage.getBoundingClientRect();
    const normX = Math.max(
      -1,
      Math.min(1, ((clientX - rect.left) / rect.width - 0.5) * 2),
    );
    const normY = Math.max(
      -1,
      Math.min(1, ((clientY - rect.top) / rect.height - 0.5) * 2),
    );

    const ry = (normX * maxTilt).toFixed(2);
    const rx = (-normY * maxTilt).toFixed(2);

    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(${hoverScale})`;
  };

  const handleMouseEnter = (e) => {
    const el = cardRef.current;
    const stage = stageRef.current;
    if (!el || !stage) return;

    // Lê o bounding box apenas ao entrar, evitando reflow no mousemove
    rectRef.current = stageRef.current.getBoundingClientRect();
    setIsHovering(true);

    el.style.transition = "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)";
    applyTilt(e.clientX, e.clientY);
  };

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    const stage = stageRef.current;
    if (!el || !stage) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    frameRef.current = requestAnimationFrame(() => {
      const rect = rectRef.current || stage.getBoundingClientRect();
      const normX = ((clientX - rect.left) / rect.width - 0.5) * 2;
      const normY = ((clientY - rect.top) / rect.height - 0.5) * 2;

      const ry = (normX * maxTilt).toFixed(2);
      const rx = (-normY * maxTilt).toFixed(2);

      el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(${hoverScale})`;
    });
  };

  const handleMouseLeave = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    rectRef.current = null;
    setIsHovering(false);
    if (stageRef.current) {
      cardRef.current.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    }
  };

  return (
    <TiltStage
      ref={stageRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <TiltCardSurface ref={cardRef} $isHovering={isHovering}>
        <ElevatedLayer>{children}</ElevatedLayer>
      </TiltCardSurface>
    </TiltStage>
  );
}
