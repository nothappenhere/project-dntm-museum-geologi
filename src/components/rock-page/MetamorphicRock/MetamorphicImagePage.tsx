import type { ImageFileItem } from "@/Pages/RockImagePage";
import RockImagePage from "@/Pages/RockImagePage";

const files: ImageFileItem[] = [
  {
    id: "1",
    name: "Amfibolit Lampung",
    url: "/assets/metamorphic-rock/Amfibolit-Lampung.jpg",
    route: "amfibolit-lampung",
  },
  {
    id: "2",
    name: "Eklogit Bantimala",
    url: "/assets/metamorphic-rock/Eklogit-Bantimala.jpg",
    route: "eklogit-bantimala",
  },
  {
    id: "3",
    name: "Granulit Lampung",
    url: "/assets/metamorphic-rock/Granulit-Lampung.jpg",
    route: "granulit-lampung",
  },
  {
    id: "4",
    name: "Marmer Lampung",
    url: "/assets/metamorphic-rock/Marmer-Lampung.jpg",
    route: "marmer-lampung",
  },
  {
    id: "5",
    name: "Sekis Biru Kebumen",
    url: "/assets/metamorphic-rock/Sekis-Biru-Kebumen.jpg",
    route: "sekis-biru-kebumen",
  },
  {
    id: "6",
    name: "Serpentinit Bantimala",
    url: "/assets/metamorphic-rock/Serpentinit-Bantimala.jpg",
    route: "serpentinit-bantimala",
  },
];

export default function MetamorphicImagePage() {
  return <RockImagePage title="Batuan Metamorf" files={files} />;
}
