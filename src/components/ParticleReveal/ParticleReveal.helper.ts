// Types
import type {
  TCreateParticles,
  TDrawParticleFrame,
  TParticle,
  TResizeCanvas
} from './ParticleReveal.type'

// Constants
import {
  DEFAULT_PARTICLE_COUNT,
  GLOW_COLOR,
  GLOW_MID_COLOR,
  GLOW_PULSE_AMOUNT,
  GLOW_PULSE_SPEED,
  GLOW_TRANSPARENT,
  MAX_DEVICE_PIXEL_RATIO,
  PARTICLE_COLORS,
  PARTICLE_GLOW_BLUR,
  PARTICLE_INITIAL_SPEED_BOOST,
  PARTICLE_MAX_DRIFT,
  PARTICLE_MAX_OPACITY,
  PARTICLE_MAX_SIZE,
  PARTICLE_MAX_SPEED,
  PARTICLE_MAX_TWINKLE_SPEED,
  PARTICLE_MIN_DRIFT,
  PARTICLE_MIN_OPACITY,
  PARTICLE_MIN_SIZE,
  PARTICLE_MIN_SPEED,
  PARTICLE_MIN_TWINKLE_SPEED,
  PARTICLE_SPEED_BOOST_DECAY,
  PARTICLE_TWINKLE_AMOUNT,
  PARTICLE_WRAP_PADDING,
  REVEAL_FADE_IN_DURATION
} from './ParticleReveal.constant'

/**
 * Returns only the fractional portion of a number.
 *
 * For example, FRACTION(3.75) returns 0.75.
 *
 * This helper produces a repeatable value between 0 (inclusive)
 * and 1 (exclusive), making it useful for generating varied
 * particle properties without calling Math.random().
 *
 * Deterministic values help prevent particles from changing
 * their properties unexpectedly between renders.
 */
const FRACTION = (value: number): number =>
  value - Math.floor(value)

/**
 * Creates the particle data used by the animation.
 *
 * Each particle receives its own horizontal position, speed,
 * size, opacity, color, drift, and twinkle behavior.
 *
 * The properties are derived from the particle's index using
 * deterministic calculations, so the same particle count
 * consistently produces the same particle configuration.
 *
 * @param count - Number of particles to create.
 * @returns An array containing the configuration for each particle.
 */
export const createParticles: TCreateParticles = (
  count = DEFAULT_PARTICLE_COUNT
): TParticle[] =>
  Array.from({ length: count }, (_, index) => {
    // Start at 1 so the seed calculations avoid an initial zero.
    const seed = index + 1

    // Generate repeatable values used to distribute particle properties.
    const position = FRACTION(seed * 0.61803398875)
    const speedSeed = FRACTION(seed * 0.7548776662)

    // Give each particle a distinct phase for its sine-wave animations.
    // This helps prevent all particles from drifting or twinkling together.
    const phase = seed * 2.3999632297

    return {
      // Normalize the horizontal position to the middle 90% of the canvas.
      // The value is multiplied by the actual canvas width during drawing.
      x: 0.05 + position * 0.9,

      // Initially distribute particles within the bottom 15% of the travel cycle.
      // They will rise and progressively spread throughout the viewport.
      startOffset: FRACTION(seed * 0.41421356237) * 0.15,

      // Choose a repeatable speed within the configured minimum and maximum.
      speed:
        PARTICLE_MIN_SPEED +
        speedSeed *
        (PARTICLE_MAX_SPEED - PARTICLE_MIN_SPEED),

      // Vary particle size to create a more natural mixture of sparkles.
      size:
        PARTICLE_MIN_SIZE +
        FRACTION(seed * 0.569840291) *
        (PARTICLE_MAX_SIZE - PARTICLE_MIN_SIZE),

      // Vary opacity so some particles appear brighter than others.
      opacity:
        PARTICLE_MIN_OPACITY +
        FRACTION(seed * 0.438579) *
        (PARTICLE_MAX_OPACITY - PARTICLE_MIN_OPACITY),

      // Store the phase used to offset the particle's drift and twinkle cycles.
      phase,

      // Cycle through the palette so particles use the configured brand colors.
      color: PARTICLE_COLORS[index % PARTICLE_COLORS.length],

      // Assign different horizontal drift amplitudes to individual particles.
      drift:
        PARTICLE_MIN_DRIFT +
        FRACTION(seed * 0.32360679775) *
        (PARTICLE_MAX_DRIFT - PARTICLE_MIN_DRIFT),

      // Give each particle its own twinkle frequency.
      twinkleSpeed:
        PARTICLE_MIN_TWINKLE_SPEED +
        FRACTION(seed * 0.2718281828) *
        (
          PARTICLE_MAX_TWINKLE_SPEED -
          PARTICLE_MIN_TWINKLE_SPEED
        )
    }
  })

