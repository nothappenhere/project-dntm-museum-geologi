import { RockPage } from "../components/RockPage";

export const MineralPage = () => {
  return (
    <RockPage
      headerSrc="/assets/mineral/header.png"
      headerAlt="Mineral Title"
      homeBtnSrc="/assets/mineral/home-button.png"
      stones={[
        { src: "/assets/mineral/cont-biotit.png", alt: "Mineral-Biotit" },
        { src: "/assets/mineral/cont-kalsit.png", alt: "Mineral-Kalsit" },
        { src: "/assets/mineral/cont-klorit.png", alt: "Mineral-Klorit" },
        { src: "/assets/mineral/cont-kuarsa.png", alt: "Mineral-Kuarsa" },
        { src: "/assets/mineral/cont-piroksen.png", alt: "Mineral-Piroksen" },
        { src: "/assets/mineral/cont-plagioklas.png", alt: "Mineral-Plagioklas" },
      ]}
      descriptionSrc="/assets/mineral/description.png"
      descriptionAlt="Mineral-Description"
      videoSrc="/assets/mineral/video-player.png"
      videoAlt="Mineral-Video"
    />
  );
};