import { Link } from "react-router";
import NavigationButton from "@/components/NavigationButton";

export type ImageFileItem = {
  id: string;
  name: string;
  url: string;
  route: string;
};

type Props = {
  title: string;
  files: ImageFileItem[];
};

function chunkArray<T>(arr: T[], size: number): T[][] {
  return arr.reduce((acc: T[][], _, i) => {
    if (i % size === 0) acc.push(arr.slice(i, i + size));
    return acc;
  }, []);
}

export default function RockImagePage({ title, files }: Props) {
  const chunkedFiles = chunkArray(files, 3);

  return (
    <div className="min-h-screen bg-[#121212] text-white pb-12">
      {/* Header */}
      <div className="bg-[#F8B500] py-6 text-center mb-10">
        <h1 className="text-4xl font-bold text-black uppercase tracking-wide">
          {title}
        </h1>
      </div>

      {/* Grid Batuan */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {chunkedFiles.map((group, index) => (
          <div key={index} className="flex gap-10 flex-wrap justify-center">
            {group.map((file) => (
              <Link to={file.route} key={file.id} className="w-full sm:w-64">
                <div className="relative aspect-square rounded-sm">
                  <img
                    src={file.url}
                    alt={file.name}
                    className="size-full rounded-[inherit] object-cover cursor-pointer"
                  />
                  <p className="text-center mt-4 text-xl font-bold">
                    {file.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ))}
      </div>

      {/* Navigation Button */}
      <NavigationButton />
    </div>
  );
}
