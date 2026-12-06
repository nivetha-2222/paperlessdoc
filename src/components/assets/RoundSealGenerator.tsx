'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface RoundSealGeneratorProps {
  initialCompanyName: string;
  onSave: (dataUrl: string, name: string) => Promise<void>;
}

export function RoundSealGenerator({ initialCompanyName, onSave }: RoundSealGeneratorProps) {
  const [companyName, setCompanyName] = useState(initialCompanyName || 'YOUR COMPANY NAME');
  const [bottomText, setBottomText] = useState('CHENNAI');
  const [textSpread, setTextSpread] = useState(60); // Percentage 10-100
  const [centerText, setCenterText] = useState('AUTHORIZED SIGNATORY');
  const [showCenterText, setShowCenterText] = useState(true);
  const [centerFontSize, setCenterFontSize] = useState(16);
  const [isGenerating, setIsGenerating] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drawSeal = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 300;
    canvas.width = size;
    canvas.height = size;
    const center = size / 2;
    const radius = 130;
    const textRadius = radius - 18;

    ctx.clearRect(0, 0, size, size);

    // Styling (Standard Indian Rubber Stamp Blue)
    ctx.strokeStyle = '#2563eb';
    ctx.fillStyle = '#2563eb';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Outer Circle
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, 2 * Math.PI);
    ctx.stroke();

    // Inner Circle
    ctx.beginPath();
    ctx.arc(center, center, radius - 35, 0, 2 * Math.PI);
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw Curved Text
    ctx.font = 'bold 22px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    ctx.save();
    ctx.translate(center, center);

    const topStr = companyName.toUpperCase();
    const botStr = bottomText.toUpperCase();
    const hasBottomText = botStr.length > 0;

    const spreadFactor = textSpread / 100;
    
    // Calculate final angles for star positioning
    let endAngleTop = 0;
    let endAngleBot = 0;

    // Draw Top Text
    if (topStr.length > 0) {
      const maxAvailableSpreadTop = hasBottomText ? Math.PI * 1.3 : Math.PI * 1.8;
      const topArcAngle = maxAvailableSpreadTop * spreadFactor;
      const angleStepTop = topArcAngle / Math.max(1, topStr.length - 1);
      const startAngleTop = -((topStr.length - 1) * angleStepTop) / 2; // Centered at 0 (Top)
      endAngleTop = Math.abs(startAngleTop);

      for (let i = 0; i < topStr.length; i++) {
        ctx.save();
        ctx.rotate(startAngleTop + i * angleStepTop);
        ctx.translate(0, -textRadius);
        ctx.fillText(topStr[i], 0, 0);
        ctx.restore();
      }
    }

    // Draw Bottom Text
    if (hasBottomText) {
      const maxAvailableSpreadBot = Math.PI * 1.2;
      const bottomArcAngle = maxAvailableSpreadBot * spreadFactor;
      const angleStepBot = bottomArcAngle / Math.max(1, botStr.length - 1);
      // Start from bottom-left (positive rotation) and move to bottom-right (negative rotation)
      const startAngleBot = ((botStr.length - 1) * angleStepBot) / 2; // Centered at 0 (Bottom)
      endAngleBot = Math.abs(startAngleBot);

      for (let i = 0; i < botStr.length; i++) {
        ctx.save();
        ctx.rotate(startAngleBot - i * angleStepBot); 
        ctx.translate(0, textRadius);
        ctx.fillText(botStr[i], 0, 0);
        ctx.restore();
      }

      // Dynamically calculate star positions based on text spread
      // Gap on the right is between endAngleTop and Math.PI - endAngleBot
      const rightStarAngle = (endAngleTop + (Math.PI - endAngleBot)) / 2;

      ctx.font = '20px Arial';
      
      // Right Star
      ctx.save();
      ctx.rotate(rightStarAngle);
      ctx.translate(0, -textRadius + 2);
      ctx.fillText('★', 0, 0);
      ctx.restore();

      // Left Star (mirrored angle)
      ctx.save();
      ctx.rotate(-rightStarAngle);
      ctx.translate(0, -textRadius + 2);
      ctx.fillText('★', 0, 0);
      ctx.restore();
    }

    ctx.restore();

    // Draw Center Text
    if (showCenterText && centerText) {
      ctx.font = `bold ${centerFontSize}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      const words = centerText.toUpperCase().split(' ').filter(w => w.trim() !== '');
      if (words.length > 1) {
        const lineHeight = centerFontSize + 4;
        const totalHeight = (words.length - 1) * lineHeight;
        const startY = center - totalHeight / 2;
        words.forEach((word, index) => {
          ctx.fillText(word, center, startY + index * lineHeight);
        });
      } else {
        ctx.fillText(centerText.toUpperCase(), center, center);
      }
    }
  };

  useEffect(() => {
    drawSeal();
  }, [companyName, centerText, bottomText, textSpread, showCenterText, centerFontSize]);

  const handleSave = async () => {
    if (!canvasRef.current) return;
    setIsGenerating(true);
    try {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      const nameSuffix = showCenterText ? (centerText ? ` (${centerText})` : '') : ' (Blank)';
      await onSave(dataUrl, `${companyName} Seal${nameSuffix}`);
    } catch (error) {
      console.error(error);
      alert('Failed to save seal');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border shadow-sm space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Digital Round Seal Generator</h2>
        <p className="text-sm text-zinc-500">Automatically generate a professional circular company stamp.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="space-y-4 flex-1">
          <div className="space-y-2">
            <Label>Company Name (Outer Ring Top)</Label>
            <Input 
              value={companyName} 
              onChange={(e) => setCompanyName(e.target.value)} 
              placeholder="e.g., YOUR COMPANY LTD"
              maxLength={40}
            />
          </div>
          <div className="space-y-2">
            <Label>City / Region (Outer Ring Bottom)</Label>
            <Input 
              value={bottomText} 
              onChange={(e) => setBottomText(e.target.value)} 
              placeholder="e.g., CHENNAI"
              maxLength={30}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-sm font-medium">Outer Ring Text Spread</Label>
              <span className="text-xs text-zinc-500">{textSpread}%</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="100" 
              value={textSpread} 
              onChange={(e) => setTextSpread(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          
          <div className="p-4 border rounded-lg bg-zinc-50 dark:bg-zinc-900 space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="showCenter" className="cursor-pointer">Show Center Text</Label>
              <input 
                type="checkbox"
                id="showCenter"
                checked={showCenterText} 
                onChange={(e) => setShowCenterText(e.target.checked)} 
                className="w-5 h-5 accent-blue-600 rounded border-zinc-300"
              />
            </div>
            {showCenterText && (
              <div className="space-y-4 pt-2">
                <Input 
                  value={centerText} 
                  onChange={(e) => setCenterText(e.target.value)} 
                  placeholder="e.g., AUTHORIZED SIGNATORY"
                  maxLength={40}
                />
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label className="text-xs text-zinc-500">Font Size</Label>
                    <span className="text-xs text-zinc-500">{centerFontSize}px</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="30" 
                    value={centerFontSize} 
                    onChange={(e) => setCenterFontSize(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>
              </div>
            )}
          </div>
          
          <Button onClick={handleSave} disabled={isGenerating} className="w-full">
            {isGenerating ? 'Saving...' : 'Save as Asset'}
          </Button>
        </div>

        <div className="flex-1 flex justify-center items-center bg-zinc-50 dark:bg-zinc-900 rounded-lg p-4 border border-dashed">
          <canvas ref={canvasRef} className="w-[250px] h-[250px]" />
        </div>
      </div>
    </div>
  );
}
