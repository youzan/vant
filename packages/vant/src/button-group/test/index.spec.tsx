import { nextTick, reactive } from 'vue';
import { mount } from '../../../test';
import { Button, type ButtonSize, type ButtonType } from '../../button';
import { Dialog } from '../../dialog';
import { ButtonGroup } from '..';

test('should render button group correctly', () => {
  const wrapper = mount({
    render() {
      return (
        <ButtonGroup>
          <Button>Button 1</Button>
          <Button type="success">Button 2</Button>
        </ButtonGroup>
      );
    },
  });

  expect(wrapper.html()).toMatchSnapshot();
});

test('should pass type, size and round props to the buttons', async () => {
  const props = reactive({
    type: 'primary' as ButtonType,
    size: 'small' as ButtonSize,
    round: true,
  });

  const wrapper = mount({
    render() {
      return (
        <ButtonGroup {...props}>
          <Button>Button 1</Button>
          <Button>Button 2</Button>
        </ButtonGroup>
      );
    },
  });

  const buttons = wrapper.findAll('.van-button');
  expect(buttons).toHaveLength(2);
  buttons.forEach((button) => {
    expect(button.classes()).toEqual([
      'van-button',
      'van-button--primary',
      'van-button--small',
      'van-button--round',
    ]);
  });

  props.type = 'danger';
  props.size = 'mini';
  props.round = false;
  await nextTick();

  buttons.forEach((button) => {
    expect(button.classes()).toEqual([
      'van-button',
      'van-button--danger',
      'van-button--mini',
    ]);
  });
});

test('should not change the look of buttons when no props are passed', () => {
  const wrapper = mount({
    render() {
      return (
        <ButtonGroup>
          <Button />
          <Button round type="danger" size="small" />
        </ButtonGroup>
      );
    },
  });

  const buttons = wrapper.findAll('.van-button');
  expect(buttons[0].html()).toEqual(mount(Button).html());
  expect(buttons[1].classes()).toEqual([
    'van-button',
    'van-button--danger',
    'van-button--small',
    'van-button--round',
  ]);
});

test('should prefer the props of the button over the props of the group', () => {
  const wrapper = mount({
    render() {
      return (
        <ButtonGroup round type="primary" size="small">
          <Button type="danger" size="mini" />
          <Button type="default" size="normal" round={false} />
        </ButtonGroup>
      );
    },
  });

  const buttons = wrapper.findAll('.van-button');
  expect(buttons[0].classes()).toEqual([
    'van-button',
    'van-button--danger',
    'van-button--mini',
    'van-button--round',
  ]);
  expect(buttons[1].classes()).toEqual([
    'van-button',
    'van-button--default',
    'van-button--normal',
  ]);
});

test('should render block class when using block prop', async () => {
  const wrapper = mount(ButtonGroup);
  expect(wrapper.classes()).toEqual(['van-button-group']);

  await wrapper.setProps({ block: true });
  expect(wrapper.classes()).toEqual([
    'van-button-group',
    'van-button-group--block',
  ]);
});

test('should not pass type prop to the buttons of a nested dialog', () => {
  const wrapper = mount({
    render() {
      return (
        <ButtonGroup type="primary">
          <Button />
          <Dialog show showCancelButton />
        </ButtonGroup>
      );
    },
  });

  const buttons = wrapper.findAll('.van-dialog .van-button');
  expect(buttons).toHaveLength(2);
  buttons.forEach((button) => {
    expect(button.classes()).toContain('van-button--default');
  });
});
