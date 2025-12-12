import { Link } from "react-router";

interface RockImage {
  src: string;
  alt: string;
}

interface RockPageProps {
  headerSrc: string;
  headerAlt: string;
  homeBtnSrc: string;
  stones: RockImage[];
  descriptionSrc: string;
  descriptionAlt: string;
  videoSrc: string;
  videoAlt: string;
}

export const RockPage = ({
  headerSrc,
  headerAlt,
  homeBtnSrc,
  stones,
  descriptionSrc,
  descriptionAlt,
  videoSrc,
  videoAlt,
}: RockPageProps) => {
  return (
    <div className="body-2">
      <main className="w-layout-blockcontainer container w-container">
        <section className="main-header-container">
          <img
            src={headerSrc}
            loading="eager"
            alt={headerAlt}
            className="header-img"
          />

          <Link to="/">
            <img
              src={homeBtnSrc}
              loading="eager"
              alt="Home Image"
              className="home-img"
            />
          </Link>
        </section>

        <section className="stones-container">
          {stones.map((stone, index) => (
            <img
              key={index}
              src={stone.src}
              loading="eager"
              width="auto"
              alt={stone.alt}
              className="stones-img"
            />
          ))}
        </section>

        <section className="stones-description-container">
          <img
            src={descriptionSrc}
            loading="eager"
            sizes="(max-width: 767px) 100vw, (max-width: 991px) 727.96875px, 823.9713134765625px"
            alt={descriptionAlt}
            className="stones-description-img"
          />

          <img
            src={videoSrc}
            loading="eager"
            sizes="(max-width: 640px) 100vw, 640px"
            alt={videoAlt}
            className="stones-video-player"
          />
        </section>
      </main>
    </div>
  );
};