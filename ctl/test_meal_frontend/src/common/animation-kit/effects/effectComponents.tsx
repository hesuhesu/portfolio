/**
 * @file 효과 컴포넌트 구현
 * @description effects.scss + 이 파일 — 폴더 이식 시 핵심
 */
import type { FC, HTMLAttributes, ReactNode } from 'react';
import '../styles/effects.scss';

export type EffectProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
  withInner?: boolean;
};

type MotionEffectComponent = FC<EffectProps> & { motionKitEffect: true };

const join = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(' ');

const EffectShell = ({
  effectClass,
  children,
  withInner = false,
  className,
  ...rest
}: EffectProps & { effectClass: string }) => (
  <div className={join('motion-effect', effectClass, className)} {...rest}>
    {withInner ? (
      <div className='motion-effect__inner'>{children}</div>
    ) : (
      children
    )}
  </div>
);

/** motionKitEffect 마커 — MotionPage 가 MotionEnter 로 감싸지 않음 */
const createEffect = (
  effectClass: string,
  withInner = false,
): MotionEffectComponent => {
  const Component = (props: EffectProps) => (
    <EffectShell effectClass={effectClass} withInner={withInner} {...props} />
  );
  Component.motionKitEffect = true;
  Component.displayName = effectClass;
  return Component;
};

export const BulbFlicker = createEffect('motion-effect--bulb');
export const BorderLightning = createEffect('motion-effect--lightning', true);
export const NeonBreath = createEffect('motion-effect--neon');
export const ShimmerScan = createEffect('motion-effect--shimmer');
export const RingRipple = createEffect('motion-effect--ripple');
export const FloatBob = createEffect('motion-effect--float');
export const HeartbeatPulse = createEffect('motion-effect--heartbeat');
export const WarningBlink = createEffect('motion-effect--warning');
export const RainbowBorder = createEffect('motion-effect--rainbow', true);
export const SlideInUp = createEffect('motion-effect--slide-up');
export const BounceIn = createEffect('motion-effect--bounce-in');
export const GlitchJitter = createEffect('motion-effect--glitch');
export const SoftShake = createEffect('motion-effect--soft-shake');
export const AuroraGlow = createEffect('motion-effect--aurora');
export const StarTwinkle = createEffect('motion-effect--stars');
export const DashedMarch = createEffect('motion-effect--dash-march');
export const TextShimmer = createEffect('motion-effect--text-shimmer');
export const OrbitGlow = createEffect('motion-effect--orbit', true);
export const FrostPulse = createEffect('motion-effect--frost');
export const ScanGrid = createEffect('motion-effect--grid-scan');
export const StatusPulse = createEffect('motion-effect--status');
export const FlipHover = createEffect('motion-effect--flip-hover', true);
export const BreatheScale = createEffect('motion-effect--breathe');
export const Spotlight = createEffect('motion-effect--spotlight');
export const VignetteEdge = createEffect('motion-effect--vignette');
export const CornerBrackets = createEffect('motion-effect--brackets');

export const ZoomIn = createEffect('motion-effect--zoom-in');
export const FadeInDown = createEffect('motion-effect--fade-in-down');
export const SlideInLeft = createEffect('motion-effect--slide-in-left');
export const SlideInRight = createEffect('motion-effect--slide-in-right');
export const PopIn = createEffect('motion-effect--pop-in');
export const ElasticIn = createEffect('motion-effect--elastic-in');
export const Wobble = createEffect('motion-effect--wobble');
export const SpinSlow = createEffect('motion-effect--spin-slow');
export const FlashOnce = createEffect('motion-effect--flash-once');
export const PulseRing = createEffect('motion-effect--pulse-ring');

export const TypingDots = ({
  className,
  ...rest
}: HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={join('motion-effect', 'motion-effect--typing-dots', className)}
    aria-hidden
    {...rest}
  >
    <span />
    <span />
    <span />
  </span>
);

TypingDots.motionKitEffect = true;
