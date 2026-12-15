const THEMES = {
  sun: "bg-page-sun",
  milky: "bg-page-milky",
  about: "bg-page-about",
};

export default function PageLayout({ theme = "sun", children }) {
  return (
    <div className={`min-h-screen ${THEMES[theme] ?? THEMES.sun}`}>
      <main className="stars">
        {theme === "about" ? (
          <div className="max-w-[1340px] mx-auto px-4 md:px-6">{children}</div>
        ) : (
          children
        )}
      </main>
    </div>
  );
}
