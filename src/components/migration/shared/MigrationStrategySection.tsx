
import React from "react";
import { WORDPRESS_MIGRATION_STRATEGY, BUSINESS_INFO } from "@/config/migrationConfig";

interface MigrationStrategySectionProps {
  showBusinessBenefits?: boolean;
  showTechnicalAdvantages?: boolean;
  className?: string;
}

export default function MigrationStrategySection({
  showBusinessBenefits = true,
  showTechnicalAdvantages = true,
  className = ""
}: MigrationStrategySectionProps) {
  return (
    <div className={`space-y-6 ${className}`}>
      {/* Migration Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="font-semibold text-blue-800 mb-2">🎯 WordPress Transition Strategy:</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            {WORDPRESS_MIGRATION_STRATEGY.goals.map((goal, index) => (
              <li key={index}>• {goal}</li>
            ))}
          </ul>
        </div>

        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-2">✅ Migration Goals Achieved:</h4>
          <ul className="text-sm text-green-700 space-y-1">
            {WORDPRESS_MIGRATION_STRATEGY.achievements.map((achievement, index) => (
              <li key={index}>• {achievement}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* WordPress Transition Benefits */}
      {(showBusinessBenefits || showTechnicalAdvantages) && (
        <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-4">🚀 Why WordPress for {BUSINESS_INFO.name}?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {showBusinessBenefits && (
              <div>
                <h4 className="font-medium text-blue-800 mb-2">Business Benefits:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  {WORDPRESS_MIGRATION_STRATEGY.businessBenefits.map((benefit, index) => (
                    <li key={index}>• {benefit}</li>
                  ))}
                </ul>
              </div>
            )}
            {showTechnicalAdvantages && (
              <div>
                <h4 className="font-medium text-green-800 mb-2">Technical Advantages:</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  {WORDPRESS_MIGRATION_STRATEGY.technicalAdvantages.map((advantage, index) => (
                    <li key={index}>• {advantage}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
