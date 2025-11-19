'use client';

import { useEffect, useRef } from 'react';

export default function Home() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let glitchOffset = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    const drawGlitchLine = (x1, y1, x2, y2, offset = 0) => {
      if (Math.random() > 0.95) {
        ctx.save();
        ctx.translate(Math.random() * 4 - 2 + offset, 0);
        ctx.strokeStyle = `rgba(0, 255, 255, ${Math.random() * 0.3 + 0.1})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      }
    };

    const drawEmblem = (centerX, centerY, scale) => {
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.scale(scale, scale);

      // Background glow
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 200);
      gradient.addColorStop(0, 'rgba(0, 255, 255, 0.05)');
      gradient.addColorStop(0.5, 'rgba(255, 0, 255, 0.02)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(-300, -300, 600, 600);

      // Outer circle frame
      ctx.strokeStyle = '#0ff';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#0ff';
      ctx.shadowBlur = 15;
      ctx.beginPath();
      ctx.arc(0, 0, 150, 0, Math.PI * 2);
      ctx.stroke();

      // Inner hex frame
      ctx.strokeStyle = '#f0f';
      ctx.shadowColor = '#f0f';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 2;
        const x = Math.cos(angle) * 120;
        const y = Math.sin(angle) * 120;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();

      ctx.shadowBlur = 0;

      // Angel head (circular)
      ctx.fillStyle = '#1a1a1a';
      ctx.strokeStyle = '#0ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -30, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Halo (broken)
      ctx.strokeStyle = '#ff0';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#ff0';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(0, -30, 40, -Math.PI * 0.7, -Math.PI * 0.3, false);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -30, 40, Math.PI * 0.3, Math.PI * 0.7, false);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Angel body (triangular)
      ctx.fillStyle = '#0a0a0a';
      ctx.strokeStyle = '#0ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(-15, 40);
      ctx.lineTo(15, 40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Left wing (broken, jagged)
      ctx.strokeStyle = '#0ff';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#0ff';
      ctx.shadowBlur = 8;

      // Left wing main structure
      ctx.beginPath();
      ctx.moveTo(-15, 0);
      ctx.lineTo(-60, -20);
      ctx.lineTo(-80, -10);
      ctx.lineTo(-90, 10);
      ctx.stroke();

      // Left wing break lines
      ctx.strokeStyle = '#f0f';
      ctx.shadowColor = '#f0f';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-40, -15);
      ctx.lineTo(-45, -5);
      ctx.moveTo(-65, -5);
      ctx.lineTo(-70, 5);
      ctx.stroke();

      // Left wing feathers (fragmented)
      ctx.strokeStyle = '#0ff';
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-60 - i * 10, -20 + i * 10);
        ctx.lineTo(-65 - i * 10, -10 + i * 10);
        ctx.stroke();
      }

      // Right wing (broken, jagged)
      ctx.strokeStyle = '#0ff';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#0ff';
      ctx.shadowBlur = 8;

      // Right wing main structure
      ctx.beginPath();
      ctx.moveTo(15, 0);
      ctx.lineTo(60, -20);
      ctx.lineTo(80, -10);
      ctx.lineTo(90, 10);
      ctx.stroke();

      // Right wing break lines
      ctx.strokeStyle = '#f0f';
      ctx.shadowColor = '#f0f';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(40, -15);
      ctx.lineTo(45, -5);
      ctx.moveTo(65, -5);
      ctx.lineTo(70, 5);
      ctx.stroke();

      // Right wing feathers (fragmented)
      ctx.strokeStyle = '#0ff';
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(60 + i * 10, -20 + i * 10);
        ctx.lineTo(65 + i * 10, -10 + i * 10);
        ctx.stroke();
      }

      ctx.shadowBlur = 0;

      // BWA Letters integrated into design
      ctx.font = 'bold 48px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // B - top left
      ctx.fillStyle = '#0ff';
      ctx.shadowColor = '#0ff';
      ctx.shadowBlur = 15;
      ctx.fillText('B', -70, -80);

      // W - top right
      ctx.fillStyle = '#f0f';
      ctx.shadowColor = '#f0f';
      ctx.fillText('W', 70, -80);

      // A - bottom center
      ctx.fillStyle = '#ff0';
      ctx.shadowColor = '#ff0';
      ctx.fillText('A', 0, 80);

      ctx.shadowBlur = 0;

      // Glitch rectangles
      if (Math.random() > 0.7) {
        ctx.fillStyle = `rgba(0, 255, 255, ${Math.random() * 0.3})`;
        ctx.fillRect(-100 + Math.random() * 200, -100 + Math.random() * 200, 20, 2);
      }
      if (Math.random() > 0.7) {
        ctx.fillStyle = `rgba(255, 0, 255, ${Math.random() * 0.3})`;
        ctx.fillRect(-100 + Math.random() * 200, -100 + Math.random() * 200, 30, 2);
      }

      // Scan lines
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = -150; i < 150; i += 4) {
        ctx.beginPath();
        ctx.moveTo(-150, i);
        ctx.lineTo(150, i);
        ctx.stroke();
      }

      // Random glitch lines
      for (let i = 0; i < 5; i++) {
        drawGlitchLine(
          Math.random() * 300 - 150,
          Math.random() * 300 - 150,
          Math.random() * 300 - 150,
          Math.random() * 300 - 150,
          glitchOffset
        );
      }

      ctx.restore();
    };

    const animate = () => {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      glitchOffset = Math.random() > 0.9 ? Math.random() * 10 - 5 : 0;

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const scale = Math.min(canvas.width, canvas.height) / 400;

      drawEmblem(centerX, centerY, scale);

      // Subtitle text
      ctx.font = '14px monospace';
      ctx.fillStyle = '#0ff';
      ctx.textAlign = 'center';
      ctx.shadowColor = '#0ff';
      ctx.shadowBlur = 10;
      ctx.fillText('[ B R O K E N   W I N G S   A N G E L ]', centerX, centerY + 180 * scale);
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      margin: 0,
      padding: 0,
      overflow: 'hidden',
      background: '#000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%'
        }}
      />
    </div>
  );
}
