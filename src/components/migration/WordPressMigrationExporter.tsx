import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  generateMigrationPackage, 
  generateWordPressCSS, 
  generateWordPressPages,
  extractBusinessData,
  generateWordPressPluginRecommendations
} from "@/utils/wordpressMigrationHelper";
import { downloadFile } from "@/utils/migrationUtils";
import MigrationStatusBadge from "./shared/MigrationStatusBadge";
import ProcessingButton from "./shared/ProcessingButton";
import MigrationStrategySection from "./shared/MigrationStrategySection";
import PluginRecommendationsSection from "./shared/PluginRecommendationsSection";
import { BUSINESS_INFO } from "@/config/migrationConfig";

const WordPressMigrationExporter = () => {
  const [exportStatus, setExportStatus] = useState<'idle' | 'processing' | 'complete'>('idle');
  const [exportedFiles, setExportedFiles] = useState<string[]>([]);

  const exportMigrationPackage = async () => {
    setExportStatus('processing');
    setExportedFiles([]);

    try {
      const migrationData = generateMigrationPackage();
      
      // Export business data as JSON
      downloadFile(
        JSON.stringify(migrationData.businessData, null, 2),
        'wordpress-business-data.json',
        'application/json'
      );
      setExportedFiles(prev => [...prev, 'wordpress-business-data.json']);

      // Export pages as JSON
      downloadFile(
        JSON.stringify(migrationData.pages, null, 2),
        'wordpress-pages.json',
        'application/json'
      );
      setExportedFiles(prev => [...prev, 'wordpress-pages.json']);

      // Export CSS
      downloadFile(
        migrationData.css,
        'wordpress-theme-styles.css',
        'text/css'
      );
      setExportedFiles(prev => [...prev, 'wordpress-theme-styles.css']);

      // Export plugin recommendations
      downloadFile(
        JSON.stringify(migrationData.plugins, null, 2),
        'wordpress-plugin-recommendations.json',
        'application/json'
      );
      setExportedFiles(prev => [...prev, 'wordpress-plugin-recommendations.json']);

      // Export migration guide
      downloadFile(
        JSON.stringify(migrationData.migrationGuide, null, 2),
        'wordpress-migration-guide.json',
        'application/json'
      );
      setExportedFiles(prev => [...prev, 'wordpress-migration-guide.json']);

      // Export individual page HTML files
      migrationData.pages.forEach(page => {
        const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${page.title} - ${BUSINESS_INFO.name}</title>
    <meta name="description" content="${page.meta.description}">
    <meta name="keywords" content="${page.meta.keywords}">
    <link rel="stylesheet" href="wordpress-theme-styles.css">
</head>
<body>
    <div class="container">
        ${page.content}
    </div>
</body>
</html>`;
        
        downloadFile(
          htmlContent,
          `wordpress-${page.slug}-page.html`,
          'text/html'
        );
        setExportedFiles(prev => [...prev, `wordpress-${page.slug}-page.html`]);
      });

      // Export WordPress custom fields mapping
      const customFieldsMapping = {
        instructions: "Import these custom fields using Advanced Custom Fields (ACF) plugin",
        fields: migrationData.pages.reduce((acc, page) => {
          acc[page.slug] = page.customFields;
          return acc;
        }, {} as Record<string, any>)
      };

      downloadFile(
        JSON.stringify(customFieldsMapping, null, 2),
        'wordpress-custom-fields.json',
        'application/json'
      );
      setExportedFiles(prev => [...prev, 'wordpress-custom-fields.json']);

      setExportStatus('complete');
    } catch (error) {
      console.error('Export failed:', error);
      setExportStatus('idle');
    }
  };

  const migrationData = generateMigrationPackage();

  return (
    <div className="space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            WordPress Migration Exporter
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Export Status */}
            <div className="text-center">
              <div className="mb-4">
                <MigrationStatusBadge 
                  status={exportStatus}
                  idleText="Ready to Export"
                  processingText="Exporting Files..."
                  completeText="Export Complete!"
                />
              </div>
              
              <ProcessingButton
                isProcessing={exportStatus === 'processing'}
                processingText="Exporting..."
                idleText="Export WordPress Migration Package"
                onClick={exportMigrationPackage}
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                }
              />
            </div>

            {/* Exported Files */}
            {exportedFiles.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-semibold">Exported Files:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {exportedFiles.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm p-2 bg-green-50 border border-green-200 rounded">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{file}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <MigrationStrategySection />

            {/* Migration Guide Preview */}
            <div className="space-y-4">
              <h3 className="font-semibold">Migration Process Overview:</h3>
              <div className="space-y-2">
                {migrationData.migrationGuide.steps.map((step, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </div>
                    <span className="text-sm">{step.replace(/^\d+\.\s/, '')}</span>
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="text-center p-3 bg-white rounded border">
                  <div className="text-2xl font-bold text-blue-600">{migrationData.migrationGuide.estimatedTime}</div>
                  <div className="text-sm text-gray-600">Estimated Time</div>
                </div>
                <div className="text-center p-3 bg-white rounded border">
                  <div className="text-2xl font-bold text-orange-600">{migrationData.migrationGuide.difficulty}</div>
                  <div className="text-sm text-gray-600">Difficulty Level</div>
                </div>
                <div className="text-center p-3 bg-white rounded border">
                  <div className="text-2xl font-bold text-green-600">{migrationData.migrationGuide.requirements.length}</div>
                  <div className="text-sm text-gray-600">Requirements</div>
                </div>
              </div>
            </div>

            <PluginRecommendationsSection />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WordPressMigrationExporter;
