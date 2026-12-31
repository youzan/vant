import { renderComponentToString } from '../../../test';
import DropdownItem from '../../dropdown-item';
import DropdownMenu from '..';

test('should render each dropdown title once during SSR', async () => {
  const options = [
    { text: 'Other', value: 1 },
    { text: 'Selected', value: 0 },
  ];
  const html = await renderComponentToString({
    render: () => (
      <DropdownMenu>
        <DropdownItem title="Fixed" options={options} modelValue={0} />
        <DropdownItem options={options} modelValue={0} />
        <DropdownItem title="Fallback">
          {{ title: () => <strong>Slot</strong> }}
        </DropdownItem>
        <DropdownItem options={options} modelValue="0" disabled />
      </DropdownMenu>
    ),
  });

  expect(html.match(/role="button"/g) || []).toHaveLength(4);
  expect(html.match(/tabindex="0"/g) || []).toHaveLength(3);
  const buttons = html.match(/<div[^>]+role="button"[^>]*>/g)!;
  expect(buttons[3]).not.toContain('tabindex');
  expect(buttons[3]).toContain('van-dropdown-menu__item--disabled');
  const titles = html.matchAll(/<div class="van-ellipsis">(.*?)<\/div>/g);
  expect(Array.from(titles, (match) => match[1])).toEqual([
    'Fixed',
    'Selected',
    '<strong>Slot</strong>',
    '',
  ]);
});
