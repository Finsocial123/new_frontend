import { gsap, Draggable, InertiaPlugin, SplitText } from 'gsap/all';

// Re-exported GSAP types for clarity
export type TimelineCard = gsap.core.Timeline & {
  toIndex: (index: number, vars?: gsap.TweenVars) => gsap.core.Tween;
  closestIndex: (setCurrent?: boolean) => number;
  current: () => number;
  next: (vars?: gsap.TweenVars) => gsap.core.Tween;
  previous: (vars?: gsap.TweenVars) => gsap.core.Tween;
  times: number[];
  draggable?: Draggable;
};

interface HorizontalLoopConfig {
  paused?: boolean;
  draggable?: boolean;
  center?: boolean | string | Element;
  speed?: number;
  snap?: number | false;
  paddingRight?: number | string;
  repeat?: number;
  reversed?: boolean;
  onChange?: (element: Element, index: number) => void;
}

// Utility function to find the closest time in an array
const getClosest = (values: number[], value: number, wrap: number): number => {
  let i = values.length;
  let closest = 1e10;
  let index = 0;
  let d: number;
  while (i--) {
    d = Math.abs(values[i] - value);
    if (d > wrap / 2) {
      d = wrap - d;
    }
    if (d < closest) {
      closest = d;
      index = i;
    }
  }
  return index;
};

