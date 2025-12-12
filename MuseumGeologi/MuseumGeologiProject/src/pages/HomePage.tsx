import { Link } from "react-router";

export const HomePage = () => {
  return (
    <div className="body">
      <main className="w-layout-blockcontainer container w-container">
        {/* Header Title */}
        <section className="main-header-container">
          <h1 className="heading">JENIS BATUAN</h1>
        </section>

        <section className="main-stone-container">
          <Link to="/igneous-rock">
            <img
              src="/assets/home-page/igneous-rock-icon.png"
              loading="eager"
              width="auto"
              sizes="(max-width: 767px) 100vw, 580.9895629882812px"
              alt="Batuan Beku"
              className="main-stone-img"
            />
          </Link>

          <Link to="/sedimentary-rock">
            <img
              src="/assets/home-page/sedimentary-rock-icon.png"
              loading="eager"
              width="auto"
              sizes="(max-width: 767px) 100vw, 544.9869384765625px"
              alt="Batuan Sedimen"
              className="main-stone-img"
            />
          </Link>

          <Link to="/metamorphic-rock">
            <img
              src="/assets/home-page/metamorphic-rock-icon.png"
              loading="eager"
              width="auto"
              sizes="(max-width: 767px) 100vw, 580.9895629882812px"
              alt="Batuan Metamorf"
              className="main-stone-img"
            />
          </Link>
        </section>

        <section className="line-divider-container">
          <img
            src="/assets/home-page/line.png"
            loading="eager"
            width="auto"
            sizes="(max-width: 479px) 99vw, (max-width: 767px) 100vw, (max-width: 991px) 725.5078125px, 936.9140625px"
            alt="Line Divider"
            className="line-img"
          />
        </section>

        <section className="secondary-stone-container">
          <div className="w-layout-hflex flex-block">
            <Link to="/meteorit">
              <section className="section-container">
                <img
                  src="/assets/home-page/meteorite-icon.png"
                  loading="eager"
                  width="auto"
                  alt="Meteorit"
                  className="secondary-stone-img"
                />

                <section className="description-container">
                  <img
                    src="/assets/home-page/meteorite-description.png"
                    loading="eager"
                    width="auto"
                    sizes="(max-width: 767px) 100vw, 694.9609375px"
                    alt="Meteorit Description"
                    className="description-stone-img"
                  />
                  <img
                    src="/assets/home-page/next-button.png"
                    loading="eager"
                    width="auto"
                    alt="Next Image"
                    className="next"
                  />
                </section>
              </section>
            </Link>
          </div>

          <div className="w-layout-hflex flex-block">
            <Link to="/mineral">
              <section className="section-container">
                <img
                  src="/assets/home-page/minerals-icon.png"
                  loading="eager"
                  width="auto"
                  alt="Mineral"
                  className="secondary-stone-img"
                />

                <section className="description-container">
                  <img
                    src="/assets/home-page/meteorite-description.png"
                    loading="eager"
                    width="auto"
                    sizes="(max-width: 767px) 100vw, 694.9609375px"
                    alt="Mineral Description"
                    className="description-stone-img"
                  />
                  <img
                    src="/assets/home-page/next-button.png"
                    loading="eager"
                    alt="Next Image"
                    className="next"
                  />
                </section>
              </section>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};