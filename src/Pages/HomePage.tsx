import { Link } from "react-router";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-end text-white relative"
      style={{ backgroundImage: "url('/background.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content */}
      <div className="relative z-10 max-w-xl top-40 right-[360px] text-black text-center tracking-widest">
        <Button className="cursor-pointer px-10 py-8 text-2xl" asChild>
          <Link to="/main">Mulai</Link>
        </Button>
      </div>
    </div>
  );
}
