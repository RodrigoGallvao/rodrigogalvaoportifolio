import styled, { keyframes } from "styled-components";
import { SectionDescription, SectionTitle } from "../../GlobalComponents";
import { Intersection } from "../../components/Intersection";

const WindowWrapper = styled.section`
  width: 100%;
  height: 800px;

  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;
`;

const open = keyframes`
    0%{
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

  -webkit-box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.4);
  -moz-box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.4);
  box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.4);

  clip-path: inset(45% 0% 45% 0%);
  &.onScreen {
    animation: ${open} 1s ease forwards;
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

export function Experiences() {
  const [refWindow, windowVis] = Intersection({ threshold: 0.4 });
  const [refDescription, desVis] = Intersection({ threshold: 1 }, false);

  return (
    <WindowWrapper ref={refWindow}>
      <Window className={`card ${windowVis ? "onScreen" : ""}`}>
        <Content>
          <SectionTitle className="title"> Expêriencias </SectionTitle>
          <SectionDescription ref={refDescription}>
            <span className={`animated ${desVis ? "onScreen" : ""}`}>
              Lorem ipsum dolor <br /> sit amet
            </span>
          </SectionDescription>
        </Content>
      </Window>
    </WindowWrapper>
  );
}
