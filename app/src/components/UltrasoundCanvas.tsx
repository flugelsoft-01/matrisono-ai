import React, { useEffect, useRef } from 'react';
import { BiometryMeasurements, ScanWindow } from '../types';

interface UltrasoundCanvasProps {
  measurements: BiometryMeasurements;
  scanWindow: ScanWindow;
  uploadedImageUrl?: string;
  showCalipers?: boolean;
}

export const UltrasoundCanvas: React.FC<UltrasoundCanvasProps> = ({
  measurements,
  scanWindow,
  uploadedImageUrl,
  showCalipers = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (uploadedImageUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Background black
    ctx.fillStyle = '#05080d';
    ctx.fillRect(0, 0, w, h);

    // Clip to curved sector fan
    ctx.save();
    ctx.beginPath();
    const originX = w / 2;
    const originY = 18;
    const radius = h - 28;
    ctx.moveTo(originX, originY);
    ctx.arc(originX, originY, radius, Math.PI * 0.22, Math.PI * 0.78);
    ctx.closePath();
    ctx.clip();

    // Radial gradient for tissue attenuation
    const grad = ctx.createRadialGradient(originX, originY + 30, 20, originX, originY + 60, radius);
    grad.addColorStop(0, '#2a3441');
    grad.addColorStop(0.45, '#19212c');
    grad.addColorStop(1, '#0b1017');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Deterministic ultrasound speckle noise
    for (let i = 0; i < 4200; i++) {
      const rx = ((i * 7919) % w);
      const ry = ((i * 6271) % h);
      const alpha = ((i * 17) % 10) / 45;
      ctx.fillStyle = `rgba(210, 225, 240, ${alpha})`;
      ctx.fillRect(rx, ry, 1.5, 1.5);
    }

    // Amniotic sac (hypoechoic dark region)
    ctx.fillStyle = '#070b11';
    ctx.beginPath();
    ctx.ellipse(w / 2, h * 0.56, 138, 86, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Placenta echogenic band
    ctx.fillStyle = 'rgba(180, 195, 210, 0.25)';
    ctx.beginPath();
    if (measurements.placentaSite === 'Low-Lying / Marginal') {
      ctx.ellipse(w * 0.62, h * 0.74, 72, 20, -0.25, 0, Math.PI * 2);
    } else if (measurements.placentaSite === 'Anterior') {
      ctx.ellipse(w * 0.5, h * 0.32, 85, 18, 0, 0, Math.PI * 2);
    } else {
      ctx.ellipse(w * 0.48, h * 0.78, 82, 18, 0.1, 0, Math.PI * 2);
    }
    ctx.fill();

    // Fetal Cranium (echogenic oval)
    const headX = measurements.presentation === 'Breech' ? w * 0.61 : w * 0.41;
    const headY = h * 0.53;
    const headRx = scanWindow === 'Early (8-13w)' ? 26 : 46;
    const headRy = scanWindow === 'Early (8-13w)' ? 22 : 37;

    ctx.strokeStyle = 'rgba(235, 244, 255, 0.85)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(headX, headY, headRx, headRy, -0.15, 0, Math.PI * 2);
    ctx.stroke();

    // Midline falx
    ctx.strokeStyle = 'rgba(200, 218, 235, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(headX - headRx + 6, headY + 4);
    ctx.lineTo(headX + headRx - 6, headY - 4);
    ctx.stroke();

    // Fetal Abdomen / Body
    const bodyX = measurements.presentation === 'Breech' ? w * 0.41 : w * 0.6;
    const bodyY = h * 0.58;
    ctx.strokeStyle = 'rgba(215, 228, 242, 0.65)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(bodyX, bodyY, headRx * 0.9, headRy * 0.85, 0.2, 0, Math.PI * 2);
    ctx.stroke();

    // Femur echogenic line
    ctx.strokeStyle = 'rgba(245, 250, 255, 0.9)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(bodyX - 18, bodyY + 34);
    ctx.lineTo(bodyX + 26, bodyY + 40);
    ctx.stroke();

    // AI Caliper Overlays
    if (showCalipers) {
      ctx.strokeStyle = '#38bdf8';
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.6;
      // BPD caliper
      ctx.beginPath();
      ctx.moveTo(headX, headY - headRy);
      ctx.lineTo(headX, headY + headRy);
      ctx.stroke();

      // FL caliper
      ctx.strokeStyle = '#34d399';
      ctx.beginPath();
      ctx.moveTo(bodyX - 18, bodyY + 34);
      ctx.lineTo(bodyX + 26, bodyY + 40);
      ctx.stroke();
      ctx.setLineDash([]);

      // Caliper labels
      ctx.font = 'bold 11px monospace';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`BPD ${measurements.bpdMm}mm`, headX - 28, headY - headRy - 8);
      ctx.fillStyle = '#34d399';
      ctx.fillText(`FL ${measurements.flMm}mm`, bodyX - 16, bodyY + 56);
    }

    ctx.restore();

    // Depth scale ticks on right
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px monospace';
    for (let d = 0; d <= 16; d += 4) {
      const y = 38 + (d / 16) * (h - 60);
      ctx.fillRect(w - 28, y, 6, 1);
      ctx.fillText(`${d}cm`, w - 20, y + 3);
    }

    // Top HUD
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '11px monospace';
    ctx.fillText('OB-POCUS 3.5MHz | MI 0.8 | TIs 0.4', 12, 18);
    ctx.fillStyle = '#10b981';
    ctx.fillText('PC-PNDT LOCK: ACTIVE', w - 150, 18);
  }, [measurements, scanWindow, uploadedImageUrl, showCalipers]);

  if (uploadedImageUrl) {
    return (
      <div className="relative rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
        <img
          src={uploadedImageUrl}
          alt="Uploaded Obstetric Ultrasound Frame"
          className="w-full h-64 object-contain bg-black"
        />
        <div className="absolute top-2 right-2 bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono px-2 py-0.5 rounded">
          PC-PNDT LOCK: ACTIVE
        </div>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      width={460}
      height={270}
      className="w-full h-auto rounded-xl border border-slate-800 bg-slate-950 shadow-inner"
    />
  );
};
