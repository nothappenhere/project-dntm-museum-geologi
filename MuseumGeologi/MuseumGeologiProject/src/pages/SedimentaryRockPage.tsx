import { RockPage } from "../components/RockPage";

export const SedimentaryRockPage = () => {
  return (
    <RockPage
      headerSrc="/assets/sedimentary-rocks/header.png"
      headerAlt="Sedimentary Title"
      homeBtnSrc="/assets/sedimentary-rocks/home-button.png"
      stones={[
        { src: "/assets/sedimentary-rocks/cont-btgp-bioklastik.png", alt: "Sedimentary-Batugamping Bioklastik" },
        { src: "/assets/sedimentary-rocks/cont-btgp-kristalin.png", alt: "Sedimentary-Batugamping Kristalin" },
        { src: "/assets/sedimentary-rocks/cont-batulanau.png", alt: "Sedimentary-Batulanau" },
        { src: "/assets/sedimentary-rocks/cont-batulempung.png", alt: "Sedimentary-Betulempung" },
        { src: "/assets/sedimentary-rocks/cont-batupasir.png", alt: "Sedimentary-Batupasir" },
      ]}
      descriptionSrc="/assets/sedimentary-rocks/description.png"
      descriptionAlt="Sedimentary-Description"
      videoSrc="/assets/sedimentary-rocks/video-player.png"
      videoAlt="Sedimentary-Video"
    />
  );
};