/**
 * Resizes the canvas to match its displayed dimensions.
 *
 * A canvas has two sizes:
 * - CSS dimensions determine how large it appears on the page.
 * - Internal dimensions determine how many pixels it can draw.
 *
 * Multiplying the internal dimensions by the device pixel ratio
 * keeps the animation sharp on high-density displays.
 *
 * The pixel ratio is capped to limit rendering cost on devices
 * that report very high pixel densities.
 *
 * @param canvas - The canvas element being resized.
 * @param ctx - The 2D rendering context used to draw on the canvas.
 * @returns The canvas dimensions in CSS pixels.
 */
export const resizeCanvas: TResizeCanvas = (canvas, ctx) => {
  // Read the element's displayed size, excluding device pixel scaling.
  const rect = canvas.getBoundingClientRect()

  const width = rect.width
  const height = rect.height

  // Limit the device pixel ratio to balance sharpness and performance.
  const dpr = Math.min(
    window.devicePixelRatio || 1,
    MAX_DEVICE_PIXEL_RATIO
  )

  // Set the canvas's internal resolution.
  // Assigning these properties resets the canvas drawing state.
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)

  // Scale drawing coordinates so they can continue using CSS pixels.
  // For example, x = 100 still means 100 CSS pixels, not 100 device pixels.
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  return { width, height }
}

/**
 * Draws one complete frame of the particle animation.
 *
 * This function does not schedule the next animation frame.
 * The component's requestAnimationFrame loop calls it repeatedly.
 *
 * Every frame clears the previous drawing, renders the background glow,
 * calculates each particle's position and opacity, and draws the particles.
 *
 * @param options - Canvas, dimensions, particle data, and animation settings.
 */
