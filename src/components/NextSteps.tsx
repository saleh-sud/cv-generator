/** روابط من صفحات النماذج والمقالات إلى باقي مواقع وصل التي تكمل التقديم على وظيفة. */
export default function NextSteps({ isRtl }: { isRtl: boolean }) {
  const links: [string, string][] = [
    ["https://wasl-jobs.com/jobs", isRtl ? "ابحث عن وظيفة شاغرة" : "Find open jobs"],
    ["https://tools.wasl-jobs.com/interview-questions/", isRtl ? "أسئلة المقابلة وأجوبتها (بالإنجليزية)" : "Interview questions and answers"],
    ["https://tools.wasl-jobs.com/cover-letter-generator/", isRtl ? "اكتب رسالة التغطية (بالإنجليزية)" : "Write a cover letter"],
    ["https://tools.wasl-jobs.com/take-home-pay/", isRtl ? "احسب صافي الراتب (أمريكا وبريطانيا وكندا وأستراليا)" : "Calculate take-home pay"],
  ];
  return (
    <section className="max-w-7xl mx-auto mt-8 bg-white border border-slate-200 rounded-2xl p-5 md:p-6" dir={isRtl ? "rtl" : "ltr"}>
      <h2 className="font-bold text-slate-900 text-lg mb-3">{isRtl ? "خطوتك التالية" : "Your next step"}</h2>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {links.map(([href, label]) => (
          <li key={href}><a href={href} className="inline-block py-1 font-semibold text-sky-700 underline">{label}</a></li>
        ))}
      </ul>
    </section>
  );
}
