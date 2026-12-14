import { Link } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function NotFoundPage() {
  useDocumentTitle("الصفحة غير موجودة | أسترا");

  return (
    <PageLayout theme="about" footer="bar">
      <section className="py-28 md:py-40 text-center">
        <p
          className="font-mono text-[13px] font-bold tracking-wider text-cyan-300"
          dir="ltr"
        >
          ERROR 404 // SIGNAL LOST
        </p>
        <h1 className="mt-4 text-[34px] md:text-[48px] font-extrabold">
          ضللنا الطريق في الفضاء السحيق
        </h1>
        <p className="mt-3 text-[15px] text-white/65">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
        </p>
        <Link
          to="/sun"
          className="inline-flex items-center gap-2 mt-8 px-7 py-3 rounded-lg bg-gradient-to-b from-[#e0ad62] to-[#c9934a] text-[#1e1406] font-bold"
        >
          العودة إلى الشمس
          <span>&larr;</span>
        </Link>
      </section>
    </PageLayout>
  );
}
