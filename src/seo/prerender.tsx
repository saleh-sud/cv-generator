/**
 * يرسم صفحات React نفسها إلى HTML وقت البناء (scripts/postbuild.mjs)، حتى يراها
 * محرك البحث ووكيل الذكاء الاصطناعي بدون JavaScript. نفس المحتوى الذي يراه الزائر.
 * لا يُستورد من التطبيق. المقالات لها مولّدها الخاص في postbuild.
 */
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "../pages/Home";
import CvGeneratorAr from "../pages/CvGeneratorAr";
import CvGeneratorEn from "../pages/CvGeneratorEn";
import JobDescriptionGenerator from "../pages/JobDescriptionGenerator";
import SeoCvPage from "../pages/SeoCvPage";
import SeoJobPage from "../pages/SeoJobPage";
import Legal from "../pages/Legal";
import { langOfPath, setCurrentLang, stripLang } from "../utils/lang";

const noop = () => {};
const LEGAL = { "/about": "about", "/contact": "contact", "/privacy-policy": "privacy", "/terms": "terms" } as const;

/** HTML محتوى الصفحة، أو null للمسارات التي لا تُرسم هنا (المدونة). */
export function renderPage(route: string): string | null {
  const path = stripLang(route);
  const isRtl = langOfPath(route) === "ar";
  setCurrentLang(isRtl ? "ar" : "en");

  let page: ReactElement | null = null;
  if (path === "/") page = <Home isRtl={isRtl} onNavigate={noop} />;
  else if (path === "/tools/cv-generator-ar") page = <CvGeneratorAr />;
  else if (path === "/tools/cv-generator-en") page = <CvGeneratorEn />;
  else if (path === "/tools/job-description-generator") page = <JobDescriptionGenerator globalIsRtl={isRtl} />;
  else if (path.startsWith("/cv/"))
    page = <SeoCvPage slug={path.slice(4)} isRtl={isRtl} onNavigate={noop} onLoadCvDataToBuilder={noop} />;
  else if (path.startsWith("/job-description/"))
    page = <SeoJobPage slug={path.slice(17)} isRtl={isRtl} onNavigate={noop} onLoadJobDataToBuilder={noop} />;
  else if (path in LEGAL)
    page = <Legal pageType={LEGAL[path as keyof typeof LEGAL]} isRtl={isRtl} onNavigate={noop} />;

  return page && renderToStaticMarkup(page);
}
