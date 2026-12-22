import { defineComponent, h, KeepAlive, nextTick, ref, shallowRef } from 'vue';
import { useEventListener } from '@vant/use';
import { mount } from '../../../test';

test('cleanup detaches from the registered target before a ref update flushes', async () => {
  const first = document.createElement('button');
  const second = document.createElement('button');
  const target = shallowRef(first);
  const listener = rs.fn();
  let cleanup: () => void;
  const wrapper = mount(
    defineComponent({
      setup() {
        cleanup = useEventListener('click', listener, {
          target,
          capture: true,
        });
        return () => null;
      },
    }),
  );

  first.click();
  target.value = second;
  cleanup!();
  await nextTick();
  first.click();
  second.click();
  expect(listener).toHaveBeenCalledTimes(1);
  wrapper.unmount();
});

test('changing a target while deactivated waits for reactivation', async () => {
  const active = ref(true);
  const target = shallowRef(document.createElement('button'));
  const listener = rs.fn();
  const Child = defineComponent({
    setup() {
      useEventListener('click', listener, { target });
      return () => null;
    },
  });
  const wrapper = mount(
    defineComponent({
      setup: () => () => h(KeepAlive, () => (active.value ? h(Child) : null)),
    }),
  );

  await nextTick();
  active.value = false;
  await nextTick();
  target.value = document.createElement('button');
  await nextTick();
  target.value.click();
  expect(listener).not.toHaveBeenCalled();

  active.value = true;
  await nextTick();
  target.value.click();
  expect(listener).toHaveBeenCalledTimes(1);
  wrapper.unmount();
  target.value.click();
  expect(listener).toHaveBeenCalledTimes(1);
});
