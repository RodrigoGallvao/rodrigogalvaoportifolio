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
  pointer-events: none;

  animation: ${scrollFadeIn} both;
  animation-timeline: view();
`;

export function AboutMe({ id }) {
  const [refDescription, desVis] = Intersection({ threshold: 0.5 }, false);
  const [refText, textVis] = Intersection({ threshold: 0.5 }, false);

  return (
    <Section id={id}>
      <Blueprint src={logoBlueprint} />

      <SectionWrapper>
        <SectionTitle className="scrollAnimated">Sobre Mim</SectionTitle>

        <SectionDescription ref={refDescription}>
          <span className={`animated ${desVis ? "onScreen" : ""}`}>
            Ideia no papel, <br /> Código no ar
          </span>
        </SectionDescription>

        <Text ref={refText}>
          <span className={`animated ${textVis ? "onScreen" : ""}`}>
            Olá, me chame Rodrigo, e atuo como desenvolvedor Web e Mobile desde
            2018. Meu caminho mistura a paixão por criação e design com o prazer
            de dar vida a ideias através do código. Do layout inicial até a
            publicação, sempre visando soluções integradas entre estética e
            funcionalidade.
          </span>
        </Text>
      </SectionWrapper>
    </Section>
  );
}
