
import React from "react";
import { THEME_FEATURES } from "@/config/migrationConfig";

export default function ThemeFeaturesSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
        <h4 className="font-semibold text-purple-800 mb-2">🎨 Therapy Practice Theme Features:</h4>
        <ul className="text-sm text-purple-700 space-y-1">
          {THEME_FEATURES.therapy.map((feature, index) => (
            <li key={index}>• {feature}</li>
          ))}
        </ul>
      </div>

      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
        <h4 className="font-semibold text-green-800 mb-2">⚡ WordPress Transition Ready:</h4>
        <ul className="text-sm text-green-700 space-y-1">
          {THEME_FEATURES.transition.map((feature, index) => (
            <li key={index}>• {feature}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
