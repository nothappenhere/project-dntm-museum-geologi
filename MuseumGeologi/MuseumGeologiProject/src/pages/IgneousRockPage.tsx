import { RockPage } from "../components/RockPage";

export const IgneousRockPage = () => {
  return (
    <RockPage
      headerSrc="/assets/igneous-rocks/header.png"
      headerAlt="Igneous Title"
      homeBtnSrc="/assets/igneous-rocks/home-button.png"
      stones={[
        { src: "/assets/igneous-rocks/cont-basalt-bantimala.png", alt: "Igneous-Basalt" },
        { src: "/assets/igneous-rocks/cont-diorit-banjarnegara.png", alt: "Igneous-Diorit" },
        { src: "/assets/igneous-rocks/cont-gabbro-papua.png", alt: "Igneous-Gabbro" },
        { src: "/assets/igneous-rocks/cont-granit-lampung.png", alt: "Igneous-Granit Leuko" },
        { src: "/assets/igneous-rocks/cont-tuff-lampung.png", alt: "Igneous-Tuff Riolitik" },
      ]}
      descriptionSrc="/assets/igneous-rocks/description.png"
      descriptionAlt="Igneous-Description"
      videoSrc="/assets/igneous-rocks/video-player.png"
      videoAlt="Igneous-Video"
    />
  );
};