"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 120; // 0 to 119

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload all images on mount
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      // Format number to 3 digits (e.g., 001, 012, 119)
      const numStr = i.toString().padStart(3, "0");
      img.src = `/sequence/frame_${numStr}_delay-0.066s.png`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          setImagesLoaded(true);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  // Set the initial canvas scale/context and draw the first frame
  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      // Set canvas full resolution for object-fit "cover" effect
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      const img = images[0];
      if (!img) return;

      drawImageProp(ctx, img, 0, 0, canvas.width, canvas.height);
    };

    render();
    window.addEventListener("resize", render);
    return () => window.removeEventListener("resize", render);
  }, [imagesLoaded, images]);

  // Update canvas on scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!imagesLoaded || !canvasRef.current) return;

    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    const frameIndex = Math.floor(latest * (FRAME_COUNT - 1));
    const img = images[frameIndex];

    if (img) {
      drawImageProp(ctx, img, 0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  });

  return (
    // 500vh ensures a long scroll area
    <div ref={containerRef} className="h-[500vh] w-full relative bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center text-white z-50">
             <div className="flex flex-col items-center gap-4">
                 <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                 <p className="text-sm tracking-widest uppercase font-medium">Loading Experience...</p>
             </div>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />
        {/* Dimmer overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-80 pointer-events-none" />
        <div className="absolute inset-0 bg-[#121212]/30 pointer-events-none mix-blend-multiply" />
      </div>
    </div>
  );
}

/**
 * Utility to replicate `object-fit: cover` on canvas
 * Draws an image into a canvas context, scaling and cropping to fill the destination area.
 */
function drawImageProp(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number, offsetX = 0.5, offsetY = 0.5) {
  if (arguments.length === 2) {
    x = y = 0;
    w = ctx.canvas.width;
    h = ctx.canvas.height;
  }

  /// default offset is center
  offsetX = typeof offsetX === "number" ? offsetX : 0.5;
  offsetY = typeof offsetY === "number" ? offsetY : 0.5;

  /// keep bounds [0.0, 1.0]
  if (offsetX < 0) offsetX = 0;
  if (offsetY < 0) offsetY = 0;
  if (offsetX > 1) offsetX = 1;
  if (offsetY > 1) offsetY = 1;

  let iw = img.width,
      ih = img.height,
      r = Math.max(w / iw, h / ih),
      nw = iw * r,
      nh = ih * r,
      cx = (w - nw) * offsetX,
      cy = (h - nh) * offsetY;

  ctx.clearRect(x, y, w, h);
  ctx.drawImage(img, 0, 0, iw, ih, x + cx, y + cy, nw, nh);
}
