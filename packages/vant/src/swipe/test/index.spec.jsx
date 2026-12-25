import { ref, KeepAlive, onMounted } from 'vue';
import { mount, later, trigger, triggerDrag } from '../../../test';
import { Swipe } from '..';
import { SwipeItem } from '../../swipe-item';

function mockPageHidden() {
  let hidden = true;

  Object.defineProperty(document, 'hidden', {
    get: () => hidden,
  });

  trigger(window, 'visibilitychange');
  hidden = false;
}

const swipeStyle = {
  width: '100px',
  height: '100px',
};

const Component = {
  props: {
    vertical: Boolean,
    loop: {
      type: Boolean,
      default: true,
    },
    touchable: {
      type: Boolean,
      default: true,
    },
    autoplay: {
      type: Number,
      default: 0,
    },
    initialSwipe: {
      type: Number,
      default: 0,
    },
  },
  render() {
    return (
      <Swipe ref="swipe" style={swipeStyle} {...this.$props}>
        <SwipeItem>1</SwipeItem>
        <SwipeItem>2</SwipeItem>
        <SwipeItem>3</SwipeItem>
      </Swipe>
    );
  },
};

test('should swipe to specific swipe after calling the swipeTo method', async () => {
  const onChange = rs.fn();
  const wrapper = mount(Component, {
    props: {
      onChange,
    },
  });

  const { swipe } = wrapper.vm.$refs;
  swipe.swipeTo(2);

  await later(100);
  expect(onChange).toHaveBeenCalledWith(2);
});

test('should allow to call swipeTo method with immediate option', async () => {
  const onChange = rs.fn();
  const wrapper = mount(Component, {
    props: {
      onChange,
    },
  });

  const { swipe } = wrapper.vm.$refs;
  swipe.swipeTo(2, {
    immediate: true,
  });

  await later(100);
  expect(onChange).toHaveBeenCalledWith(2);
});

test('should swipe to next swipe after calling next method', async () => {
  const onChange = rs.fn();
  const wrapper = mount(Component, {
    props: {
      onChange,
    },
  });

  const { swipe } = wrapper.vm.$refs;
  swipe.next();
  await later(100);
  expect(onChange).toHaveBeenCalledWith(1);
});

test('should swipe to prev swipe after calling prev method', async () => {
  const onChange = rs.fn();
  const wrapper = mount(Component, {
    props: {
      onChange,
    },
  });

  const { swipe } = wrapper.vm.$refs;
  swipe.prev();
  await later(100);
  expect(onChange).toHaveBeenCalledWith(2);
});

test('should render initial swipe correctly', async () => {
  const wrapper = mount(Component);
  await later();
  expect(wrapper.html()).toMatchSnapshot();

  await wrapper.setProps({ initialSwipe: 2 });
  expect(wrapper.html()).toMatchSnapshot();
});

test('should render vertical swipe when using vertical prop', async () => {
  const wrapper = mount(Component, {
    props: {
      vertical: true,
    },
  });

  const track = wrapper.find('.van-swipe__track');
  await triggerDrag(track, 0, -100);
  expect(wrapper.html()).toMatchSnapshot();
});

test('should not allow to drag swipe when touchable is false', async () => {
  const onChange = rs.fn();
  const wrapper = mount(Component, {
    props: {
      onChange,
      touchable: false,
    },
  });

  const track = wrapper.find('.van-swipe__track');

  await triggerDrag(track, 100, 0);
  expect(wrapper.html()).toMatchSnapshot();
  expect(onChange).toHaveBeenCalledTimes(0);
});

test('should render swipe looply when using loop prop', async () => {
  const onChange = rs.fn();
  const wrapper = mount(Component, {
    props: {
      onChange,
    },
  });
  const track = wrapper.find('.van-swipe__track');

  await triggerDrag(track, -100, 0);
  expect(onChange).toHaveBeenLastCalledWith(1);
  await triggerDrag(track, -100, 0);
  expect(onChange).toHaveBeenLastCalledWith(2);
  await triggerDrag(track, -100, 0);
  expect(onChange).toHaveBeenLastCalledWith(0);
  await triggerDrag(track, -100, 0);
  expect(onChange).toHaveBeenLastCalledWith(1);
  await triggerDrag(track, 100, 0);
  expect(onChange).toHaveBeenLastCalledWith(0);
  await triggerDrag(track, 100, 0);
  expect(onChange).toHaveBeenLastCalledWith(2);
  await triggerDrag(track, 100, 0);
  expect(onChange).toHaveBeenLastCalledWith(1);
});

