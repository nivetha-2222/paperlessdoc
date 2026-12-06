'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SmartSignatureUploaderProps {
  onSave: (dataUrl: string, name: string) => Promise<void>;
}

export function SmartSignatureUploader({ onSave }: SmartSignatureUploaderProps) {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [threshold, setThreshold] = useState(200); // 0-255, pixels brighter than this will be removed
  const [isSaving, setIsSaving] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setOriginalImage(img);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const processImage = () => {
    const canvas = canvasRef.current;
    if (!canvas || !originalImage) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions to match image but scale down if too large
    const MAX_WIDTH = 600;
    let width = originalImage.width;
    let height = originalImage.height;
    
    if (width > MAX_WIDTH) {
      height = height * (MAX_WIDTH / width);
      width = MAX_WIDTH;
    }

    canvas.width = width;
    canvas.height = height;

    // Draw original
    ctx.drawImage(originalImage, 0, 0, width, height);

    // Get pixels
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    // Remove background based on threshold
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      // Calculate brightness
      const brightness = (r + g + b) / 3;
      
      if (brightness > threshold) {
        data[i + 3] = 0; // Set alpha to 0 (transparent)
      } else {
        // Darken the signature to make it pop (optional, but good for scans)
        data[i] = Math.max(0, r - 50);
        data[i + 1] = Math.max(0, g - 50);
        data[i + 2] = Math.max(0, b - 50);
      }
    }

    ctx.putImageData(imageData, 0, 0);
  };

  useEffect(() => {
    processImage();
  }, [originalImage, threshold]);

  const handleSave = async () => {
    if (!canvasRef.current) return;
    setIsSaving(true);
    try {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      await onSave(dataUrl, 'Signature ' + new Date().toLocaleDateString());
      setOriginalImage(null); // Reset
    } catch (error) {
      console.error(error);
      alert('Failed to save signature');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border shadow-sm space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Smart Signature Scanner</h2>
        <p className="text-sm text-zinc-500">Upload a photo of your signature (JPG/PNG). We&apos;ll automatically remove the paper background to make a clean, transparent digital signature.</p>
      </div>

      <div className="space-y-4">
        <Input type="file" accept="image/*" onChange={handleFileUpload} />
        
        {originalImage && (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>Background Removal Sensitivity</Label>
                <span className="text-xs text-zinc-500">{threshold}</span>
              </div>
              <input 
                type="range" 
                min="0" max="255" 
                value={threshold} 
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full"
              />
              <p className="text-xs text-zinc-500">Adjust the slider until the paper background disappears but the pen strokes remain sharp.</p>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-900 border border-dashed rounded-lg p-4 flex justify-center items-center checkerboard-bg">
              <canvas ref={canvasRef} className="max-w-full h-auto object-contain max-h-[300px]" />
            </div>

            <Button onClick={handleSave} disabled={isSaving} className="w-full">
              {isSaving ? 'Saving...' : 'Save Clean Signature to Assets'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
