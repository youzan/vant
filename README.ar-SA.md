<p align="center">
    <img alt="logo" src="https://fastly.jsdelivr.net/npm/@vant/assets/logo.png" width="120" height="120" style="margin-bottom: 10px;">
</p>

<h1 align="center">Vant</h1>

<p align="center">مكتبة واجهات مستخدم لـ Vue، خفيفة وقابلة للتخصيص، لتطبيقات الويب على الهواتف المحمولة.</p>

<p align="center">
    <img src="https://img.shields.io/npm/v/vant?style=flat-square" alt="npm version" />
    <img src="https://img.shields.io/codecov/c/github/youzan/vant/main.svg?style=flat-square&color=#4fc08d" alt="Coverage Status" />
    <img src="https://img.shields.io/npm/dm/vant.svg?style=flat-square&color=#4fc08d" alt="downloads" />
</p>

<p align="center">
  <a href="https://vant-ui.github.io/vant">التوثيق</a>
  &nbsp;
  ·
  &nbsp;
  <a href="https://vant.pro/vant/">التوثيق (احتياطي)</a>
  &nbsp;
  ·
  &nbsp;
  <a href="./README.md">English</a>
  &nbsp;
  ·
  &nbsp;
  <a href="./README.zh-CN.md">中文介绍</a>
  &nbsp;
  ·
  &nbsp;
  <a href="./README.ja-JP.md">日本語</a>
</p>

---

## الميزات

