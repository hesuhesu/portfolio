/**
 * @file 페이지 enter 자동 분배
 * @description MotionExclude·effect(BounceIn 등)는 통과, 나머지만 MotionEnter 로 묶음
 */
import {
  Children,
  Fragment,
  isValidElement,
  useLayoutEffect,
  useMemo,
  type ReactNode,
} from 'react';
import { isMotionEffectElement } from '../motionEffectUtils';
import { motionPageExcludeStore } from '../motionPageExcludeStore';
import MotionEnter from './MotionEnter';
import MotionExclude from './MotionExclude';

type MotionPageProps = {
  children: ReactNode;
};

type MotionPageSegment =
  | { kind: 'passthrough'; node: ReactNode }
  | { kind: 'enter'; nodes: ReactNode[] };

const isMotionExcludeChild = (child: ReactNode): boolean =>
  isValidElement(child) && child.type === MotionExclude;

/** Fragment 한 겹만 펼쳐 직계 자식 단위로 분류 */
const flattenTopChildren = (children: ReactNode): ReactNode[] => {
  const nodes: ReactNode[] = [];

  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === Fragment) {
      Children.forEach(child.props.children, (nested) => nodes.push(nested));
      return;
    }
    nodes.push(child);
  });

  return nodes;
};

/** 순서 유지 — effect·Exclude 는 그대로, 나머지 연속 구간만 MotionEnter */
const buildMotionPageSegments = (children: ReactNode): MotionPageSegment[] => {
  const segments: MotionPageSegment[] = [];
  let enterBatch: ReactNode[] = [];

  const flushEnter = () => {
    if (enterBatch.length === 0) return;
    segments.push({ kind: 'enter', nodes: [...enterBatch] });
    enterBatch = [];
  };

  flattenTopChildren(children).forEach((child) => {
    if (child == null || typeof child === 'boolean') return;

    if (isMotionExcludeChild(child) || isMotionEffectElement(child)) {
      flushEnter();
      segments.push({ kind: 'passthrough', node: child });
      return;
    }

    enterBatch.push(child);
  });

  flushEnter();
  return segments;
};

const MotionPage = ({ children }: MotionPageProps) => {
  useLayoutEffect(() => {
    motionPageExcludeStore.register();
    return () => motionPageExcludeStore.unregister();
  }, []);

  const segments = useMemo(() => buildMotionPageSegments(children), [children]);

  return (
    <>
      {segments.map((segment, index) => {
        if (segment.kind === 'passthrough') {
          return (
            <Fragment key={`motion-pass-${index}`}>{segment.node}</Fragment>
          );
        }

        return (
          <MotionEnter key={`motion-enter-${index}`}>
            {segment.nodes}
          </MotionEnter>
        );
      })}
    </>
  );
};

export default MotionPage;
