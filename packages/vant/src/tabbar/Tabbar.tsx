import {
  ref,
  computed,
  defineComponent,
  getCurrentInstance,
  type VNode,
  type PropType,
  type InjectionKey,
  type ExtractPropTypes,
} from 'vue';
import type { RouteRecordNormalized } from 'vue-router';

// Utils
import {
  isObject,
  truthProp,
  numericProp,
  getZIndexStyle,
  createNamespace,
  callInterceptor,
  makeNumericProp,
  BORDER_TOP_BOTTOM,
  type Numeric,
  type Interceptor,
} from '../utils';

// Composables
import { flattenVNodes, useChildren } from '@vant/use';
import type { RouteProps } from '../composables/use-route';
import { usePlaceholder } from '../composables/use-placeholder';

const [name, bem] = createNamespace('tabbar');

export const tabbarProps = {
  route: Boolean,
  fixed: truthProp,
  border: truthProp,
  zIndex: numericProp,
  placeholder: Boolean,
  activeColor: String,
  beforeChange: Function as PropType<Interceptor>,
  inactiveColor: String,
  modelValue: makeNumericProp(0),
  safeAreaInsetBottom: {
    type: Boolean as PropType<boolean | null>,
    default: null,
  },
};

export type TabbarProps = ExtractPropTypes<typeof tabbarProps>;

export type TabbarProvide = {
  props: TabbarProps;
  isRouteActive: (to: RouteProps['to']) => boolean | undefined;
  setActive: (active: Numeric, afterChange: () => void) => void;
};

export const TABBAR_KEY: InjectionKey<TabbarProvide> = Symbol(name);

function matchesRoute(to: RouteProps['to'], route: RouteRecordNormalized) {
  const config = isObject(to) ? to : { path: to };
  return (
    ('path' in config && config.path === route.path) ||
    ('name' in config && config.name === route.name)
  );
}

export default defineComponent({
  name,

  props: tabbarProps,

  emits: ['change', 'update:modelValue'],

  setup(props, { emit, slots }) {
    const root = ref<HTMLElement>();
    const vm = getCurrentInstance()!.proxy!;
    const { children, linkChildren } = useChildren(TABBAR_KEY);
    const renderPlaceholder = usePlaceholder(root, bem);
    let items: VNode[] | undefined;

    const activeRoute = computed(() => {
      const { matched } = vm.$route;
      if (matched.length <= 1) {
        return matched[0];
      }

      // During SSR and hydration, later siblings haven't registered yet.
      const targets = root.value
        ? children.map((child) => child.to)
        : flattenVNodes(items || [])
            .filter((node) => node.type === children[0]?.$.type)
            .map((node) => node.props?.to);

      // Prefer the child route, falling back to its closest parent with a tab.
      for (let i = matched.length - 1; i >= 0; i--) {
        if (targets.some((to) => matchesRoute(to, matched[i]))) {
          return matched[i];
        }
      }
    });

    const isRouteActive = (to: RouteProps['to']) => {
      if (props.route && '$route' in vm) {
        const record = activeRoute.value;
        return !!record && matchesRoute(to, record);
      }
    };

    // enable safe-area-inset-bottom by default when fixed
    const enableSafeArea = () => props.safeAreaInsetBottom ?? props.fixed;

    const renderTabbar = () => {
      const { fixed, zIndex, border } = props;
      items = slots.default?.();
      return (
        <div
          ref={root}
          role="tablist"
          style={getZIndexStyle(zIndex)}
          class={[
            bem({ fixed }),
            {
              [BORDER_TOP_BOTTOM]: border,
              'van-safe-area-bottom': enableSafeArea(),
            },
          ]}
        >
          {items}
        </div>
      );
    };

    const setActive = (active: Numeric, afterChange: () => void) => {
      callInterceptor(props.beforeChange, {
        args: [active],
        done() {
          emit('update:modelValue', active);
          emit('change', active);
          afterChange();
        },
      });
    };

    linkChildren({ props, isRouteActive, setActive });

    return () => {
      if (props.fixed && props.placeholder) {
        return renderPlaceholder(renderTabbar);
      }
      return renderTabbar();
    };
  },
});
