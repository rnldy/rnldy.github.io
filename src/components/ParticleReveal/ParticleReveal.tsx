"use client";

import { useEffect, useRef } from "react";

import {
  DEFAULT_ANIMATION_DURATION,
  DEFAULT_PARTICLE_COUNT,
} from "./ParticleReveal.constant";

import {
  createParticles,
  drawParticleFrame,
  resizeCanvas,
} from "./ParticleReveal.helper";

import type {
  TCanvasDimensions,
  TParticleRevealProps,
  TRenderFrame,
} from "./ParticleReveal.type";

import styles from "./styles.module.css";

const ParticleReveal = (props: TParticleRevealProps) => {
  const {
    className,
    particleCount = DEFAULT_PARTICLE_COUNT,
    duration = DEFAULT_ANIMATION_DURATION,
  } = props

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const particles = createParticles(particleCount);

    let dimensions: TCanvasDimensions = {
      width: 0,
      height: 0,
    };

    let startTime: number | null = null;
    let frameId = 0;
    let isVisible =
      document.visibilityState === "visible";
    let isDisposed = false;

    const drawStaticFrame = () => {
      drawParticleFrame({
        ctx,
        dimensions,
        particles,
        elapsed: duration,
        duration,
        reducedMotion: true,
      });
    };

    const resize = () => {
      dimensions = resizeCanvas(canvas, ctx);

      if (reducedMotion) {
        drawStaticFrame();
      }
    };

    const render: TRenderFrame = (time) => {
      if (isDisposed || !isVisible) return;

      if (startTime === null) {
        startTime = time;
      }

      const elapsed = time - startTime;

      drawParticleFrame({
        ctx,
        dimensions,
        particles,
        elapsed,
        duration,
        reducedMotion: false,
      });

      // Keep the particles alive after the initial reveal.
      frameId = requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      isVisible =
        document.visibilityState === "visible";

      cancelAnimationFrame(frameId);

      if (isVisible && !reducedMotion) {
        frameId = requestAnimationFrame(render);
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    resize();

    if (reducedMotion) {
      drawStaticFrame();
    } else if (isVisible) {
      frameId = requestAnimationFrame(render);
    }

    return () => {
      isDisposed = true;

      cancelAnimationFrame(frameId);
      observer.disconnect();

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [particleCount, duration]);

  return (
    <div
      aria-hidden="true"
      className={[styles.particle_root, className]
      .filter(Boolean)
      .join(" ")}
    >
      <canvas
        ref={canvasRef}
        className={styles.canvas}
      />
    </div>
  );
};

export default ParticleReveal;
