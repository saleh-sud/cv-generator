/**
 * إعدادات الإعلانات – هذا هو الملف الوحيد الذي تعدّله لتشغيل/إيقاف المنصات ولصق أكوادها.
 *
 * - enabled: true/false لتشغيل المنصة أو إيقافها بالكامل.
 * - slots:   كود الإعلان (HTML/JS كما تعطيك المنصة) لكل مكان في الصفحة.
 *            يبقى فارغًا "" => لا يظهر شيء في هذا المكان لهذه المنصة.
 * - global:  أكواد تُحمَّل مرة واحدة في كل الصفحات (Popunder / Social Bar / In-Page Push / Video Slider).
 *
 * أماكن الإعلان:
 *   top     بانر علوي 728×90 (على الشاشات الكبيرة)
 *   mobile  بانر علوي للجوال 320×100 (يحلّ مكان top تلقائيًا على الشاشات الصغيرة)
 *   content وسط المحتوى 468×60
 *   sidebar جانبي 300×250
 *   native  إعلان Native بعرض المحتوى
 *
 * كل المنصات مضبوطة على "بدون إعلانات للبالغين".
 */
export type AdSlotName = "top" | "mobile" | "content" | "sidebar" | "native";
export type AdNetworkId = "hilltopads" | "aads";

export interface AdNetworkConfig {
  label: string;
  enabled: boolean;
  slots: Record<AdSlotName, string>;
  global: string;
}

/** صيغة كود HilltopAds MultiTag (نفس الكود الذي تعطيه المنصة، فقط الرابط يتغير). */
const hilltop = (src: string) =>
  `<script>(function(oast){var d=document,s=d.createElement('script'),l=d.currentScript||d.scripts[d.scripts.length-1];s.settings=oast||{};s.src="${src}";s.async=true;s.referrerPolicy='no-referrer-when-downgrade';l.parentNode.insertBefore(s,l);})({})</script>`;

/** A-ADS: وحدة واحدة Adaptive (#2463568) تتكيّف مع حجم كل مكان. */
const AADS_UNIT = `<iframe data-aa='2463568' src='https://acceptable.a-ads.com/2463568/?size=Adaptive' style='border:0;padding:0;width:100%;height:100%;overflow:hidden;display:block;margin:auto'></iframe>`;

/**
 * A-ADS sticky (the "Sticky" position from the A-ADS code page, same unit #2463568):
 *  - footer bar on every screen, with a close (×) button;
 *  - left and right vertical bars only on wide screens (>= 1500px), so they never cover the page content.
 * Hidden when printing. Loaded once by GlobalAds after the visitor's first interaction.
 */
const aadsFrame = (w: string, h: string) =>
  `<iframe data-aa='2463568' src='https://acceptable.a-ads.com/2463568/?size=Adaptive' title='A-ADS ad' style='border:0;padding:0;width:${w};height:${h};overflow:hidden;display:block;margin:auto'></iframe>`;
const AADS_STICKY = `<style>
.aads-st{position:fixed;z-index:99999}
.aads-st input:checked+div{display:none}
.aads-st label{position:absolute;z-index:2;cursor:pointer;border-radius:4px;background:rgba(248,248,249,.85);padding:4px;line-height:0}
.aads-st-foot{left:0;right:0;bottom:0;text-align:center}
.aads-st-foot>div{position:relative;width:100%;max-width:728px;margin:0 auto}
@media (max-width:600px){.aads-st-foot iframe{height:60px!important}}
.aads-st-foot label{right:12px;top:-26px}
.aads-st-side{top:50%;transform:translateY(-50%);width:120px;height:600px;display:none}
.aads-st-side label{top:-26px;right:0}
.aads-st-left{left:8px}.aads-st-right{right:8px}
@media (min-width:1500px){.aads-st-side{display:block}}
@media print{.aads-st{display:none!important}}
</style>
<div class="aads-st aads-st-foot"><input type="checkbox" id="aads-x-foot" hidden autocomplete="off"><div><label for="aads-x-foot" aria-label="Close ad">&#10005;</label>${aadsFrame("100%", "90px")}</div></div>
<div class="aads-st aads-st-side aads-st-left"><input type="checkbox" id="aads-x-left" hidden autocomplete="off"><div style="position:relative;width:120px;height:600px"><label for="aads-x-left" aria-label="Close ad">&#10005;</label>${aadsFrame("120px", "600px")}</div></div>
<div class="aads-st aads-st-side aads-st-right"><input type="checkbox" id="aads-x-right" hidden autocomplete="off"><div style="position:relative;width:120px;height:600px"><label for="aads-x-right" aria-label="Close ad">&#10005;</label>${aadsFrame("120px", "600px")}</div></div>`;

export const ADS_CONFIG: Record<AdNetworkId, AdNetworkConfig> = {
  hilltopads: {
    label: "HilltopAds",
    enabled: true, // Back on 2026-12-16 (owner's request): HilltopAds only.
    slots: {
      top: "",
      // 300x100 zone 7669861, site cv.wasl-jobs.com
      mobile: hilltop("https://prizefamily.com/b/XUV.sNd/GSlA0YYOW_cP/Re/m/9suEZ/UJlUkgPuT_c/2wN/jDki4/NqjYEItwNNzwYv2mOGTygb2/NdQW"),
      content: "",
      // 300x250 zone 7669829, site cv.wasl-jobs.com
      sidebar: hilltop("https://prizefamily.com/bvXpVns/d.Gylr0OYqW/cb/ze/m/9_upZ/UKl/kxPpTlcv2zN/jvkN4/MxjwkCtgNtz/Yn2ROpTGgTz/MrwF"),
      native: "",
    },
    // HilltopAds formats for cv.wasl-jobs.com (site 933070), created 2026-12-16: Popunder 7738933, In-Page Push 7738941, Video Slider 7738969.
    global: [
      hilltop("//enchantingboss.com/c.DP9S6Ebz2h5olBS/WvQ/9/NtzPcLzyOYD/k/zyMKy/0J3-N/zjMW4zOZTBMi3V"),
      hilltop("//unfoldedtrade.com/bdX/V/s.dKGzlU0AYfWycP/WeMmA9quJZbUKlBkJPPTBch3HMhz/gd5zNLDoEst/NrzjcKzSOwD/kT0-NTQA"),
      hilltop("//unfoldedtrade.com/b/XBVRsyd.G/lq0AYzW/cf/be/mQ9uu/ZJU/lxkePlT/c/3OM/zdgR5GNUj/kLt/N/zzcQz/OqDUkp3qM/wn"),
    ].join(""),
  },
  aads: {
    label: "A-ADS",
    enabled: false, // Stopped 2026-12-16 (owner's request). Codes kept below.
    slots: {
      top: AADS_UNIT,
      mobile: AADS_UNIT,
      content: AADS_UNIT,
      sidebar: AADS_UNIT,
      native: AADS_UNIT,
    },
    // Sticky footer + side bars (see AADS_STICKY above).
    global: AADS_STICKY,
  },
};

/** ترتيب ظهور المنصات داخل نفس المكان. */
export const AD_NETWORK_ORDER: AdNetworkId[] = ["hilltopads", "aads"];
