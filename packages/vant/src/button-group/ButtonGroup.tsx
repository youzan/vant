import {
  defineComponent,
  type PropType,
  type InjectionKey,
  type ExtractPropTypes,
} from 'vue';
import { createNamespace } from '../utils';
import { useChildren } from '@vant/use';

// Types
import type { ButtonSize, ButtonType } from '../button';

const [name, bem] = createNamespace('button-group');

export const buttonGroupProps = {
  type: String as PropType<ButtonType>,
  size: String as PropType<ButtonSize>,
  block: Boolean,
  round: Boolean,
};

export type ButtonGroupProps = ExtractPropTypes<typeof buttonGroupProps>;

export type ButtonGroupProvide = {
  props: ButtonGroupProps;
};

export const BUTTON_GROUP_KEY: InjectionKey<ButtonGroupProvide> = Symbol(name);

export default defineComponent({
  name,

  props: buttonGroupProps,

  setup(props, { slots }) {
    const { linkChildren } = useChildren(BUTTON_GROUP_KEY);

    linkChildren({ props });

    return () => (
      <div class={bem({ block: props.block })}>{slots.default?.()}</div>
    );
  },
});
