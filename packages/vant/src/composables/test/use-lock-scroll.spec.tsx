import { ref, nextTick, defineComponent, h, KeepAlive } from 'vue';
import { mount } from '@vue/test-utils';
import { useLockScroll } from '../use-lock-scroll';
import Popup from '../../popup';

const BODY_LOCK_CLASS = 'van-overflow-hidden';

function touchEvent(type: string, x: number, y: number) {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'touches', {
    value: [{ clientX: x, clientY: y }],
  });
  return event as TouchEvent;
}

const PageWithPopup = defineComponent({
  setup() {
    return () => <Popup show={true} lockScroll />;
  },
});

function mountPopups() {
  const pageAlive = ref(true);
  const cacheAlive = ref(true);

  const wrapper = mount(
    defineComponent({
      setup() {
        return () => (
          <div>
            {cacheAlive.value ? (
              <KeepAlive>
                {pageAlive.value ? h(PageWithPopup) : h('div')}
              </KeepAlive>
            ) : null}
            <Popup show={true} lockScroll />
          </div>
        );
      },
    }),
    { attachTo: document.body },
  );

  return { wrapper, pageAlive, cacheAlive };
}

afterEach(() => {
  document.body.className = '';
});

test('should ignore touchmove when the root element is gone', async () => {
  const rootRef = ref<HTMLElement>();

  const wrapper = mount(
    defineComponent({
      setup() {
        useLockScroll(rootRef, () => true);
        return () => (
          <div ref={rootRef}>
            <span id="inner" />
          </div>
        );
      },
    }),
    { attachTo: document.body },
  );

  await nextTick();
  document.dispatchEvent(touchEvent('touchstart', 10, 10));

  // Vue clears template refs on unmount, so the listener can outlive the element
  rootRef.value = null as unknown as HTMLElement;

  wrapper
    .find('#inner')
    .element.dispatchEvent(touchEvent('touchmove', 10, 100));
  await nextTick();

  wrapper.unmount();
  expect(document.body.classList.contains(BODY_LOCK_CLASS)).toBe(false);
});

test('should keep scroll locked while another popup is still open', async () => {
  const { wrapper, pageAlive, cacheAlive } = mountPopups();
  await nextTick();
  expect(document.body.classList.contains(BODY_LOCK_CLASS)).toBe(true);

  pageAlive.value = false;
  await nextTick();
  cacheAlive.value = false;
  await nextTick();

  // the outer popup is still open, so the page must stay locked
  expect(document.body.classList.contains(BODY_LOCK_CLASS)).toBe(true);

  wrapper.unmount();
  await nextTick();
  expect(document.body.classList.contains(BODY_LOCK_CLASS)).toBe(false);
});

test('should not throw when touchmove fires after all popups are unmounted', async () => {
  const { wrapper, pageAlive, cacheAlive } = mountPopups();
  await nextTick();

  pageAlive.value = false;
  await nextTick();
  cacheAlive.value = false;
  await nextTick();

  wrapper.unmount();
  await nextTick();

  document.body.dispatchEvent(touchEvent('touchmove', 10, 200));
  await nextTick();

  expect(document.body.classList.contains(BODY_LOCK_CLASS)).toBe(false);
});

test('should walk up to the root when the nearest scroll parent has no vertical overflow', async () => {
  const rootRef = ref<HTMLElement>();

  const wrapper = mount(
    defineComponent({
      setup() {
        useLockScroll(rootRef, () => true);
        return () => (
          <div ref={rootRef}>
            <div id="scroller" style="overflow-y: auto">
              <span id="inner" />
            </div>
          </div>
        );
      },
    }),
    { attachTo: document.body },
  );

  await nextTick();
  document.dispatchEvent(touchEvent('touchstart', 10, 10));

  const event = touchEvent('touchmove', 10, 120);
  wrapper.find('#inner').element.dispatchEvent(event);
  await nextTick();

  // the nearest scroll parent has no scrollable content in jsdom, so the
  // handler walks up to the root; the root is already at the top and the
  // touch goes down, so the default scroll is prevented
  expect(event.defaultPrevented).toBe(true);

  wrapper.unmount();
});

test('should not lock twice when the popup opens while its keep-alive page is inactive', async () => {
  const show = ref(false);
  const pageAlive = ref(true);

  const CachedPage = defineComponent({
    setup() {
      return () => <Popup show={show.value} lockScroll />;
    },
  });

  const wrapper = mount(
    defineComponent({
      setup() {
        return () => (
          <div>
            <KeepAlive>{pageAlive.value ? h(CachedPage) : h('div')}</KeepAlive>
          </div>
        );
      },
    }),
    { attachTo: document.body },
  );

  await nextTick();
  expect(document.body.classList.contains(BODY_LOCK_CLASS)).toBe(false);

  pageAlive.value = false;
  await nextTick();

  // open the popup while the page is cached, then activate the page again:
  // the mounted and activated hooks both call lock on the same instance
  show.value = true;
  await nextTick();
  expect(document.body.classList.contains(BODY_LOCK_CLASS)).toBe(true);

  pageAlive.value = true;
  await nextTick();

  wrapper.unmount();
  await nextTick();

  // a second increment would leave the body locked after the popup is gone
  expect(document.body.classList.contains(BODY_LOCK_CLASS)).toBe(false);
});
