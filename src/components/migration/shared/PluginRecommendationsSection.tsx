
import React from "react";
import { PLUGIN_RECOMMENDATIONS } from "@/config/migrationConfig";

export default function PluginRecommendationsSection() {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold">Recommended WordPress Plugins:</h3>
      
      <div className="space-y-3">
        <div>
          <h4 className="font-medium text-red-600 mb-2">Essential Plugins:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {PLUGIN_RECOMMENDATIONS.essential.map((plugin, index) => (
              <div key={index} className="p-3 bg-red-50 border border-red-200 rounded">
                <div className="font-medium text-sm">{plugin.name}</div>
                <div className="text-xs text-red-700">{plugin.purpose}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium text-blue-600 mb-2">Recommended Plugins:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {PLUGIN_RECOMMENDATIONS.recommended.map((plugin, index) => (
              <div key={index} className="p-3 bg-blue-50 border border-blue-200 rounded">
                <div className="font-medium text-sm">{plugin.name}</div>
                <div className="text-xs text-blue-700">{plugin.purpose}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
