/**
 * @file animation-kit 진입점 — 폴더 단위 이식용 밀키트
 */
export { default as MotionOutlet } from './components/MotionOutlet';
export type { MotionOutletProps } from './components/MotionOutlet';
export {
  default as MotionExclude,
  useMotionExcluded,
} from './components/MotionExclude';
export { default as MotionEnter } from './components/MotionEnter';
export { default as MotionPage } from './components/MotionPage';
export { default as Reveal } from './components/Reveal';
export { default as Stagger } from './components/Stagger';
export { default as FadeIn } from './components/FadeIn';
export { useRevealGate } from './hooks/useRevealGate';
export { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
export { MOTION_ENTER, MOTION_STAGGER } from './presets';
export {
  BulbFlicker,
  BorderLightning,
  NeonBreath,
  ShimmerScan,
  RingRipple,
  FloatBob,
  HeartbeatPulse,
  WarningBlink,
  RainbowBorder,
  SlideInUp,
  BounceIn,
  GlitchJitter,
  SoftShake,
  AuroraGlow,
  StarTwinkle,
  DashedMarch,
  TextShimmer,
  OrbitGlow,
  FrostPulse,
  ScanGrid,
  StatusPulse,
  FlipHover,
  BreatheScale,
  Spotlight,
  VignetteEdge,
  CornerBrackets,
  TypingDots,
  ZoomIn,
  FadeInDown,
  SlideInLeft,
  SlideInRight,
  PopIn,
  ElasticIn,
  Wobble,
  SpinSlow,
  FlashOnce,
  PulseRing,
  MOTION_EFFECT_DEMOS,
  MOTION_EFFECT_CATEGORIES,
  type MotionEffectDemo,
  type EffectProps,
} from './effects';
export { default as AnimationShowcase } from './showcase/AnimationShowcase';
