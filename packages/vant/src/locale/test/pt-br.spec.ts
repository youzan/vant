import { mount } from '../../../test';
import { Locale } from '..';
import { Coupon } from '../../coupon';
import { CouponCell } from '../../coupon-cell';
import { CouponList } from '../../coupon-list';
import { Signature } from '../../signature';
import enUS from '../lang/en-US';
import ptBR from '../lang/pt-BR';

const coupon = {
  id: 1,
  name: 'name',
  value: 12,
  endAt: 1514592000,
  startAt: 1489104000,
  description: '',
};

beforeAll(() => {
  Locale.use('pt-BR', ptBR);
});

afterAll(() => {
  Locale.use('en-US', enUS);
});

test('should show the percentage taken off by the coupon in pt-BR', () => {
  const getAmount = (discount: number) =>
    mount(Coupon, { props: { coupon: { ...coupon, discount } } })
      .find('.van-coupon__amount')
      .text();

  expect(getAmount(88)).toEqual('12% de desconto');
  expect(getAmount(80)).toEqual('20% de desconto');
  expect(getAmount(95)).toEqual('5% de desconto');
});

test('should show that a coupon has no minimum spend in pt-BR', () => {
  const wrapper = mount(Coupon, {
    props: { coupon: { ...coupon, originCondition: 0 } },
  });

  expect(wrapper.find('.van-coupon__condition').text()).toEqual(
    'Sem valor mínimo',
  );
});

test('should use the singular and plural forms of coupon in pt-BR', () => {
  const getCount = (count: number) =>
    mount(CouponCell, { props: { coupons: Array(count).fill(coupon) } })
      .find('.van-cell__value')
      .text();

  expect(getCount(1)).toEqual('Você possui 1 cupom');
  expect(getCount(2)).toEqual('Você possui 2 cupons');
});

test('should label the buttons by what they do in pt-BR', () => {
  const couponList = mount(CouponList, { props: { coupons: [coupon] } });
  expect(couponList.find('.van-coupon-list__close').text()).toEqual(
    'Não usar cupom',
  );

  const signature = mount(Signature);
  expect(signature.find('.van-signature__footer button').text()).toEqual(
    'Limpar',
  );
});
