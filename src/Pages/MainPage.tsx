import { Link } from "react-router";

const files = [
  {
    id: "1",
    name: "Batuan Beku",
    url: "/assets/Batuan/Batuan-Beku.jpg",
    route: "/igneous-rock",
  },
  {
    id: "2",
    name: "Batuan Sedimen",
    url: "/assets/Batuan/Batuan-Sedimen.jpg",
    route: "/sedimentary-rock",
  },
  {
    id: "3",
    name: "Batuan Metamorf",
    url: "/assets/Batuan/Batuan-Metamorf.jpg",
    route: "/metamorphic-rock",
  },
];

export default function MainPage() {
  return (
    <div className="min-h-screen bg-[#121212] text-white pb-5">
      {/* Header */}
      <div className="bg-[#F8B500] py-6 text-center mb-10">
        <h1 className="text-4xl font-bold text-black uppercase tracking-wide">
          Jenis Batuan
        </h1>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-32 sm:px-36 lg:px-40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
        {files.map((file) => (
          <Link to={file.route} key={file.id}>
            <div className="relative aspect-square rounded-sm">
              <img
                src={file.url}
                alt={file.name}
                className="size-full rounded-[inherit] object-cover cursor-pointer"
              />

              <p className="text-center mt-4 text-xl font-bold">{file.name}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-[#F8B500] mx-6 md:mx-10 my-10"></div>

      {/* Meteorit Card */}
      <div className="max-w-5xl mx-auto bg-[#F8B500] rounded-lg flex flex-col md:flex-row items-center p-5 gap-6 text-black mb-6">
        <div className="w-full md:w-1/5 h-40 flex items-center justify-center rounded-md overflow-hidden">
          <img
            src="/assets/Batuan/Batuan-Meteorit.jpg"
            alt="Meteorit"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-full me-3">
          <h2 className="font-bold text-2xl mb-2">Meteorit</h2>
          <p className="text-justify text-sm md:text-base leading-relaxed">
            Meteorit adalah batuan dari luar angkasa yang jatuh mencapai
            permukaan bumi. Saat menembus lapisan atmosfer, kecepatan yang
            tinggi menyebabkan gesekan dengan udara. Akibatnya, meteorit akan
            terbakar dan terlihat seperti bintang jatuh. Meteorit terbesar yang
            ditemukan di Indonesia ialah meteorit Jatipengilon yang termasuk
            jenis meteorit batu.
          </p>
        </div>
      </div>

      {/* Mineral Card */}
      <div className="max-w-5xl mx-auto bg-[#F8B500] rounded-lg flex flex-col md:flex-row items-center p-5 gap-6 text-black mb-6">
        <div className="w-full md:w-1/5 h-40 flex items-center justify-center rounded-md overflow-hidden">
          <img
            src="/assets/Batuan/Batuan-Mineral.jpg"
            alt="Mineral"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-full me-3">
          <h2 className="font-bold text-2xl mb-2">Mineral</h2>
          <p className="text-justify text-sm md:text-base leading-relaxed">
            Mineral merupakan komponen penyusun batuan. Setiap mineral memiliki
            properti optik yang spesifik sehingga bisa dikenali dan dibedakan di
            bawah mikroskop polarisasi. Beberapa properti optik mineral yang
            dapat diamati di bawah mikroskop adalah warna mineral, indeks bias,
            relief, birefringence, dan extinction. Tekstur-tekstur khas mineral
            juga dapat terlihat dengan jelas.
          </p>
        </div>
      </div>
    </div>
  );
}
