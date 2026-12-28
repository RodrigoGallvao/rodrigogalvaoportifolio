import styled, { keyframes } from "styled-components";
import { Section, SectionTitle, SectionWrapper } from "../../GlobalComponents";
import { useRef } from "react";

const PROJECTS = [
  {
    id: 1,
    tab: "Rive Cat",
    tabSpacing: "0px",
    title: "Rive Cat",
    tags: ["Interaction", "Motion Graphics", "Rive"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed cursus odio a vestibulum eleifend. Praesent convallis lacinia ligula, vel consequat leo pellentesque eu. Interdum et malesuada fames ac ante ipsum primis in faucibus. Maecenas congue lorem velit. Fusce mattis, metus non molestie fringilla, erat quam varius magna, ut vestibulum erat purus pulvinar orci.",

    colorA: "#4d8659",
    colorB: "#1f3716",
    colorC: "#1f3716",
  },
  {
    id: 2,
    tab: "Projeto2",
    tabSpacing: "7rem",
    title: "Projeto2",
    tags: ["1", "2"],
    description: "B.",

    colorA: "#4d7d86",
    colorB: "#162e37",
    colorC: "#163037",
  },
  {
    id: 3,
    tab: "Projeto3",
    tabSpacing: "14rem",
    title: "Projeto3",
    tags: ["1", "2"],
    description: "C.",

    colorA: "#6f4d86",
    colorB: "#361637",
    colorC: "#371634",
  },
  {
    id: 4,
    tab: "Projeto4",
    tabSpacing: "21rem",
    title: "Projeto4",
    tags: ["1", "2"],
    description: "D.",

    colorA: "#80864d",
    colorB: "#372a16",
    colorC: "#372516",
  },
];

const FoldersStack = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28vh;
  width: 100%;

  margin-top: -4rem;

  perspective: 3000px;
  perspective-origin: 50% 50%;
  transform-style: flat;

  view-timeline-name: --stack-progress;
  view-timeline-axis: block;
`;

const RevealCard = keyframes`
  0%, 30% {
    transform: rotateX(-90deg) translateY(10rem)  translateZ(30rem) scale(0.96);
    opacity: 0;
  }
  31% {
    opacity: 1;
  }
  100% {
    opacity: 1;
    transform: rotateX(0deg) translateY(0px) translateZ(0px) scale(1);
  }
`;

const Progress = keyframes`
  from {
    clip-path: inset(0% 0% 100% 0%);
  }
  to {
    clip-path: inset(0% 0% 0% 0%);
  }
`;

const FolderCard = styled.article`
  position: sticky;
  top: calc(12vh + 5rem);
  z-index: ${({ $index }) => $index + 1};

  width: min(61vw, 100%);
  height: 39rem;
  border-radius: 0 1.25rem 1.25rem 1.25rem;
  padding: 1.2rem 1.2rem 1.5rem;

  color: #faf9f6;

  backface-visibility: hidden;

  background: ${({ $bg }) => $bg};
  background: radial-gradient(
    circle at bottom right,
    ${({ $colorA }) => $colorA} 0%,
    ${({ $colorB }) => $colorB} 89%
  );

  border: 3px solid ${({ $colorB }) => $colorB};

  &:first-of-type {
    box-shadow: 7px 7px 25px 5px rgba(0, 0, 0, 0.5);

    &::after {
      content: "";
      position: absolute;
      top: 0;
      right: -2rem;

      z-index: 99;

      width: 2px;
      height: 100%;

      background-image: ${({ theme }) => `
        linear-gradient(${theme.invertPgBg}, ${theme.invertPgBg}),
        linear-gradient(${theme.invertPgBg}, ${theme.invertPgBg}),
        linear-gradient(${theme.invertPgBg}, ${theme.invertPgBg}),
        linear-gradient(${theme.invertPgBg}, ${theme.invertPgBg})
      `};
      background-repeat: no-repeat;
      background-size: 100% 22%;
      background-position:
        0% 0%,
        0% 33.33%,
        0% 66.66%,
        0% 100%;

      opacity: 0.25;

      animation: ${Progress} linear both;
      animation-timeline: --stack-progress;
      animation-range: entry 80% exit 20%;
    }
  }

  &:not(:first-of-type) {
    animation: ${RevealCard} linear both;
    animation-timeline: view();
    animation-range: entry 15% cover 25%;
  }

  &:last-of-type {
    animation-range: entry 10% cover 44%;
  }
`;

const FolderTab = styled.button`
  position: absolute;
  left: ${({ $space }) => $space};

  top: -3rem;
  height: 3rem;
  padding: 0 18px;
  border-radius: 12px 12px 0 0;

  background: ${({ $colorB }) => $colorB};
  margin-left: -3px;

  display: flex;
  align-items: center;

  font-size: 1.25rem;
  font-weight: 600;
  color: #faf9f6;

  &:hover {
    top: -4rem;
    height: 4rem;
  }

  &:active {
    top: -2.2rem;
    height: 2.2rem;
  }
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 0.9fr;
  gap: 1rem;
  align-items: start;
  height: 100%;

  .info {
    background: linear-gradient(
      0deg,
      rgba(0, 0, 0, 0) 20%,
      rgba(0, 0, 0, 0.4) 100%
    );
    padding: 1rem;
    border-radius: 1rem;

    height: 100%;

    display: flex;
    flex-flow: column;
    align-items: flex-start;
    justify-content: flex-start;

    h3 {
      font-size: 3.5rem;
      font-weight: 600;
      line-height: 4rem;
    }

    > div span {
      background-color: #fff;
      color: #000;
      margin-right: 0.5rem;
      padding: 0 0.5rem;
      border-radius: 0.25rem;
      font-weight: 800;
      font-size: 1.3rem;
    }

    p {
      margin-top: 1rem;
      font-weight: 500;
      font-size: 1.3rem;
    }

    button {
      margin-top: auto;

      display: flex;
      align-items: center;

      border-radius: 99px;
      padding: 0;
      background-color: gray;

      &:hover span {
        transform: translateY(-0.7rem);
      }
      &:active span {
        transform: translateY(0rem);
        background-color: #c7c7c7;
      }

      span {
        width: 100%;
        height: 100%;
        background-color: #fff;
        border-radius: 99px;
        padding: 0 1.5rem;

        font-size: 2.9rem;
        font-weight: 500;
        letter-spacing: -0.2rem;
        font-style: italic;
        color: #1c1c1c;

        transform: translateY(-0.4rem);
        will-change: transform;
        transition: transform 0.1s ease;

        pointer-events: none;

        &::after {
          content: "";
          padding-right: 0.6rem;
        }
      }
    }
  }
`;

const PreviewBox = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 12px;
  background-color: rgba(0, 0, 0, 0.12);
`;

const Space = styled.span`
  height: 40rem;
  width: 100%;
`;

export function Projects({ id }) {
  const stackRef = useRef();

  function ScrollTo(index) {
    const stackEl = stackRef.current;
    if (!stackEl) return;

    const stackHeight = stackEl.offsetHeight;
    const stackTopInDocument =
      stackEl.getBoundingClientRect().top + window.scrollY;

    const step = stackHeight / PROJECTS.length;
    const targetScroll = stackTopInDocument + step * index;

    window.scrollTo({
      top: Math.max(0, targetScroll),
      behavior: "smooth",
    });
  }

  return (
    <Section id={id}>
      <SectionWrapper>
        <SectionTitle className="scrollAnimated">Projetos</SectionTitle>

        <FoldersStack ref={stackRef}>
          {PROJECTS.map((project, index) => (
            <FolderCard
              key={project.id}
              $index={index}
              $colorA={project.colorA}
              $colorB={project.colorB}
            >
              <FolderTab
                $index={index}
                $space={project.tabSpacing}
                $colorB={project.colorB}
                onClick={() => ScrollTo(index)}
              >
                {project.tab}
              </FolderTab>

              <CardGrid>
                <div className="info">
                  <h3>{project.title}</h3>
                  <div>
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <p>{project.description}</p>

                  <button>
                    <span>Acessar</span>
                  </button>
                </div>

                <PreviewBox />
              </CardGrid>
            </FolderCard>
          ))}
          <Space />
        </FoldersStack>
      </SectionWrapper>
    </Section>
  );
}
