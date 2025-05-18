
import ClientOnly from "@/components/ClientOnly";

export default function AppointmentWidget() {
  return (
    <ClientOnly fallback={<div className="h-12 bg-amber-100 rounded flex items-center justify-center">Loading appointment scheduler...</div>}>
      <div className="flex flex-col items-center">
        <a 
          href="https://monarch.health/therapist/amanda-morgan-lmsw-grand-blanc-mi" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="w-full mb-4"
        >
          <button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-md transition-colors">
            Schedule on Monarch
          </button>
        </a>
        <p className="text-sm text-gray-500 text-center">
          Click to schedule your appointment through our secure online portal
        </p>
      </div>
    </ClientOnly>
  );
}
