import { useEventListener } from '@vant/use';

test('useEventListener returns a callable cleanup during SSR', () => {
  const cleanup = useEventListener('click', rs.fn());
  expect(() => cleanup()).not.toThrow();
});
