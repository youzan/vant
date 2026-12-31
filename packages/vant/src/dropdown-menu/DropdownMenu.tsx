import {
  ref,
  computed,
  onMounted,
  defineComponent,
  type VNode,
  type Slots,
  type InjectionKey,
  type CSSProperties,
  type ExtractPropTypes,
} from 'vue';

// Utils
import {
  isDef,
  truthProp,
  numericProp,
  windowHeight,
  makeStringProp,
  makeNumericProp,
  createNamespace,
  HAPTICS_FEEDBACK,
} from '../utils';

// Composables
import { useId } from '../composables/use-id';
import { useExpose } from '../composables/use-expose';
import {
  useRect,
  useChildren,
  flattenVNodes,
  useClickAway,
  useScrollParent,
  useEventListener,
} from '@vant/use';

// Types
import type {
  DropdownItemInstance,
  DropdownItemOption,
} from '../dropdown-item';
import type { DropdownMenuProvide, DropdownMenuDirection } from './types';

const [name, bem] = createNamespace('dropdown-menu');

export const dropdownMenuProps = {
  overlay: truthProp,
  zIndex: numericProp,
  duration: makeNumericProp(0.2),
  direction: makeStringProp<DropdownMenuDirection>('down'),
  activeColor: String,
  autoLocate: Boolean,
  closeOnClickOutside: truthProp,
  closeOnClickOverlay: truthProp,
  swipeThreshold: numericProp,
};

export type DropdownMenuProps = ExtractPropTypes<typeof dropdownMenuProps>;

export const DROPDOWN_KEY: InjectionKey<DropdownMenuProvide> = Symbol(name);

export function getDropdownTitle(
  title: string | undefined,
  options: DropdownItemOption[] = [],
  modelValue?: unknown,
) {
  if (title) {
    return title;
  }
  return options.find((option) => option.value === modelValue)?.text ?? '';
}

function getInitialItems(nodes: VNode[]) {
  return flattenVNodes(nodes)
    .filter(
      ({ type }) =>
        typeof type === 'object' &&
        'name' in type &&
        type.name === 'van-dropdown-item',
    )
    .map(({ props, children }) => {
      const title = (children as Slots | null)?.title;
      return {
        disabled: props?.disabled === '' || !!props?.disabled,
        titleClass: props?.titleClass ?? props?.['title-class'],
        state: { showPopup: false },
        renderTitle: () =>
          typeof title === 'function'
            ? title()
            : getDropdownTitle(
                props?.title,
                props?.options,
                props?.modelValue ?? props?.['model-value'],
              ),
      };
    });
}

export default defineComponent({
  name,

  props: dropdownMenuProps,

  setup(props, { slots }) {
    const id = useId();
    const root = ref<HTMLElement>();
    const barRef = ref<HTMLElement>();
    const offset = ref(0);

    const { children, linkChildren } = useChildren<
      DropdownItemInstance,
      DropdownMenuProvide
    >(DROPDOWN_KEY);
    const scrollParent = useScrollParent(root);

    onMounted(() => {
      // Hydration can retain IDs from a different server-side counter.
      Array.from(barRef.value?.children || []).forEach((el, index) => {
        const titleId = `${id}-${index}`;
        if (el.id !== titleId) {
          el.id = titleId;
        }
      });
    });

    const opened = computed(() =>
      children.some((item) => item.state.showWrapper),
    );

    const barStyle = computed<CSSProperties | undefined>(() => {
      if (opened.value && isDef(props.zIndex)) {
        return {
          zIndex: +props.zIndex + 1,
        };
      }
    });

    const close = () => {
      children.forEach((item) => {
        item.toggle(false);
      });
    };

    const onClickAway = () => {
      if (props.closeOnClickOutside) {
        close();
      }
    };

    const updateOffset = () => {
      if (barRef.value) {
        const rect = useRect(barRef);
        if (props.direction === 'down') {
          offset.value = rect.bottom;
        } else {
          offset.value = windowHeight.value - rect.top;
        }
      }
    };

    const onScroll = () => {
      if (opened.value) {
        updateOffset();
      }
    };

    const toggleItem = (active: number) => {
      children.forEach((item, index) => {
        if (index === active) {
          item.toggle();
        } else if (item.state.showPopup) {
          item.toggle(false, { immediate: true });
        }
      });
    };

    const renderTitle = (
      item: Pick<
        DropdownItemInstance,
        'disabled' | 'titleClass' | 'renderTitle'
      > & { state: { showPopup: boolean } },
      index: number,
      scrollable: boolean,
    ) => {
      const { showPopup } = item.state;
      const { disabled, titleClass } = item;

      return (
        <div
          id={`${id}-${index}`}
          role="button"
          tabindex={disabled ? undefined : 0}
          data-allow-mismatch="attribute"
          class={[
            bem('item', { disabled, grow: scrollable }),
            { [HAPTICS_FEEDBACK]: !disabled },
          ]}
          onClick={() => {
            if (!disabled) {
              toggleItem(index);
            }
          }}
        >
          <span
            class={[
              bem('title', {
                down: showPopup === (props.direction === 'down'),
                active: showPopup,
              }),
              titleClass,
            ]}
            style={{ color: showPopup ? props.activeColor : '' }}
          >
            <div class="van-ellipsis">{item.renderTitle()}</div>
          </span>
        </div>
      );
    };

    useExpose({ close, opened });
    linkChildren({ id, props, offset, opened, updateOffset });
    useClickAway(root, onClickAway);
    useEventListener('scroll', onScroll, {
      target: scrollParent,
      passive: true,
    });

    return () => {
      const nodes = slots.default?.();
      // Child instances register after the first render, which is the only SSR pass.
      const items = children.length ? children : getInitialItems(nodes || []);
      const scrollable =
        !!props.swipeThreshold && items.length > +props.swipeThreshold;

      return (
        <div ref={root} class={bem()}>
          <div
            ref={barRef}
            style={barStyle.value}
            class={bem('bar', { opened: opened.value, scrollable })}
          >
            {items.map((item, index) => renderTitle(item, index, scrollable))}
          </div>
          {nodes}
        </div>
      );
    };
  },
});
