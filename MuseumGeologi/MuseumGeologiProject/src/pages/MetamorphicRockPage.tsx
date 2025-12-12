import { RockPage } from "../components/RockPage";

export const MetamorphicRockPage = () => {
  return (
    <RockPage
      headerSrc="/assets/metamorphic-rocks/header.png"
      headerAlt="Metamorphic Title"
      homeBtnSrc="/assets/metamorphic-rocks/home-button.png"
      stones={[
        { src: "/assets/metamorphic-rocks/cont-amfibolit.png", alt: "Metamorphic-Amfibolit" },
        { src: "/assets/metamorphic-rocks/cont-eklogit.png", alt: "Metamorphic-Eklogit" },
        { src: "/assets/metamorphic-rocks/cont-granulit.png", alt: "Metamorphic-Granulit" },
        { src: "/assets/metamorphic-rocks/cont-marmer.png", alt: "Metamorphic-Marmer" },
        { src: "/assets/metamorphic-rocks/cont-sekis.png", alt: "Metamorphic-Sekis" },
        { src: "/assets/metamorphic-rocks/cont-serpentinit.png", alt: "Metamorphic-Serpentinit" },
      ]}
      descriptionSrc="/assets/metamorphic-rocks/description.png"
      descriptionAlt="Metamorphic-Description"
      videoSrc="/assets/metamorphic-rocks/video-player.png"
      videoAlt="Metamorphic-Video"
    />
  );
};