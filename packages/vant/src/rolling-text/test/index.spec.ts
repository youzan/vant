import { RollingText, type RollingTextInstance } from '..';
import { later, mount } from '../../../test';

const itemWrapperClass = '.van-rolling-text-item__box';
const animationClass = 'van-rolling-text-item__box--animate';

test('should render comp', () => {
  const wrapper = mount(RollingText, {
    props: {
      startNum: 0,
      targetNum: 123,
    },
  });

  expect(wrapper.html()).toMatchSnapshot();
});

test('should remove padding only after the last digit stops and restore it on reset', async () => {
  const wrapper = mount<RollingTextInstance>(RollingText, {
    props: { startNum: 1000, targetNum: 50, autoStart: false },
    attachTo: document.body,
  });
  const visibleItems = () =>
    wrapper.findAll(itemWrapperClass).filter((item) => item.isVisible());

  wrapper.vm.start();
  await later();
  await visibleItems()[0].trigger('animationend');
  expect(visibleItems()).toHaveLength(4);

  await visibleItems()[3].trigger('animationend');
  expect(visibleItems().map((item) => item.text()[0])).toEqual(['5', '0']);

  wrapper.vm.reset();
  await later();
  expect(visibleItems()).toHaveLength(4);
  wrapper.unmount();
});

test('should keep one zero when rolling to zero in reverse stop order', async () => {
  const wrapper = mount(RollingText, {
    props: { startNum: 123, targetNum: 0, stopOrder: 'rtl' },
    attachTo: document.body,
  });
  const items = wrapper.findAll(itemWrapperClass);

  await items[2].trigger('animationend');
  expect(items[0].isVisible()).toBe(true);
  await items[0].trigger('animationend');
  expect(items.map((item) => item.isVisible())).toEqual([false, false, true]);
  wrapper.unmount();
});

test('should start rolling when auto-start prop is true', async () => {
  const wrapper = mount(RollingText, {
    props: {
      startNum: 0,
      targetNum: 123,
      autoStart: true,
    },
  });

  expect(wrapper.find(itemWrapperClass).classes()).toContain(animationClass);
});

test('should not start rolling when auto-start prop is false', async () => {
  const wrapper = mount(RollingText, {
    props: {
      startNum: 0,
      targetNum: 123,
      autoStart: false,
    },
  });

  expect(wrapper.find(itemWrapperClass).classes()).not.toContain(
    animationClass,
  );
});

test('should start rolling after calling the start method', async () => {
  const wrapper = mount<RollingTextInstance>(RollingText, {
    props: {
      startNum: 0,
      targetNum: 123,
      autoStart: false,
    },
  });
  const instance = wrapper.vm;

  instance.start();
  await later();
  expect(wrapper.find(itemWrapperClass).classes()).toContain(animationClass);
});

test('should reset the animation after calling the reset method', async () => {
  const wrapper = mount<RollingTextInstance>(RollingText, {
    props: {
      startNum: 0,
      targetNum: 123,
      autoStart: false,
    },
  });
  const instance = wrapper.vm;

  instance.start();
  await later();
  expect(wrapper.find(itemWrapperClass).classes()).toContain(animationClass);

  instance.reset();
  await later();
  expect(wrapper.find(itemWrapperClass).classes()).not.toContain(
    animationClass,
  );
});

test('should restart rolling after calling the reset method when auto-start prop is true', async () => {
  const wrapper = mount<RollingTextInstance>(RollingText, {
    props: {
      startNum: 0,
      targetNum: 123,
      autoStart: true,
    },
  });
  const instance = wrapper.vm;

  instance.reset();
  await later();
  expect(wrapper.find(itemWrapperClass).classes()).not.toContain(
    animationClass,
  );
  await later(50);
  expect(wrapper.find(itemWrapperClass).classes()).toContain(animationClass);
});