test('should pause auto play when page is hidden', async () => {
  const onChange = rs.fn();
  mount(Component, {
    props: {
      loop: true,
      autoplay: 1,
      onChange,
    },
  });

  mockPageHidden();
  await later(50);
  expect(onChange).toHaveBeenCalledTimes(0);
});

test('should render swipe item correctly when using lazy-render prop', async () => {
  const wrapper = mount({
    data() {
      return {
        active: 0,
      };
    },
    render() {
      return (
        <Swipe initialSwipe={this.active} lazyRender>
          <SwipeItem>
            <span>1</span>
          </SwipeItem>
          <SwipeItem>
            <span>2</span>
          </SwipeItem>
          <SwipeItem>
            <span>3</span>
          </SwipeItem>
          <SwipeItem>
            <span>4</span>
          </SwipeItem>
          <SwipeItem>
            <span>5</span>
          </SwipeItem>
        </Swipe>
      );
    },
  });

  await later();
  const items = wrapper.findAll('.van-swipe-item');

  const expectRender = (results) => {
    results.forEach((result, index) => {
      expect(items[index].find('span').exists()).toEqual(result);
    });
  };

  expectRender([true, true, false, false, true]);

  await wrapper.setData({ active: 1 });
  expectRender([true, true, true, false, true]);

  await wrapper.setData({ active: 2 });
  expectRender([true, true, true, true, true]);
});

test('should render swipe item correctly when using lazy-render prop and loop is false', async () => {
  const wrapper = mount({
    data() {
      return {
        active: 0,
      };
    },
    render() {
      return (
        <Swipe initialSwipe={this.active} loop={false} lazyRender>
          <SwipeItem>
            <span>1</span>
          </SwipeItem>
          <SwipeItem>
            <span>2</span>
          </SwipeItem>
          <SwipeItem>
            <span>3</span>
          </SwipeItem>
          <SwipeItem>
            <span>4</span>
          </SwipeItem>
        </Swipe>
      );
    },
  });

  await later();
  const items = wrapper.findAll('.van-swipe-item');

  const expectRender = (results) => {
    results.forEach((result, index) => {
      expect(items[index].find('span').exists()).toEqual(result);
    });
  };

  expectRender([true, true, false, false]);

  await wrapper.setData({ active: 1 });
  expectRender([true, true, true, false]);

  await wrapper.setData({ active: 2 });
  expectRender([true, true, true, true]);
});

test('should render dynamic SwipeItem correctly', async () => {
  const wrapper = mount({
    setup() {
      const render = ref(false);
      onMounted(() => {
        render.value = true;
      });
      return { render };
    },
    render() {
      return (
        <Swipe style={swipeStyle}>
          {this.render && [
            <SwipeItem>
              <span>1</span>
            </SwipeItem>,
            <SwipeItem>
              <span>2</span>
            </SwipeItem>,
          ]}
        </Swipe>
      );
    },
  });

  expect(wrapper.html()).toMatchSnapshot();
  await later();
  expect(wrapper.html()).toMatchSnapshot();
});

test('should render indicator slot correctly', async () => {
  const wrapper = mount({
    render() {
      return (
        <Swipe
          v-slots={{
            indicator: ({ active, total }) =>
              `active: ${active}, total: ${total}`,
          }}
          style={swipeStyle}
        >
          <SwipeItem>1</SwipeItem>
          <SwipeItem>2</SwipeItem>
        </Swipe>
      );
    },
  });

  await later();
  expect(wrapper.html()).toMatchSnapshot();
});

