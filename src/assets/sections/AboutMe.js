import {
  Section,
  SectionDescription,
  SectionTitle,
  SectionWrapper,
  Text,
} from "../../GlobalComponents";

export function AboutMe() {
  return (
    <Section className="aboutMe">
      <SectionWrapper>
        <SectionTitle> Sobre Mim </SectionTitle>
        <SectionDescription>
          Lorem ipsum dolor <br /> sit amet
        </SectionDescription>
        <Text>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </Text>
      </SectionWrapper>
    </Section>
  );
}
