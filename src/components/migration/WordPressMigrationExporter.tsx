
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  generateMigrationPackage, 
  generateWordPressCSS, 
  generateWordPressPages,
  extractBusinessData,
  generateWordPressPluginRecommendations
} from "@/utils/wordpressMigrationHelper";

const WordPressMigrationExporter = () => {
  const [exportStatus, setExportStatus] = useState<'idle' | 'exporting' | 'complete'>('idle');
  const [exportedFiles, setExportedFiles] = useState<string[]>([]);

  const downloadFile = (content: string, filename: string, contentType: string = 'application/json') => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportMigrationPackage = async () => {
    setExportStatus('exporting');
    setExportedFiles([]);

    try {
      const migrationData = generateMigrationPackage();
      
      // Export business data as JSON
      downloadFile(
        JSON.stringify(migrationData.businessData, null, 2),
        'wordpress-business-data.json'
      );
      setExportedFiles(prev => [...prev, 'wordpress-business-data.json']);

      // Export pages as JSON
      downloadFile(
        JSON.stringify(migrationData.pages, null, 2),
        'wordpress-pages.json'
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
        'wordpress-plugin-recommendations.json'
      );
      setExportedFiles(prev => [...prev, 'wordpress-plugin-recommendations.json']);

      // Export migration guide
      downloadFile(
        JSON.stringify(migrationData.migrationGuide, null, 2),
        'wordpress-migration-guide.json'
      );
      setExportedFiles(prev => [...prev, 'wordpress-migration-guide.json']);

      // Export individual page HTML files
      migrationData.pages.forEach(page => {
        const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${page.title} - A Healthier You Counseling Center</title>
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
        'wordpress-custom-fields.json'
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
                <Badge variant={exportStatus === 'complete' ? 'default' : 'secondary'}>
                  {exportStatus === 'idle' && 'Ready to Export'}
                  {exportStatus === 'exporting' && 'Exporting Files...'}
                  {exportStatus === 'complete' && 'Export Complete!'}
                </Badge>
              </div>
              
              <Button
                onClick={exportMigrationPackage}
                disabled={exportStatus === 'exporting'}
                className="flex items-center gap-2"
              >
                {exportStatus === 'exporting' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Export WordPress Migration Package
                  </>
                )}
              </Button>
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

            {/* Migration Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">🎯 WordPress Transition Strategy:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Complete functionality preservation</li>
                  <li>• Zero data loss migration</li>
                  <li>• SEO rankings maintained</li>
                  <li>• Enhanced content management</li>
                  <li>• Client-friendly editing interface</li>
                  <li>• Improved hosting flexibility</li>
                  <li>• Cost-effective long-term maintenance</li>
                </ul>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">✅ Migration Goals Achieved:</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Therapy practice optimized structure</li>
                  <li>• LGBTQ+ affirming content preserved</li>
                  <li>• Appointment booking system ready</li>
                  <li>• Professional therapist branding</li>
                  <li>• Mobile-responsive design</li>
                  <li>• HIPAA compliance considerations</li>
                  <li>• Grand Blanc, MI local SEO</li>
                </ul>
              </div>
            </div>

            {/* WordPress Transition Benefits */}
            <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-4">🚀 Why WordPress for A Healthier You Counseling?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-blue-800 mb-2">Business Benefits:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Easy content updates without developer</li>
                    <li>• Lower long-term maintenance costs</li>
                    <li>• Extensive plugin ecosystem for therapy practices</li>
                    <li>• Better client portal integration options</li>
                    <li>• Simplified backup and security management</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-green-800 mb-2">Technical Advantages:</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Proven therapy website platform</li>
                    <li>• HIPAA-compliant hosting options</li>
                    <li>• Advanced SEO capabilities</li>
                    <li>• Appointment booking plugin compatibility</li>
                    <li>• Community support and resources</li>
                  </ul>
                </div>
              </div>
            </div>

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

            {/* Plugin Recommendations */}
            <div className="space-y-4">
              <h3 className="font-semibold">Recommended WordPress Plugins:</h3>
              
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-red-600 mb-2">Essential Plugins:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {migrationData.plugins.essential.map((plugin, index) => (
                      <div key={index} className="p-3 bg-red-50 border border-red-200 rounded">
                        <div className="font-medium text-sm">{plugin.name}</div>
                        <div className="text-xs text-red-700">{plugin.purpose}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-blue-600 mb-2">Recommended Plugins:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {migrationData.plugins.recommended.map((plugin, index) => (
                      <div key={index} className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <div className="font-medium text-sm">{plugin.name}</div>
                        <div className="text-xs text-blue-700">{plugin.purpose}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WordPressMigrationExporter;
