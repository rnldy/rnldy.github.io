export type TParticle = {
  x: number;
  startOffset: number;
  speed: number;
  size: number;
  opacity: number;
  phase: number;
  color: string;
  drift: number;
  twinkleSpeed: number;
};

export type TParticleRevealProps = {
  className?: string;
  particleCount?: number;
  duration?: number;
};

export type TCanvasDimensions = {
  width: number;
  height: number;
};

export type TDrawParticleFrameOptions = {
  ctx: CanvasRenderingContext2D;
  dimensions: TCanvasDimensions;
  particles: TParticle[];
  elapsed: number;
  duration: number;
  reducedMotion: boolean;
};

export type TCreateParticles = (
  count: number
) => TParticle[];

export type TResizeCanvas = (
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D
) => TCanvasDimensions;

export type TDrawParticleFrame = (
  options: TDrawParticleFrameOptions
) => void;

export type TRenderFrame = (
  time: number
) => void;
