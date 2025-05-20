
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function MobileCTA() {
  return (
    <div className="md:hidden fixed bottom-4 right-4 z-30">
      <Button 
        asChild 
        className="bg-sage-600 hover:bg-sage-700 text-white shadow-lg rounded-full h-14 w-14 flex items-center justify-center"
      >
        <a href="tel:+18662272708" aria-label="Call us now to schedule an appointment">
          <Phone className="h-6 w-6" />
        </a>
      </Button>
    </div>
  );
}
