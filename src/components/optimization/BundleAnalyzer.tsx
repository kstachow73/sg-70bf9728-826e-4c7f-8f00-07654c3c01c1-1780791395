import React, { useState, useCallback, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart3, PieChart, TrendingUp, Package, AlertCircle, CheckCircle } from "lucide-react";

// Helper functions defined first to avoid initialization errors
const calculateTotalSize = (stats: any): number => {
  if (!stats?.assets) return 0;
  return stats.assets.reduce((total: number, asset: any) => total + (asset.size || 0), 0);
};

const calculateGzippedSize = (stats: any): number => {
  if (!stats?.assets) return 0;
  return Math.round(calculateTotalSize(stats) * 0.7); // Rough gzip estimation
};

const formatBytes = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

const analyzeChunks = (stats: any) => {
  if (!stats?.chunks) return [];
  return stats.chunks.map((chunk: any) => ({
    name: chunk.names?.[0] || "unnamed",
    size: chunk.size || 0,
    modules: chunk.modules?.length || 0
  })).sort((a: any, b: any) => b.size - a.size);
};

export default function BundleAnalyzer() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [bundleInfo, setBundleInfo] = useState<any>(null);
  const [optimizationSuggestions, setOptimizationSuggestions] = useState<string[]>([]);

  const analyzeBundleSize = useCallback(async () => {
    setIsAnalyzing(true);
    
    try {
      // Simulate bundle analysis since we can't access real webpack stats in browser
      const mockStats = {
        assets: [
          { name: "main.js", size: 245760 },
          { name: "vendor.js", size: 512000 },
          { name: "styles.css", size: 81920 },
          { name: "chunks/page.js", size: 163840 }
        ],
        chunks: [
          { names: ["main"], size: 245760, modules: 45 },
          { names: ["vendor"], size: 512000, modules: 120 },
          { names: ["page-1"], size: 81920, modules: 12 }
        ]
      };

      // Use helper functions that are now properly declared
      setBundleInfo({
        totalSize: calculateTotalSize(mockStats),
        gzippedSize: calculateGzippedSize(mockStats),
        assets: mockStats.assets,
        chunks: analyzeChunks(mockStats),
        moduleCount: mockStats.chunks.reduce((total: number, chunk: any) => total + (chunk.modules || 0), 0)
      });

      // Generate optimization suggestions
      const suggestions = [];
      if (calculateTotalSize(mockStats) > 500000) {
        suggestions.push("Consider code splitting for bundles over 500KB");
      }
      if (mockStats.assets.some((asset: any) => asset.size > 250000)) {
        suggestions.push("Large assets detected - implement lazy loading");
      }
      suggestions.push("Enable gzip compression on server");
      suggestions.push("Use dynamic imports for non-critical components");
      
      setOptimizationSuggestions(suggestions);
    } catch (error) {
      console.error("Bundle analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  }, []); // Fixed dependency array

  useEffect(() => {
    // Auto-analyze on component mount
    analyzeBundleSize();
  }, [analyzeBundleSize]);

  const getSizeColor = (size: number) => {
    if (size > 500000) return "text-red-600";
    if (size > 250000) return "text-yellow-600";
    return "text-green-600";
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="w-6 h-6 text-blue-600" />
          Bundle Size Analyzer
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-between items-center">
          <Button 
            onClick={analyzeBundleSize}
            disabled={isAnalyzing}
            className="flex items-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <BarChart3 className="w-4 h-4" />
                Analyze Bundle
              </>
            )}
          </Button>
          
          {bundleInfo && (
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-600">Analysis Complete</span>
            </div>
          )}
        </div>

        {bundleInfo && (
          <>
            {/* Bundle Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className={`text-2xl font-bold mb-1 ${getSizeColor(bundleInfo.totalSize)}`}>
                    {formatBytes(bundleInfo.totalSize)}
                  </div>
                  <div className="text-sm text-gray-600">Total Size</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold mb-1 text-blue-600">
                    {formatBytes(bundleInfo.gzippedSize)}
                  </div>
                  <div className="text-sm text-gray-600">Gzipped</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold mb-1 text-purple-600">
                    {bundleInfo.moduleCount}
                  </div>
                  <div className="text-sm text-gray-600">Modules</div>
                </CardContent>
              </Card>
            </div>

            {/* Assets Breakdown */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                Assets Breakdown
              </h3>
              
              <div className="space-y-2">
                {bundleInfo.assets.map((asset: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded">
                    <span className="font-medium">{asset.name}</span>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className={getSizeColor(asset.size)}>
                        {formatBytes(asset.size)}
                      </Badge>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ 
                            width: `${Math.min(100, (asset.size / bundleInfo.totalSize) * 100)}%` 
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chunk Analysis */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Chunk Analysis
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bundleInfo.chunks.map((chunk: any, index: number) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">{chunk.name}</h4>
                        <Badge variant="outline">{formatBytes(chunk.size)}</Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        {chunk.modules} modules
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Optimization Suggestions */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                Optimization Suggestions
              </h3>
              
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <ul className="space-y-2">
                  {optimizationSuggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-orange-800">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Performance Impact */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 mb-2">Performance Impact</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Load Time Estimate:</strong>
                  <div className="mt-1 space-y-1">
                    <div>3G: ~{Math.round(bundleInfo.totalSize / 50000)}s</div>
                    <div>4G: ~{Math.round(bundleInfo.totalSize / 200000)}s</div>
                    <div>WiFi: ~{Math.round(bundleInfo.totalSize / 1000000)}s</div>
                  </div>
                </div>
                <div>
                  <strong>Recommendations:</strong>
                  <div className="mt-1 space-y-1 text-blue-700">
                    <div>✓ Enable compression</div>
                    <div>✓ Use CDN for static assets</div>
                    <div>✓ Implement lazy loading</div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
