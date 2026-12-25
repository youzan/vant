<script setup lang="ts">
import VanButton from '..';
import VanButtonGroup from '../../button-group';
import VanSwipe from '../../swipe';
import VanSwipeItem from '../../swipe-item';
import { cdnURL, useTranslate } from '../../../docs/site';

const t = useTranslate({
  'zh-CN': {
    type: '按钮类型',
    size: '按钮尺寸',
    icon: '图标按钮',
    loading: '加载状态',
    shape: '按钮形状',
    default: '默认按钮',
    primary: '主要按钮',
    success: '成功按钮',
    danger: '危险按钮',
    warning: '警告按钮',
    large: '大号按钮',
    normal: '普通按钮',
    small: '小型按钮',
    mini: '迷你按钮',
    plain: '朴素按钮',
    square: '方形按钮',
    round: '圆形按钮',
    hairline: '细边框',
    hairlineButton: '细边框按钮',
    loadingText: '加载中...',
    router: '页面导航',
    urlRoute: 'URL 跳转',
    vueRoute: '路由跳转',
    customColor: '自定义颜色',
    pure: '单色按钮',
    gradient: '渐变色按钮',
    blockElement: '块级元素',
    animatedButton: '动画按钮',
    doTask: '做任务',
    lottery: '抽大奖',
    buttonGroup: '按钮组',
    blockButtonGroup: '块级按钮组',
  },
  'en-US': {
    type: 'Type',
    size: 'Size',
    icon: 'Icon',
    loading: 'Loading',
    shape: 'Shape',
    default: 'Default',
    primary: 'Primary',
    success: 'Success',
    danger: 'Danger',
    warning: 'Warning',
    large: 'Large',
    normal: 'Normal',
    small: 'Small',
    mini: 'Mini',
    plain: 'Plain',
    square: 'Square',
    round: 'Round',
    hairline: 'Hairline',
    hairlineButton: 'Hairline',
    loadingText: 'Loading...',
    router: 'Router',
    urlRoute: 'URL',
    vueRoute: 'Vue Router',
    customColor: 'Custom Color',
    pure: 'Pure',
    gradient: 'Gradient',
    blockElement: 'Block Element',
    animatedButton: 'Animated Button',
    doTask: 'Do Task',
    lottery: 'Lottery',
    buttonGroup: 'Button Group',
    blockButtonGroup: 'Block Button Group',
  },
});
</script>

<template>
  <demo-block :title="t('type')">
    <div class="demo-button-row">
      <van-button type="primary">{{ t('primary') }}</van-button>
      <van-button type="success">{{ t('success') }}</van-button>
      <van-button type="default">{{ t('default') }}</van-button>
    </div>
    <van-button type="danger">{{ t('danger') }}</van-button>
    <van-button type="warning">{{ t('warning') }}</van-button>
  </demo-block>

  <demo-block :title="t('plain')">
    <van-button plain type="primary" :text="t('plain')" />
    <van-button plain type="success" :text="t('plain')" />
  </demo-block>

  <demo-block :title="t('hairline')">
    <van-button plain hairline type="primary" :text="t('hairlineButton')" />
    <van-button plain hairline type="success" :text="t('hairlineButton')" />
  </demo-block>

  <demo-block :title="t('disabled')">
    <van-button disabled type="primary" :text="t('disabled')" />
    <van-button disabled type="success" :text="t('disabled')" />
  </demo-block>

  <demo-block :title="t('loadingStatus')">
    <van-button loading type="primary" />
    <van-button loading type="primary" loading-type="spinner" />
    <van-button loading :loading-text="t('loadingText')" type="success" />
  </demo-block>

  <demo-block :title="t('shape')">
    <van-button type="primary" square :text="t('square')" />
    <van-button type="success" round :text="t('round')" />
  </demo-block>

  <demo-block :title="t('icon')">
    <van-button type="primary" icon="plus" />
    <van-button type="primary" icon="plus" :text="t('button')" />
    <van-button
      plain
      type="primary"
      :icon="cdnURL('user-active.png')"
      :text="t('button')"
    />
  </demo-block>

  <demo-block :title="t('size')">
    <van-button type="primary" size="large">{{ t('large') }}</van-button>
    <van-button type="primary" size="normal">{{ t('normal') }}</van-button>
    <van-button type="primary" size="small">{{ t('small') }}</van-button>
    <van-button type="primary" size="mini">{{ t('mini') }}</van-button>
  </demo-block>

  <demo-block :title="t('blockElement')">
    <van-button type="primary" block>{{ t('blockElement') }}</van-button>
  </demo-block>

  <demo-block :title="t('router')">
    <van-button
      :text="t('urlRoute')"
      type="primary"
      url="https://github.com/vant-ui/vant"
    />
    <van-button :text="t('vueRoute')" type="primary" to="index" />
  </demo-block>

  <demo-block :title="t('customColor')">
    <van-button color="#7232dd" :text="t('pure')" />
    <van-button plain color="#7232dd" :text="t('pure')" />
    <van-button
      color="linear-gradient(to right, #ff6034, #ee0a24)"
      :text="t('gradient')"
    />
  </demo-block>

  <demo-block :title="t('buttonGroup')">
    <div class="demo-button-row">
      <van-button-group type="primary">
        <van-button>{{ t('button') }} 1</van-button>
        <van-button>{{ t('button') }} 2</van-button>
        <van-button>{{ t('button') }} 3</van-button>
      </van-button-group>
    </div>
    <div class="demo-button-row">
      <van-button-group type="primary" size="small">
        <van-button>{{ t('button') }} 1</van-button>
        <van-button>{{ t('button') }} 2</van-button>
        <van-button>{{ t('button') }} 3</van-button>
      </van-button-group>
    </div>
    <van-button-group type="primary" round>
      <van-button>{{ t('button') }} 1</van-button>
      <van-button>{{ t('button') }} 2</van-button>
      <van-button>{{ t('button') }} 3</van-button>
    </van-button-group>
  </demo-block>

  <demo-block :title="t('blockButtonGroup')">
    <van-button-group type="primary" block>
      <van-button>{{ t('button') }} 1</van-button>
      <van-button>{{ t('button') }} 2</van-button>
    </van-button-group>
  </demo-block>

  <demo-block :title="t('animatedButton')">
    <van-button type="danger" round>
      <van-swipe
        vertical
        class="notice-swipe"
        :autoplay="2000"
        :touchable="false"
        :show-indicators="false"
      >
        <van-swipe-item>{{ t('doTask') }}</van-swipe-item>
        <van-swipe-item>{{ t('lottery') }}</van-swipe-item>
      </van-swipe>
    </van-button>
  </demo-block>
</template>

<style lang="less">
.demo-button {
  .van-button {
    &--large {
      margin-bottom: var(--van-padding-md);
    }

    &--small,
    &--normal:not(:last-child) {
      margin-right: var(--van-padding-md);
    }
  }

  .van-button-group > .van-button {
    margin-right: 0;
  }

  .van-doc-demo-block {
    padding: 0 var(--van-padding-md);
  }

  .van-doc-demo-block__title {
    padding-left: 0;
  }

  &-row {
    margin-bottom: var(--van-padding-sm);
  }

  .notice-swipe {
    height: 40px;
    line-height: 40px;
  }
}
</style>