- 🚀 متوسط حجم المكوّن 1KB (min+gzip)
- 🚀 أكثر من 80 مكوّنًا عالي الجودة
- 🚀 بلا أي اعتماديات من طرف ثالث (dependencies)
- 💪 تغطية اختبارات الوحدة 90% فأكثر
- 💪 مكتوبة بلغة TypeScript
- 📖 توثيق وعروض توضيحية شاملة
- 📖 موارد تصميم لبرنامجَي Sketch وAxure
- 🍭 دعم Vue 2 وVue 3
- 🍭 دعم Nuxt 2 وNuxt 3، مع [وحدة Vant](https://github.com/vant-ui/vant-nuxt) الخاصة بـ Nuxt
- 🍭 دعم إزالة الشيفرة غير المستخدمة (Tree Shaking)
- 🍭 دعم السمات المخصّصة (Custom Theme)
- 🍭 دعم إمكانية الوصول (Accessibility)، وما زال قيد التحسين
- 🍭 دعم الوضع الداكن
- 🍭 دعم التصيير من جهة الخادم (SSR)
- 🌍 دعم التدويل (i18n)، مع أكثر من 30 لغة مدمجة

## التثبيت

التثبيت باستخدام `npm`:

```bash
# تثبيت أحدث إصدار من Vant لمشروع Vue 3
npm i vant

# تثبيت Vant 2 لمشروع Vue 2
npm i vant@latest-v2
```

باستخدام `yarn` أو `pnpm` أو `bun`:

```bash
# باستخدام yarn
yarn add vant

# باستخدام pnpm
pnpm add vant

# باستخدام Bun
bun add vant
```

## هيكل مشروع جاهز (Scaffold)

يُنصح باستخدام [Rsbuild](https://github.com/web-infra-dev/rsbuild) لإنشاء هيكل مشروع جاهز.

تُعدّ Rsbuild أداة بناء مبنية على Rspack، طوّرها مؤلف Vant، وتقدّم سرعة بناء وتجربة تطوير من الطراز الأول، وتمنح Vant أولوية قصوى في الدعم.

يمكنك إنشاء مشروع Rsbuild بالأمر التالي:

```bash
npm create rsbuild@latest
```

يرجى زيارة [مستودع Rsbuild](https://github.com/web-infra-dev/rsbuild) لمزيد من المعلومات.

## البدء السريع

```js
import { createApp } from 'vue';
// 1. استورد المكوّنات التي تحتاجها
import { Button } from 'vant';
// 2. استورد أنماط المكوّنات
import 'vant/lib/index.css';

const app = createApp();

// 3. سجّل المكوّنات التي تحتاجها
app.use(Button);
```

اطّلع على المزيد في [البدء السريع](https://vant-ui.github.io/vant/#/en-US/quickstart).

## دعم المتصفحات

يدعم Vant 2 المتصفحات الحديثة، وAndroid 4.0 فأحدث، وiOS 8.0 فأحدث.

يدعم Vant 3/4 المتصفحات الحديثة، وChrome 51 فأحدث، وiOS 10.0 فأحدث (وهي متطلبات Vue 3 نفسها).

## المنظومة الرسمية

| المشروع | الوصف |
| --- | --- |
| [vant-weapp](https://github.com/vant-ui/vant-weapp) | مكتبة واجهات للبرامج المصغّرة في WeChat (MiniProgram) |
| [vant-demo](https://github.com/vant-ui/vant-demo) | مجموعة عروض Vant التوضيحية |
| [vant-cli](https://github.com/vant-ui/vant/tree/main/packages/vant-cli) | هيكل جاهز لبناء مكتبات الواجهات |
| [vant-icons](https://github.com/vant-ui/vant/tree/main/packages/vant-icons) | أيقونات Vant |
| [vant-touch-emulator](https://github.com/vant-ui/vant/tree/main/packages/vant-touch-emulator) | استخدام Vant في متصفحات سطح المكتب |
| [vant-nuxt](https://github.com/vant-ui/vant-nuxt) | وحدة Vant لـ Nuxt |

## منظومة المجتمع

| المشروع | الوصف |
| --- | --- |
| [3lang3/react-vant](https://github.com/3lang3/react-vant) | مكوّنات واجهة للهواتف المحمولة بـ React، مبنية على Vant |
| [vant-theme](https://github.com/Aisen60/vant-theme) | معاينة السمات عبر الإنترنت، مبنية على Vant UI |
| [@antmjs/vantui](https://github.com/antmjs/vantui) | مكوّنات واجهة للهواتف المحمولة مبنية على Vant، تدعم Taro وReact |
| [Taroify](https://github.com/mallfoundry/taroify) | نسخة Taro من Vant |
| [vant-playground](https://github.com/LadyChatterleyLover/vant-playground) | بيئة تجريب Vant (Playground) |
| [sfc-playground-vant](https://github.com/zhixiaoqiang/sfc-playground-vant) | بيئة تجريب Vant (Playground) |
| [vue3-h5-template](https://github.com/yulimchen/vue3-h5-template) | قالب مشروع للهواتف المحمولة مبني على Vant |
| [vue3-vant-mobile](https://github.com/vue-zone/vue3-vant-mobile) | قالب مشروع للهواتف المحمولة مبني على Vant، جاهز للاستخدام فورًا |
| [vscode-common-intellisense](https://github.com/Simon-He95/vscode-common-intellisense) | إضافة لمحرر VS Code توفّر إكمالًا ذكيًا أفضل لمطوّري Vant |
| [nuxt-vant-mobile](https://github.com/vue-zone/nuxt-vant-mobile) | قالب مشروع Nuxt _⁴_ مبني على Vant، جاهز للاستخدام فورًا |
| [mobvue](https://github.com/un-pany/mobvue) | قالب تطبيق ويب للهواتف المحمولة مصمَّم بعناية |

## الروابط

- [التوثيق](https://vant-ui.github.io/vant/)
- [التوثيق (احتياطي)](https://vant.pro/vant/)
- [سجل التغييرات](https://vant-ui.github.io/vant/#/en-US/changelog)
- [النقاشات](https://github.com/vant-ui/vant/discussions)

## المعاينة

امسح رمز QR التالي لفتح العرض التوضيحي:

<img src="https://fastly.jsdelivr.net/npm/@vant/assets/preview-qrcode.png" width="220" height="220" >

## الفريق الأساسي

المساهمون الأساسيون في Vant وVant Weapp:

| [![chenjiahan](https://avatars.githubusercontent.com/u/7237365?s=80&v=4)](https://github.com/chenjiahan/) | [![cookfront](https://avatars.githubusercontent.com/u/4829465?s=80&v=4)](https://github.com/cookfront/) | [![w91](https://avatars.githubusercontent.com/u/2599455?s=80&v=4)](https://github.com/w91/) | [![pangxie1991](https://avatars.githubusercontent.com/u/5961240?s=80&v=4)](https://github.com/pangxie1991/) | [![rex-zsd](https://avatars.githubusercontent.com/u/8767877?s=80&v=4)](https://github.com/rex-zsd/) | [![nemo-shen](https://avatars.githubusercontent.com/u/13480805?s=80&v=4)](https://github.com/nemo-shen/) |
| :-: | :-: | :-: | :-: | :-: | :-: |
| [chenjiahan](https://github.com/chenjiahan/) | [cookfront](https://github.com/cookfront/) | [wangnaiyi](https://github.com/w91/) | [pangxie](https://github.com/pangxie1991/) | [rex-zsd](https://github.com/rex-zsd/) | [nemo-shen](https://github.com/nemo-shen/) |

| [![Lindysen](https://avatars.githubusercontent.com/u/33708359?s=80&v=4)](https://github.com/Lindysen/) | [![JakeLaoyu](https://avatars.githubusercontent.com/u/16181940?s=80&v=4)](https://github.com/JakeLaoyu/) | [![landluck](https://avatars.githubusercontent.com/u/27060081?s=80&v=4)](https://github.com/landluck/) | [![wjw-gavin](https://avatars.githubusercontent.com/u/19986739?s=80&v=4)](https://github.com/wjw-gavin/) | [![inottn](https://avatars.githubusercontent.com/u/18509404?s=80&v=4)](https://github.com/inottn/) | [![zhousg](https://avatars.githubusercontent.com/u/15833290?s=80&v=4)](https://github.com/zhousg/) |
| :-: | :-: | :-: | :-: | :-: | :-: |
| [Lindysen](https://github.com/Lindysen/) | [JakeLaoyu](https://github.com/JakeLaoyu/) | [landluck](https://github.com/landluck/) | [wjw-gavin](https://github.com/wjw-gavin/) | [inottn](https://github.com/inottn/) | [zhousg](https://github.com/zhousg/) |

## دليل المساهمة

يُرجى قراءة [دليل المساهمة](./.github/CONTRIBUTING.md) قبل فتح طلب سحب (Pull Request).

## البدء عبر بيئة التطوير على الويب (Web IDE)

[https://github.dev/youzan/vant](https://github.dev/youzan/vant)

## الترخيص

يخضع Vant لرخصة [MIT](https://github.com/youzan/vant/blob/main/LICENSE).
