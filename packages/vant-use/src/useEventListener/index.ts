import {
  Ref,
  watch,
  isRef,
  unref,
  onUnmounted,
  onDeactivated,
  type WatchStopHandle,
} from 'vue';
import { onMountedOrActivated } from '../onMountedOrActivated';
import { inBrowser } from '../utils';

type TargetRef = EventTarget | Ref<EventTarget | undefined>;

export type UseEventListenerOptions = {
  target?: TargetRef;
  capture?: boolean;
  passive?: boolean;
};

export function useEventListener<K extends keyof DocumentEventMap>(
  type: K,
  listener: (event: DocumentEventMap[K]) => void,
  options?: UseEventListenerOptions,
): () => void;
export function useEventListener(
  type: string,
  listener: EventListener,
  options?: UseEventListenerOptions,
): () => void;
export function useEventListener(
  type: string,
  listener: EventListener,
  options: UseEventListenerOptions = {},
) {
  if (!inBrowser) {
    return () => undefined;
  }

  const { target = window, passive = false, capture = false } = options;

  let cleaned = false;
  let attached: EventTarget | undefined;
  let stopWatch: WatchStopHandle | undefined;

  const remove = () => {
    if (attached) {
      attached.removeEventListener(type, listener, capture);
      attached = undefined;
    }
  };

  const update = () => {
    const element = unref(target);

    if (element !== attached) {
      remove();
      element?.addEventListener(type, listener, { capture, passive });
      attached = element;
    }
  };

  const pause = () => {
    stopWatch?.();
    stopWatch = undefined;
    remove();
  };

  onUnmounted(pause);
  onDeactivated(pause);
  onMountedOrActivated(() => {
    if (!cleaned) {
      update();
      if (isRef(target)) {
        stopWatch = watch(target, update);
      }
    }
  });

  /**
   * Clean up the event listener
   */
  return () => {
    cleaned = true;
    pause();
  };
}