test('should emit drag-start and drag-end events correctly', async () => {
  const dragStart = rs.fn();
  const dragEnd = rs.fn();
  const wrapper = mount({
    render() {
      return (
        <Swipe onDragEnd={dragEnd} onDragStart={dragStart}>
          <SwipeItem>1</SwipeItem>
          <SwipeItem>2</SwipeItem>
        </Swipe>
      );
    },
  });

  const track = wrapper.find('.van-swipe__track');

  await triggerDrag(track, 100, 0);
  expect(dragStart).toHaveBeenCalledTimes(1);
  expect(dragStart).toHaveBeenCalledWith({ index: 0 });
  expect(dragEnd).toHaveBeenCalledTimes(1);
  expect(dragEnd).toHaveBeenCalledWith({ index: 1 });

  await triggerDrag(track, 100, 0);
  expect(dragStart).toHaveBeenCalledTimes(2);
  expect(dragStart).toHaveBeenCalledWith({ index: 1 });
  expect(dragEnd).toHaveBeenCalledTimes(2);
  expect(dragEnd).toHaveBeenCalledWith({ index: 0 });
});

const mountResizable = (props) =>
  mount(
    {
      props: {
        size: {
          type: Number,
          default: 100,
        },
      },
      render() {
        const style = { width: `${this.size}px`, height: `${this.size}px` };
        return (
          <Swipe style={style} {...props}>
            <SwipeItem>1</SwipeItem>
            <SwipeItem>2</SwipeItem>
            <SwipeItem>3</SwipeItem>
          </Swipe>
        );
      },
    },
    // jsdom caches the computed style of detached elements
    { attachTo: document.body },
  );

test('should correct the width when the container is resized right after mount', async () => {
  const wrapper = mountResizable({ initialSwipe: 1 });
  const track = wrapper.find('.van-swipe__track');
  const item = wrapper.find('.van-swipe-item');

  await wrapper.setProps({ size: 115 });
  expect(wrapper.element.offsetWidth).toEqual(115);
  expect(item.style.width).toEqual('100px');

  await later(50);
  expect(item.style.width).toEqual('115px');
  expect(track.style.width).toEqual('345px');
  expect(track.style.transform).toEqual('translateX(-115px)');
});

test('should correct the height when the vertical container is resized right after mount', async () => {
  const wrapper = mountResizable({ initialSwipe: 1, vertical: true });
  const track = wrapper.find('.van-swipe__track');
  const item = wrapper.find('.van-swipe-item');

  await wrapper.setProps({ size: 115 });
  expect(wrapper.element.offsetHeight).toEqual(115);
  expect(item.style.height).toEqual('100px');

  await later(50);
  expect(item.style.height).toEqual('115px');
  expect(track.style.height).toEqual('345px');
  expect(track.style.transform).toEqual('translateY(-115px)');
});

test('should not reset the position after mount if the container size is unchanged', async () => {
  const wrapper = mountResizable();
  const track = wrapper.find('.van-swipe__track');

  trigger(track, 'touchstart', 30, 0);
  await trigger(track, 'touchmove', 0, 0);
  expect(track.style.transform).toEqual('translateX(-30px)');

  await later(50);
  expect(track.style.transform).toEqual('translateX(-30px)');
});

test('should not correct the size if the root is stretched by the track', async () => {
  const wrapper = mountResizable();
  const item = wrapper.find('.van-swipe-item');

  await wrapper.setProps({ size: 300 });
  expect(wrapper.element.offsetWidth).toEqual(300);

  await later(50);
  expect(item.style.width).toEqual('100px');
});

test('should not restart autoplay if deactivated right after mount', async () => {
  rs.spyOn(HTMLElement.prototype, 'offsetParent', 'get').mockImplementation(
    function () {
      return this.isConnected ? document.body : null;
    },
  );
  rs.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockImplementation(
    function () {
      return this.isConnected ? 100 : 0;
    },
  );

  const onChange = rs.fn();
  const wrapper = mount(
    {
      props: {
        show: {
          type: Boolean,
          default: true,
        },
      },
      render() {
        return (
          <KeepAlive>
            {this.show ? <Component autoplay={10} onChange={onChange} /> : null}
          </KeepAlive>
        );
      },
    },
    { attachTo: document.body },
  );

  await wrapper.setProps({ show: false });
  await later(100);
  expect(onChange).toHaveBeenCalledTimes(0);
});
