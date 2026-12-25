import { mount } from '../../../test';
import { ActionBarIcon } from '..';

test('should render default slot correctly', () => {
  const wrapper = mount(ActionBarIcon, {
    slots: {
      default: 'Content',
    },
  });
  expect(wrapper.html()).toMatchSnapshot();
});

test('should render icon slot correctly', () => {
  const wrapper = mount(ActionBarIcon, {
    slots: {
      default: 'Content',
      icon: 'Custom Icon',
    },
  });

  expect(wrapper.html()).toMatchSnapshot();
});

test('should render icon-prefix correctly', () => {
  const wrapper = mount(ActionBarIcon, {
    props: {
      icon: 'success',
      iconPrefix: 'my-icon',
    },
  });

  expect(wrapper.html()).toMatchSnapshot();
});

test('should render icon slot with badge correctly', () => {
  const wrapper = mount(ActionBarIcon, {
    props: {
      badge: '1',
    },
    slots: {
      default: 'Content',
      icon: 'Custom Icon',
    },
  });

  expect(wrapper.html()).toMatchSnapshot();
});

test('should render icon slot with dot correctly', () => {
  const wrapper = mount(ActionBarIcon, {
    props: {
      dot: true,
    },
    slots: {
      default: 'Content',
      icon: 'Custom Icon',
    },
  });

  expect(wrapper.html()).toMatchSnapshot();
});

test('should render badge-props prop correctly', async () => {
  const wrapper = mount(ActionBarIcon, {
    props: {
      badge: 1,
      badgeProps: {
        color: 'blue',
      },
    },
  });

  const badge = wrapper.find('.van-badge');
  expect(badge.style.backgroundColor).toEqual('blue');
});

test('should render disabled prop correctly', () => {
  const wrapper = mount(ActionBarIcon, {
    props: {
      disabled: true,
      text: 'Search',
      icon: 'search',
    },
  });

  expect(wrapper.classes()).toContain('van-action-bar-icon--disabled');
  expect(wrapper.attributes('tabindex')).toBe('-1');
  expect(wrapper.html()).toMatchSnapshot();
});

test('should have correct class and tabindex when disabled', async () => {
  const wrapper = mount(ActionBarIcon, {
    props: {
      disabled: true,
      text: 'Search',
      icon: 'search',
    },
  });

  expect(wrapper.classes()).toContain('van-action-bar-icon--disabled');
  expect(wrapper.attributes('tabindex')).toBe('-1');
});

test('should have correct class and tabindex when not disabled', async () => {
  const wrapper = mount(ActionBarIcon, {
    props: {
      disabled: false,
      text: 'Search',
      icon: 'search',
    },
  });

  expect(wrapper.classes()).not.toContain('van-action-bar-icon--disabled');
  expect(wrapper.attributes('tabindex')).toBe('0');
});

test('should emit click event and navigate when clicked', async () => {
  const push = rs.fn();
  const onClick = rs.fn();
  const wrapper = mount(ActionBarIcon, {
    props: {
      to: '/foo',
      onClick,
    },
    global: {
      mocks: { $router: { push } },
    },
  });

  await wrapper.trigger('click');
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(onClick.mock.calls[0][0]).toBeInstanceOf(MouseEvent);
  expect(push).toHaveBeenCalledTimes(1);
  expect(push).toHaveBeenCalledWith('/foo');
});

test('should not emit click event or navigate when disabled', async () => {
  const push = rs.fn();
  const onClick = rs.fn();
  const wrapper = mount(ActionBarIcon, {
    props: {
      to: '/foo',
      disabled: true,
      onClick,
    },
    global: {
      mocks: { $router: { push } },
    },
  });

  await wrapper.trigger('click');
  expect(onClick).not.toHaveBeenCalled();
  expect(push).not.toHaveBeenCalled();
});
