import styled, { keyframes } from "styled-components";
import { SectionDescription, SectionTitle } from "../../GlobalComponents";

export function Experiences() {
  const WindowWrapper = styled.section`
    width: 100%;
    height: 960px;

    display: flex;
    flex-flow: column;
    align-items: center;
    justify-content: center;
  `;

  const open = keyframes`
  0%, 30% {
    clip-path: inset(50% 0% 50% 0%);
  }
  80%, 100% {
    clip-path: inset(0% 0% 0% 0%);
  }
`;

  const Window = styled.div`
    width: 100%;
    height: 800px;

    display: flex;
    flex-flow: column;
    align-items: center;
    justify-content: center;

    overflow-y: hidden;

    transform: skewY(-3deg);

    background-color: ${({ theme }) => theme.invertPgBg};
    color: ${({ theme }) => theme.invertText};

    -webkit-box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.5);
    -moz-box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.5);
    box-shadow: inset 0px 0px 29px 0px rgba(0, 0, 0, 0.5);

    clip-path: inset(0% 0% 0% 0%);
    animation: ${open} linear both;
    animation-timeline: view();
    animation-range: entry 45% cover 50%;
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

  return (
    <WindowWrapper>
      <Window>
        <Content>
          <SectionTitle className="title"> Expêriencias </SectionTitle>
          <SectionDescription>
            Lorem ipsum dolor <br /> sit amet
          </SectionDescription>
        </Content>
      </Window>
    </WindowWrapper>
  );
}