export const drawParticleFrame: TDrawParticleFrame = (options) => {
  const {
    ctx,
    dimensions,
    particles,
    elapsed,
    duration,
    reducedMotion
  } = options

  const { width, height } = dimensions

  // Remove the previous frame so particles do not leave unwanted trails.
  ctx.clearRect(0, 0, width, height)

  // Convert elapsed time from milliseconds to seconds.
  // Particle speeds and oscillation frequencies use seconds.
  const elapsedSeconds = elapsed / 1000

  // Calculate reveal progress from 0 to 1.
  // Math.max prevents division by zero when duration is 0 or negative.
  const revealProgress = Math.min(
    elapsed / Math.max(duration, 1),
    1
  )

  // Fade particles in during the initial reveal.
  // Reduced-motion mode uses a fixed opacity multiplier instead of animating.
  const fadeIn = reducedMotion
    ? 0.65
    : Math.min(
      1,
      revealProgress / REVEAL_FADE_IN_DURATION
    )

  // Create a subtle breathing effect by gently varying the glow's size.
  // Reduced-motion mode keeps the glow steady.
  const pulse = reducedMotion
    ? 1
    : 1 +
    Math.sin(elapsedSeconds * GLOW_PULSE_SPEED) *
    GLOW_PULSE_AMOUNT

  // Base the glow radius on the smaller canvas dimension so it scales
  // proportionally across different viewport sizes.
  const glowRadius = Math.max(
    1,
    Math.min(width, height) * 0.35
  )

  // Create a radial gradient centered near the bottom of the canvas.
  // Its colors transition from a brighter center to transparent edges.
  const glow = ctx.createRadialGradient(
    width / 2,
    height * 0.8,
    0,
    width / 2,
    height * 0.8,
    glowRadius * pulse
  )

  // Define the gradient's color stops from center to edge.
  glow.addColorStop(0, GLOW_COLOR)
  glow.addColorStop(0.45, GLOW_MID_COLOR)
  glow.addColorStop(1, GLOW_TRANSPARENT)

  // Fill the canvas with the gradient.
  // The transparent edges let the underlying page remain visible.
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)

  // Calculate and draw each particle independently.
  particles.forEach((particle) => {
    // Apply a temporary speed boost at the beginning of the animation.
    //
    // The exponential term makes the boost gradually decay over time.
    // Eventually, acceleratedTime increases at approximately the same
    // rate as elapsedSeconds, so the particle returns to its base speed.
    //
    // This uses elapsed time rather than frame count, keeping the motion
    // independent of how frequently the browser renders frames.
    const acceleratedTime =
      elapsedSeconds +
      (PARTICLE_INITIAL_SPEED_BOOST - 1) *
      PARTICLE_SPEED_BOOST_DECAY *
      (
        1 -
        Math.exp(
          -elapsedSeconds / PARTICLE_SPEED_BOOST_DECAY
        )
      )

    // Add padding above and below the canvas.
    // This gives particles room to move beyond the visible edges before
    // wrapping around to the opposite side.
    const cycleLength =
      height + PARTICLE_WRAP_PADDING * 2;

    // Calculate the particle's total vertical travel.
    // startOffset determines its initial position, while acceleratedTime
    // and speed determine how far it has moved since the animation began.
    const travelDistance =
      particle.startOffset * cycleLength +
      acceleratedTime * particle.speed;

    // Wrap the travel distance into one complete vertical cycle.
    // The modulo operation allows particles to loop indefinitely.
    const wrappedDistance =
      travelDistance % cycleLength;

    // Convert the wrapped distance into a canvas Y coordinate.
    // Larger travel distances move particles upward.
    const y =
      height + PARTICLE_WRAP_PADDING - wrappedDistance;

    // Calculate smooth horizontal movement using a sine wave.
    // Each particle has its own phase and drift amplitude, avoiding
    // random per-frame changes that could make the animation jitter.
    // Reduced-motion mode disables the sideways movement.
    const wobble = reducedMotion
      ? 0
      : Math.sin(
      elapsedSeconds * 0.7 + particle.phase
    ) * particle.drift

    // Convert the normalized horizontal position into canvas coordinates
    // and add the horizontal drift.
    const x = particle.x * width + wobble

    // Animate particle brightness with a smooth sine wave.
    // The twinkle amount controls how much opacity varies over time.
    // Reduced-motion mode uses a stable brightness multiplier.
    const twinkle = reducedMotion
      ? 0.85
      : 1 -
      PARTICLE_TWINKLE_AMOUNT *
      (
        0.5 +
        0.5 *
        Math.sin(
          elapsedSeconds * particle.twinkleSpeed +
          particle.phase
        )
      )

    // Combine the particle's base opacity with the reveal and twinkle effects.
    // globalAlpha affects subsequent canvas drawing operations.
    ctx.globalAlpha = particle.opacity * fadeIn * twinkle

    // Set the particle's fill color and matching glow color.
    ctx.fillStyle = particle.color
    ctx.shadowBlur = PARTICLE_GLOW_BLUR
    ctx.shadowColor = particle.color

    // Draw the particle as a filled circle.
    // The particle's size determines its radius.
    ctx.beginPath()
    ctx.arc(x, y, particle.size, 0, Math.PI * 2)
    ctx.fill()
  })

  // Restore the default alpha and shadow settings.
  // This prevents particle styling from leaking into other canvas drawing.
  ctx.globalAlpha = 1
  ctx.shadowBlur = 0
}
