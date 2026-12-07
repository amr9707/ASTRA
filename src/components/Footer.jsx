function Footer({ year = '٢٠٢٦' }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <span>أسترا © {year}</span>
        <span>مشروع تعليمي عربي عن الفضاء</span>
        <a href="#home">العودة إلى الأعلى ↑</a>
      </div>
    </footer>
  );
}

export default Footer;
