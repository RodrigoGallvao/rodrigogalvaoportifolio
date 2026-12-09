import styled, { keyframes } from "styled-components";
import { Section, SectionTitle, SectionWrapper } from "../../GlobalComponents";

const PROJECTS = [
  {
    id: 1,
    tab: "Projeto1",
    tabSpacing: "0px",
    title: "Projeto1",
    tags: ["1", "2"],
    description: "A.",
    color: "#9ef2e3",
  },
  {
    id: 2,
    tab: "Projeto2",
    tabSpacing: "5rem",
    title: "Projeto2",
    tags: ["1", "2"],
    description: "B.",
    color: "#d4b5f7",
  },
  {
    id: 3,
    tab: "Projeto3",
    tabSpacing: "10rem",
    title: "Projeto3",
    tags: ["1", "2"],
    description: "C.",
    color: "#f7d69e",
  },
  {
    id: 4,
    tab: "Projeto4",
    tabSpacing: "15rem",
    title: "Projeto4",
    tags: ["1", "2"],
    description: "D.",
    color: "#e6f598",
  },
];

const FoldersStack = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28vh;
  width: 100%;

  margin-top: 10rem;

  perspective: 1500px;
`;

const revealCard = keyframes`
  0%, 20% {
    transform: rotateX(-80deg) translateY(48px)  translateZ(100px) scale(0.96);
  }
  100% {
    transform: rotateX(0deg) translateY(0px) translateZ(0px) scale(1);
  }
`;

const FolderCard = styled.article`
  position: sticky;
  top: ${({ $index }) => `calc(12vh + 50px)`};
  z-index: ${({ $index }) => $index + 1};

  width: min(920px, 100%);
  height: 60vh;
  background-color: ${({ $color }) => $color};
  border-radius: 0 18px 18px 18px;
  box-shadow: 0 -6px 24px rgba(0, 0, 0, 0.08);
  padding: 28px 32px 36px;
  color: #161616;

  backface-visibility: hidden;

  &:not(:first-of-type) {
    animation: ${revealCard} linear both;
    animation-timeline: view();
    animation-range: entry 19% cover 30%;
  }

  &:last-of-type {
    animation-range: entry 10% cover 44%;
  }
`;

const FolderTab = styled.div`
  position: absolute;
  top: -34px;
  left: ${({ $space }) => $space};

  height: 36px;
  padding: 0 18px;
  background-color: ${({ $color }) => $color};
  border-radius: 12px 12px 0 0;

  display: flex;
  align-items: center;
  font-size: 0.85rem;
  font-weight: 600;
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 28px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const PreviewBox = styled.div`
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  background-color: rgba(0, 0, 0, 0.12);
`;

export function Projects() {
  return (
    <Section>
      <SectionWrapper>
        <SectionTitle className="scrollAnimated">Projetos</SectionTitle>

        <FoldersStack>
          {PROJECTS.map((project, index) => (
            <FolderCard key={project.id} $index={index} $color={project.color}>
              <FolderTab
                $index={index}
                $color={project.color}
                $space={project.tabSpacing}
              >
                {project.tab}
              </FolderTab>

              <CardGrid>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div>
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <PreviewBox />
              </CardGrid>
            </FolderCard>
          ))}
        </FoldersStack>
      </SectionWrapper>
    </Section>
  );
}
