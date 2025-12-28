"use client";

import { useRef, useState, useEffect } from "react";
import { Palette, Trash2 } from "lucide-react";

interface DrawingCanvasProps {
  onCanvasChange: (dataUrl: string) => void;
}

export default function DrawingCanvas({ onCanvasChange }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState("#ff6b9d");
  const [brushSize, setBrushSize] = useState(5);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  const startDrawing = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setIsDrawing(true);

    const rect = canvas.getBoundingClientRect();
    const x =
      "touches" in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y =
      "touches" in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x =
      "touches" in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y =
      "touches" in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    ctx.stroke();

    // Update parent with canvas data
    onCanvasChange(canvas.toDataURL("image/png"));
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    onCanvasChange("");
  };

  return (
    <div className="mb-6">
      <label className="block font-caveat text-xl text-[#7a8450] mb-4">
        Draw Your Wish
      </label>

      <div className="flex flex-wrap items-center gap-4 mb-4 p-4 bg-white/50 rounded-xl">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-[#7a8450]" />
          <span className="font-caveat text-lg">Colors:</span>
          {["#ff6b9d", "#7a8450", "#ffc107", "#2196f3", "#000000"].map(
            (color) => (
              <button
                key={color}
                onClick={() => setBrushColor(color)}
                className={`w-8 h-8 rounded-full border-2 ${
                  brushColor === color
                    ? "border-white ring-2 ring-offset-1"
                    : "border-transparent"
                }`}
                style={{ backgroundColor: color }}
              />
            )
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-caveat text-lg">Brush Size:</span>
          <input
            type="range"
            min="1"
            max="20"
            value={brushSize}
            onChange={(e) => setBrushSize(parseInt(e.target.value))}
            className="w-32 accent-[#ff6b9d]"
          />
          <span className="font-caveat text-lg w-8">{brushSize}px</span>
        </div>

        <button
          onClick={clearCanvas}
          className="ml-auto flex items-center gap-2 px-4 py-2 bg-white/80 text-[#7a8450] rounded-lg hover:bg-white font-caveat text-lg"
        >
          <Trash2 className="w-5 h-5" />
          Clear
        </button>
      </div>

      <div className="relative border-2 border-dashed border-[#ffc1cc] rounded-xl overflow-hidden bg-white">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="w-full h-64 md:h-80 cursor-crosshair touch-none"
        />
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          {!isDrawing && (
            <p className="font-caveat text-2xl text-[#7a8450]/30">
              Draw your message here...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
