import { Link, useParams } from "react-router";
import { rockDetailData } from "@/data/rock-detail-data";
import RockDetailPage from "./RockDetailPage";
import { Button } from "@/components/ui/button";

type Props = {
  rockType: "igneous" | "sedimentary" | "metamorphic";
};

export default function RockDetailRoute({ rockType }: Props) {
  const { rockName } = useParams();

  const data = rockDetailData[rockType];
  const selected = data.find((item) => item.id === rockName);

  if (!selected) {
    return (
      <div className="text-white text-center mt-40 text-2xl">
        <p>Batuan tidak ditemukan.</p>

        {/* Tombol Home */}
        <div className="mt-5 flex justify-center tracking-wide">
          <Button
            className="bg-[#F8B500] text-black text-2xl font-medium px-10 py-8 hover:bg-[#e28f00] uppercase shadow-lg"
            asChild
          >
            <Link to="/">Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <RockDetailPage
      title={selected.name}
      description={selected.description}
      file={{
        id: selected.id,
        name: selected.name,
        imageUrl: selected.imageUrl,
        videoUrl: selected.videoUrl,
      }}
    />
  );
}
