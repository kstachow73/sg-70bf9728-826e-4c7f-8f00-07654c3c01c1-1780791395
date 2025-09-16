import { useEffect, useState, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";

const BundleAnalyzer = () => {
  const [bundleInfo, setBundleInfo] = useState({
    totalSize: 0,
    gzippedSize: 0,
    chunks: [],
  });

  const calculateTotalSize = useCallback((stats: any) => {
    return stats.assets?.reduce((total: number, asset: any) => total + asset.size, 0) || 0;
  }, []);

  const calculateGzippedSize = useCallback((stats: any) => {
    // Estimate 30% compression, since we can't actually gzip in the browser
    return Math.round(calculateTotalSize(stats) * 0.3);
  }, [calculateTotalSize]);

  const extractChunkInfo = useCallback((stats: any) => {
    return stats.chunks?.map((chunk: any) => ({
      id: chunk.id,
      size: chunk.size,
      files: chunk.files,
    })) || [];
  }, []);

  const analyzeBundleSize = useCallback(async () => {
    try {
      // In a real scenario, you'd fetch webpack stats JSON
      // For this demo, we'll simulate it.
      const response = await fetch("/_next/static/development/_buildManifest.js"); // Using a real dev file as a proxy
      if (response.ok) {
        // Mocking stats as we can't get real webpack stats easily on client-side
        const mockStats = {
          assets: [
            { name: "main.js", size: 150000 },
            { name: "vendor.js", size: 350000 },
            { name: "page.js", size: 50000 },
          ],
          chunks: [
            { id: "main", size: 150000, files: ["main.js"] },
            { id: "vendor", size: 350000, files: ["vendor.js"] },
            { id: "page", size: 50000, files: ["page.js"] },
          ],
        };
        setBundleInfo({
          totalSize: calculateTotalSize(mockStats),
          gzippedSize: calculateGzippedSize(mockStats),
          chunks: extractChunkInfo(mockStats),
        });
      }
    } catch (error) {
      console.log("Bundle analysis not available or failed.", error);
    }
  }, [calculateTotalSize, calculateGzippedSize, extractChunkInfo]);

  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      analyzeBundleSize();
    }
  }, [analyzeBundleSize]);

  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border z-50 max-w-sm">
      <h3 className="font-bold text-sm mb-2">Bundle Analysis (Dev)</h3>
      {bundleInfo.totalSize > 0 ? (
        <div className="text-xs space-y-1">
          <div>Total: <span className="font-semibold">{(bundleInfo.totalSize / 1024).toFixed(1)}KB</span></div>
          <div>Gzipped (est.): <span className="font-semibold">{(bundleInfo.gzippedSize / 1024).toFixed(1)}KB</span></div>
          <div>Chunks: <span className="font-semibold">{bundleInfo.chunks.length}</span></div>
        </div>
      ) : (
        <div className="text-xs text-gray-500">Analyzing...</div>
      )}
    </div>
  );
};

export default BundleAnalyzer;
