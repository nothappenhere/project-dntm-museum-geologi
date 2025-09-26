import type { ImageFileItem } from "@/Pages/RockImagePage";
import RockImagePage from "@/Pages/RockImagePage";

const files: ImageFileItem[] = [
  {
    id: "1",
    name: "Batugamping Bioklastik Kep. Seribu, Jakarta",
    url: "/assets/sedimentary-rock/Batugamping-Bioklastik-Kep. Seribu, Jakarta.jpg",
    route: "batugamping-bioklastik",
  },
  {
    id: "2",
    name: "Batugamping Kristalin Kep. Seribu, Jakarta",
    url: "/assets/sedimentary-rock/Batugamping-Kristalin-Kep. Seribu, Jakarta.jpg",
    route: "batugamping-kristalin",
  },
  {
    id: "3",
    name: "Batulanau Jakarta",
    url: "/assets/sedimentary-rock/Batulanau-Jakarta.jpg",
    route: "batulanau-jakarta",
  },
  {
    id: "4",
    name: "Batulempung Sumedang",
    url: "/assets/sedimentary-rock/Batulempung-Sumedang.jpeg",
    route: "batulempung-sumedang",
  },
  {
    id: "5",
    name: "Batupasir Sukabumi",
    url: "/assets/sedimentary-rock/Batupasir-Sukabumi.jpg",
    route: "batupasir-sukabumi",
  },
];

export default function SedimentaryImagePage() {
  return <RockImagePage title="Batuan Sedimen" files={files} />;
}
