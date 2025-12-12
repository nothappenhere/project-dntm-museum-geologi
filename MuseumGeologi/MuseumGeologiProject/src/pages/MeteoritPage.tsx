import { RockPage } from "../components/RockPage";

export const MeteoritPage = () => {
  return (
    <RockPage
      headerSrc="/assets/meteorit/header.png"
      headerAlt="Meteorit Title"
      homeBtnSrc="/assets/meteorit/home-button.png"
      stones={[
        { src: "/assets/meteorit/cont-jatipengilon.png", alt: "Meteorit-Meteorit Batu" },
        { src: "/assets/meteorit/cont-tektit.png", alt: "Meteorit-Tektit" },
      ]}
      descriptionSrc="/assets/meteorit/description.png"
      descriptionAlt="Meteorit-Description"
      videoSrc="/assets/meteorit/video-player.png"
      videoAlt="Meteorit-Video"
    />
  );
};