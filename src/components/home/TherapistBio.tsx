
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

interface TherapistBioProps {
  name: string;
  credentials: string[];
  specialties: string[];
  imageUrl: string;
}

export default function TherapistBio({ name, credentials, specialties, imageUrl }: TherapistBioProps) {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl">
        <div className="text-center">
          <div className="relative w-32 h-32 md:w-40 md:h-40 mb-6">
            <Image
              src={imageUrl}
              alt={`Portrait of ${name}`}
              layout="fill"
              className="rounded-full object-cover"
            />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">{name}</h2>
          <p className="text-lg text-gray-500 mb-4">{credentials.join(", ")}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {specialties.slice(0, 5).map((specialty, index) => (
              <Badge key={index} variant="secondary" className="bg-emerald-100 text-emerald-800">
                {specialty}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}