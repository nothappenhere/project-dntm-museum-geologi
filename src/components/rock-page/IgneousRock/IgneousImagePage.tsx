import type { ImageFileItem } from "@/Pages/RockImagePage";
import RockImagePage from "@/Pages/RockImagePage";

const files: ImageFileItem[] = [
  {
    id: "1",
    name: "Basalt Bantimala",
    url: "/assets/igneous-rock/Basalt-Bantimala.jpg",
    route: "basalt-bantimala",
  },
  {
    id: "2",
    name: "Diorit Banjarnegara",
    url: "/assets/igneous-rock/Diorit-Banjarnegara.jpg",
    route: "diorit-banjarnegara",
  },
  {
    id: "3",
    name: "Gabbro Papua",
    url: "/assets/igneous-rock/Gabbro-Papua.jpg",
    route: "gabbro-papua",
  },
  {
    id: "4",
    name: "Granit Leuko Lampung",
    url: "/assets/igneous-rock/Granit-Leuko-Lampung.jpg",
    route: "granit-leuko-lampung",
  },
  {
    id: "5",
    name: "Tuff Riolitik Lampung",
    url: "/assets/igneous-rock/Tuff-Riolitik-Lampung.jpg",
    route: "tuff-riolitik-lampung",
  },
];

export default function IgneousImagePage() {
  return <RockImagePage title="Batuan Beku" files={files} />;
}
