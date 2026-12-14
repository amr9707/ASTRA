import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS } from '../../data/site.js';
import { PlusCircleIcon } from '../Icons.jsx';

/** Full four-column footer used on the Sun and Milky Way pages. */
export default function Footer() {
  return (
    <footer className="bg-ink-foot">
      <div className="max-w-[1340px] mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1.1fr_1.3fr_1.3fr_1fr] gap-8 xl:gap-10">
          <div>
            <div className="text-[22px] font-extrabold">ASTRA | أسترا</div>
            <p className="mt-3 text-[13px] leading-[2] text-white/65 max-w-[290px]">
              منصة علمية وتفاعلية لاستكشاف المجموعة الشمسية ومجرات الكون، مُصممة وفق أحدث تقنيات الويب الحديثة لنقل روعة الفضاء إلى المستكشف العربي.
            </p>
            <p className="mt-4 flex items-center gap-1.5 text-[13px] font-bold text-[#d9a858]">
              <PlusCircleIcon />
              كلية علوم الحاسب - فريق أسترا
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[17px] font-bold">{col.title}</h4>
              <ul className="mt-4 space-y-2.5 text-[13px] text-white/70">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link to={link.to} className="hover:text-white">{link.label}</Link>
                    ) : (
                      <a href="#" className="hover:text-white">{link.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 xl:mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[13px] text-white/75">مشروع برمجة الويب 1 - كلية علوم الحاسب - فريق أسترا © 2026</p>
          <p className="font-mono text-[12px] font-bold text-white/45" dir="ltr">
            <span className="text-[#b89a5a]">ONLINE</span> &nbsp;•&nbsp; ASTRA OBSERVATORY v1.0
          </p>
        </div>
      </div>
    </footer>
  );
}