// The core GSAP utility function
export function horizontalLoop(
  items: Array<Element | string>,
  config: HorizontalLoopConfig,
): TimelineCard {
  let timeline: TimelineCard;
  items = gsap.utils.toArray(items);
  config = config || {};

  gsap.context(() => {
    let onChange = config.onChange,
      lastIndex = 0,
      tl = gsap.timeline({
        repeat: config.repeat,
        onUpdate:
          onChange &&
          function () {
            let i = (tl as TimelineCard).closestIndex();
            if (lastIndex !== i) {
              lastIndex = i;
              onChange(items[i] as Element, i);
            }
          },
        paused: config.paused,
        defaults: { ease: 'none' },
        onReverseComplete: () =>
          tl.totalTime(tl.rawTime() + tl.duration() * 100),
      }) as TimelineCard,
      length = items.length,
      startX = (items[0] as HTMLElement).offsetLeft,
      times: number[] = [],
      widths: number[] = [],
      spaceBefore: number[] = [],
      xPercents: number[] = [],
      curIndex = 0,
      indexIsDirty = false,
      center = config.center,
      pixelsPerSecond = (config.speed || 1) * 100,
      snap =
        config.snap === false
          ? (v: number) => v
          : gsap.utils.snap(config.snap || 1),
      timeOffset = 0,
      container =
        center === true
          ? (items[0] as HTMLElement).parentNode
          : gsap.utils.toArray(center as string | Element)[0] ||
            (items[0] as HTMLElement).parentNode,
      totalWidth: number;

    const getTotalWidth = () => {
      const lastItem = items[length - 1] as HTMLElement;
      return (
        lastItem.offsetLeft +
        (xPercents[length - 1] / 100) * widths[length - 1] -
        startX +
        spaceBefore[0] +
        lastItem.offsetWidth * gsap.getProperty(lastItem, 'scaleX') +
        (parseFloat(config.paddingRight as string) || 0)
      );
    };

    const populateWidths = () => {
      let b1 = (container as Element).getBoundingClientRect(),
        b2: DOMRect;
      items.forEach((el, i) => {
        const item = el as HTMLElement;
        widths[i] = parseFloat(gsap.getProperty(item, 'width', 'px') as string);
        xPercents[i] = snap(
          (parseFloat(gsap.getProperty(item, 'x', 'px') as string) / widths[i]) *
            100 +
            (gsap.getProperty(item, 'xPercent') as number),
        );
        b2 = item.getBoundingClientRect();
        spaceBefore[i] = b2.left - (i ? b1.right : b1.left);
        b1 = b2;
      });
      gsap.set(items, {
        xPercent: (i) => xPercents[i],
      });
      totalWidth = getTotalWidth();
    };

    let timeWrap: (value: number) => number;

    const populateOffsets = () => {
      timeOffset = center
        ? tl.duration() * ((container as HTMLElement).offsetWidth / 2) / totalWidth
        : 0;
      center &&
        times.forEach((t, i) => {
          times[i] = timeWrap(
            tl.labels['label' + i] +
              (tl.duration() * widths[i]) / 2 / totalWidth -
              timeOffset,
          );
        });
    };

    const populateTimeline = () => {
      let i, item, curX, distanceToStart, distanceToLoop;
      tl.clear();
      for (i = 0; i < length; i++) {
        item = items[i] as HTMLElement;
        curX = (xPercents[i] / 100) * widths[i];
        distanceToStart = item.offsetLeft + curX - startX + spaceBefore[0];
        distanceToLoop =
          distanceToStart + widths[i] * gsap.getProperty(item, 'scaleX');
        tl.to(
          item,
          {
            xPercent: snap((curX - distanceToLoop) / widths[i] * 100),
            duration: distanceToLoop / pixelsPerSecond,
          },
          0,
        )
          .fromTo(
            item,
            {
              xPercent: snap(
                (curX - distanceToLoop + totalWidth) / widths[i] * 100,
              ),
            },
            {
              xPercent: xPercents[i],
              duration:
                (curX - distanceToLoop + totalWidth - curX) / pixelsPerSecond,
              immediateRender: false,
            },
            distanceToLoop / pixelsPerSecond,
          )
          .add('label' + i, distanceToStart / pixelsPerSecond);
        times[i] = distanceToStart / pixelsPerSecond;
      }
      timeWrap = gsap.utils.wrap(0, tl.duration());
    };

    const refresh = (deep: boolean) => {
      let progress = tl.progress();
      tl.progress(0, true);
      populateWidths();
      deep && populateTimeline();
      populateOffsets();
      deep && tl.draggable ? tl.time(times[curIndex], true) : tl.progress(progress, true);
    };

    const onResize = () => refresh(true);

    let cleanup: () => void;

    // Run setup initially
    gsap.set(items, { x: 0 });
    populateWidths();
    populateTimeline();
    populateOffsets();
    cleanup = () => window.removeEventListener('resize', onResize);
    window.addEventListener('resize', onResize);

    function toIndex(index: number, vars?: gsap.TweenVars) {
      vars = vars || {};
      (Math.abs(index - curIndex) > length / 2) && (index += index > curIndex ? -length : length);
      let newIndex = gsap.utils.wrap(0, length, index),
        time = times[newIndex];
      if (time > tl.time() !== index > curIndex && index !== curIndex) {
        time += tl.duration() * (index > curIndex ? 1 : -1);
      }
      if (time < 0 || time > tl.duration()) {
        vars.modifiers = { time: timeWrap };
      }
      curIndex = newIndex;
      vars.overwrite = true;
      gsap.killTweensOf(proxy);
      return vars.duration === 0 ? tl.time(timeWrap(time)) : tl.tweenTo(time, vars);
    }

    tl.toIndex = (index, vars) => toIndex(index, vars);
    tl.closestIndex = (setCurrent) => {
      let index = getClosest(times, tl.time(), tl.duration());
      if (setCurrent) {
        curIndex = index;
        indexIsDirty = false;
      }
      return index;
    };
    tl.current = () => (indexIsDirty ? tl.closestIndex(true) : curIndex);
    tl.next = (vars) => toIndex(tl.current() + 1, vars);
    tl.previous = (vars) => toIndex(tl.current() - 1, vars);
    tl.times = times;
    tl.progress(1, true).progress(0, true);

    if (config.reversed) {
      tl.vars.onReverseComplete();
      tl.reverse();
    }

    let proxy: HTMLDivElement,
      draggable: Draggable,
      lastSnap: number,
      ratio: number,
      startProgress: number,
      initChangeX: number,
      wasPlaying: boolean;

    if (config.draggable && typeof Draggable === 'function') {
      proxy = document.createElement('div');
      let wrap = gsap.utils.wrap(0, 1),
        align = () => tl.progress(wrap(startProgress + (draggable.startX - draggable.x) * ratio)),
        syncIndex = () => tl.closestIndex(true);

      if (typeof InertiaPlugin === 'undefined') {
        console.warn('InertiaPlugin required for momentum-based scrolling and snapping. https://greensock.com/club');
      }

      draggable = Draggable.create(proxy, {
        trigger: (items[0] as HTMLElement).parentNode,
        type: 'x',
        onPressInit() {
          let x = this.x;
          gsap.killTweensOf(tl);
          wasPlaying = !tl.paused();
          tl.pause();
          startProgress = tl.progress();
          refresh(false); // only populate widths/offsets
          ratio = 1 / totalWidth;
          initChangeX = (startProgress / -ratio) - x;
          gsap.set(proxy, { x: startProgress / -ratio });
        },
        onDrag: align,
        onThrowUpdate: align,
        overshootTolerance: 0,
        inertia: true,
        snap(value) {
          if (Math.abs(startProgress / -ratio - this.x) < 10) {
            return lastSnap + initChangeX;
          }
          let time = -(value * ratio) * tl.duration(),
            wrappedTime = timeWrap(time),
            snapTime = times[getClosest(times, wrappedTime, tl.duration())],
            dif = snapTime - wrappedTime;
          Math.abs(dif) > tl.duration() / 2 && (dif += dif < 0 ? tl.duration() : -tl.duration());
          lastSnap = (time + dif) / tl.duration() / -ratio;
          return lastSnap;
        },
        onRelease() {
          syncIndex();
          draggable.isThrowing && (indexIsDirty = true);
        },
        onThrowComplete: () => {
          syncIndex();
          wasPlaying && tl.play();
        },
      })[0];
      tl.draggable = draggable;
    }

    tl.closestIndex(true);
    lastIndex = curIndex;
    onChange && onChange(items[curIndex] as Element, curIndex);
    timeline = tl;
    return cleanup;
  });

  return timeline as TimelineCard;
}