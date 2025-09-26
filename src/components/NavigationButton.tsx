import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";

export default function NavigationButton() {
  const navigate = useNavigate();

  return (
    <div className="mt-16 flex justify-center tracking-wide gap-10">
      <Button
        className="bg-[#F8B500] text-black text-2xl font-medium px-10 py-8 hover:bg-[#e28f00] uppercase shadow-lg cursor-pointer"
        onClick={() => navigate(-1)} // Kembali ke halaman sebelumnya
      >
        Kembali
      </Button>

      <Button
        className="bg-[#F8B500] text-black text-2xl font-medium px-10 py-8 hover:bg-[#e28f00] uppercase shadow-lg cursor-pointer"
        asChild
      >
        <Link to="/">Home</Link>
      </Button>
    </div>
  );
}
