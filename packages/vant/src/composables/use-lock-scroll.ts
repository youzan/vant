import { Ref, watch, onBeforeUnmount, onDeactivated } from 'vue';
import { getScrollParent, onMountedOrActivated } from '@vant/use';
import { useTouch } from './use-touch';
import { preventDefault } from '../utils';

let totalLockCount = 0;

const BODY_LOCK_CLASS = 'van-overflow-hidden';

export function useLockScroll(
  rootRef: Ref<HTMLElement | undefined>,
  shouldLock: () => boolean,
) {
  const touch = useTouch();
  const DIRECTION_UP = '01';
  const DIRECTION_DOWN = '10';
  let locked = false;

  const onTouchMove = (event: TouchEvent) => {
    touch.move(event);

    const direction = touch.deltaY.value > 0 ? DIRECTION_DOWN : DIRECTION_UP;
    let el = getScrollParent(event.target as Element, rootRef.value) as
      HTMLElement | null | undefined;

    // The root element is cleared when the component is unmounted, while the
    // document listener can still be alive for a frame. In that case there is
    // nothing to lock, so the touch move is ignored.
    if (!el) {
      return;
    }

    // If the nearest scroll parent has no vertical scrollable content
    // (e.g. a horizontal-only scroll container), walk up the DOM to find
    // the actual vertical scroll parent within the popup root. This prevents
    // false-positive blocking of vertical scroll on the popup itself when
    // the touch starts inside a child that only scrolls horizontally.
    while (
      el.scrollHeight <= el.offsetHeight &&
      el !== rootRef.value &&
      el.parentElement
    ) {
      const parent = getScrollParent(el.parentElement, rootRef.value) as
        HTMLElement | null | undefined;
      if (!parent) {
        return;
      }
      el = parent;
    }

    const { scrollHeight, offsetHeight, scrollTop } = el;
    let status = '11';

    if (scrollTop === 0) {
      status = offsetHeight >= scrollHeight ? '00' : '01';
    } else if (scrollTop + offsetHeight >= scrollHeight) {
      status = '10';
    }

    if (
      status !== '11' &&
      touch.isVertical() &&
      !(parseInt(status, 2) & parseInt(direction, 2))
    ) {
      preventDefault(event, true);
    }
  };

  const lock = () => {
    // keep lock and unlock idempotent, otherwise an extra unlock from
    // deactivated and beforeUnmount would release other instances' lock
    if (locked) {
      return;
    }
    locked = true;

    document.addEventListener('touchstart', touch.start);
    document.addEventListener('touchmove', onTouchMove, { passive: false });

    if (!totalLockCount) {
      document.body.classList.add(BODY_LOCK_CLASS);
    }

    totalLockCount++;
  };

  const unlock = () => {
    if (!locked) {
      return;
    }
    locked = false;

    document.removeEventListener('touchstart', touch.start);
    document.removeEventListener('touchmove', onTouchMove);

    totalLockCount--;

    if (!totalLockCount) {
      document.body.classList.remove(BODY_LOCK_CLASS);
    }
  };

  const init = () => shouldLock() && lock();

  const destroy = () => shouldLock() && unlock();

  onMountedOrActivated(init);
  onDeactivated(destroy);
  onBeforeUnmount(destroy);

  watch(shouldLock, (value) => {
    value ? lock() : unlock();
  });
}
