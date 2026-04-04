"use client";

import { useEffect, useRef } from "react";

export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const context = ctx;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const mouse = { x: -1000, y: -1000 };
    const colors = [
      "rgba(202, 190, 255, ",
      "rgba(255, 182, 146, ",
      "rgba(168, 230, 207, ",
      "rgba(248, 224, 168, ",
      "rgba(255, 255, 255, ",
    ];

    class Shard {
      x = 0;
      y = 0;
      size = 0;
      angleX = 0;
      angleY = 0;
      rotateX = 0;
      rotateY = 0;
      vx = 0;
      vy = 0;
      points: Array<{ x: number; y: number }> = [];
      colorBase = colors[0];
      alpha = 0;
      brightness = 0;

      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 8 + 3;
        this.angleX = Math.random() * Math.PI * 2;
        this.angleY = Math.random() * Math.PI * 2;
        this.rotateX = (Math.random() - 0.5) * 0.04;
        this.rotateY = (Math.random() - 0.5) * 0.04;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;

        const sides = Math.floor(Math.random() * 3) + 3;
        this.points = [];
        for (let i = 0; i < sides; i += 1) {
          const angle = (i / sides) * Math.PI * 2;
          const radius = 0.5 + Math.random() * 0.5;
          this.points.push({
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius,
          });
        }

        this.colorBase = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.26 + 0.12;
        this.brightness = 0;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.angleX += this.rotateX;
        this.angleY += this.rotateY;

        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distSq = dx * dx + dy * dy;
        const influenceArea = 180 * 180;

        if (distSq < influenceArea) {
          const dist = Math.sqrt(distSq);
          const force = (180 - dist) / 180;
          this.brightness = force * 0.86;
          this.x += dx * 0.03 * force;
          this.y += dy * 0.03 * force;
          this.angleX += this.rotateX * 4;
          this.angleY += this.rotateY * 4;
        } else {
          this.brightness *= 0.92;
        }

        if (this.x < -30) this.x = width + 30;
        if (this.x > width + 30) this.x = -30;
        if (this.y < -30) this.y = height + 30;
        if (this.y > height + 30) this.y = -30;
      }

      draw() {
        const scaleX = Math.cos(this.angleX);
        const scaleY = Math.sin(this.angleY);

        context.save();
        context.translate(this.x, this.y);
        context.scale(scaleX, scaleY);

        context.beginPath();
        this.points.forEach((p, i) => {
          if (i === 0) context.moveTo(p.x * this.size, p.y * this.size);
          else context.lineTo(p.x * this.size, p.y * this.size);
        });
        context.closePath();

        const finalAlpha = Math.min(1, this.alpha + this.brightness);
        context.fillStyle = this.colorBase + finalAlpha + ")";

        if (this.brightness > 0.1) {
          context.shadowBlur = 15 * this.brightness;
          context.shadowColor = "white";
        } else {
          context.shadowBlur = 0;
        }

        context.fill();

        if (Math.abs(scaleX) < 0.1 || Math.abs(scaleY) < 0.1) {
          context.strokeStyle = `rgba(255, 255, 255, ${finalAlpha * 1.5})`;
          context.lineWidth = 1;
          context.stroke();
        }

        context.restore();
      }
    }

    let shards: Shard[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = window.devicePixelRatio || 1;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.scale(dpr, dpr);

      const count = Math.floor((width * height) / 5000);
      shards = Array.from({ length: count }, () => new Shard());
    };

    const animate = () => {
      context.fillStyle = "#0d0d15";
      context.fillRect(0, 0, width, height);

      shards.forEach((shard) => {
        shard.update();
        shard.draw();
      });

      rafId = window.requestAnimationFrame(animate);
    };

    const handleMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    resize();
    animate();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseout", handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseout", handleLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
}
