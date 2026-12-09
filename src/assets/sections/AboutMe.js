import styled, { keyframes } from "styled-components";
import { Intersection } from "../../components/Intersection";
import {
  Section,
  SectionDescription,
  SectionTitle,
  SectionWrapper,
  Text,
} from "../../GlobalComponents";

import logoBlueprint from "../../assets/images/logoblueprintCut2.png";

const scrollFadeIn = keyframes`
  0%, 10% {
    opacity: 0;
    transform: scale(0.7);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
  90%, 100% {
    opacity: 0;
    transform: scale(0.95);
  }
`;

const Blueprint = styled.img`
  position: absolute;
  top: 0;
  right: 0;
  height: 110%;
  width: auto;

  animation: ${scrollFadeIn} both;
  animation-timeline: view();
`;

export function AboutMe() {
  const [refDescription, desVis] = Intersection({ threshold: 1 }, false);
  const [refText, textVis] = Intersection({ threshold: 1 }, false);

  return (
    <Section>
      <Blueprint src={logoBlueprint} />

      <SectionWrapper>
        <SectionTitle className="scrollAnimated">Sobre Mim</SectionTitle>

        <SectionDescription ref={refDescription}>
          <span className={`animated ${desVis ? "onScreen" : ""}`}>
            Lorem ipsum dolor <br /> sit amet
          </span>
        </SectionDescription>

        <Text ref={refText}>
          <span className={`animated ${textVis ? "onScreen" : ""}`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </span>
        </Text>
      </SectionWrapper>
    </Section>
  );
}
