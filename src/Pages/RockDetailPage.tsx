import ReactPlayer from "react-player";
import NavigationButton from "@/components/NavigationButton";

export type DetailFileItem = {
  id: string;
  name: string;
  imageUrl: string;
  videoUrl: string;
};

type Props = {
  title: string;
  description: string;
  file: DetailFileItem;
};

export default function RockDetailPage({ title, description, file }: Props) {
  return (
    <div className="min-h-screen bg-[#121212] text-white pb-12">
      {/* Header */}
      <div className="bg-[#F8B500] py-6 text-center mb-10">
        <h1 className="text-4xl font-bold text-black uppercase tracking-wide">
          {title}
        </h1>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
        {/* Description Box */}
        <div className="border-black bg-[#F8B500] text-black rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-bold text-center">Penjelasan</h2>
          <p className="leading-relaxed text-justify">{description}</p>
        </div>

        {/* Image & Video Box */}
        <div className="flex flex-col gap-8">
          <div className="border-black bg-[#F8B500] text-black rounded-lg p-6">
            <h2 className="text-2xl font-bold text-center mb-4">Foto</h2>
            <img
              src={file.imageUrl}
              alt={file.name}
              className="w-full rounded-md"
            />
          </div>

          <div className="border-black bg-[#F8B500] text-black rounded-lg p-6">
            <h2 className="text-2xl font-bold text-center mb-4">Video</h2>
            <ReactPlayer
              src={file.videoUrl}
              controls={true}
              autoPlay={true} // autoplay
              loop={true} // replay otomatis
              muted={true} // muted supaya autoplay gak diblok
              width="100%"
              height="auto"
              className="rounded-md"
            />
          </div>
        </div>
      </div>

      {/* Navigation Button */}
      <NavigationButton />
    </div>
  );
}
