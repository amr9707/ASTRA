function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> رحلة قصيرة إلى جوار الشمس</p>
        <h1>كل كوكب<br /><em>يحكي حكاية.</em></h1>
        <p className="hero-text">مرحباً بك في أسترا؛ مساحة عربية بسيطة للتعرّف على المجموعة الشمسية، كوكباً بعد كوكب.</p>
        <div className="hero-actions"><a className="button button-primary" href="#planets">اكتشف الكواكب <span aria-hidden="true">←</span></a><a className="text-link" href="#about">لماذا أسترا؟ <span aria-hidden="true">↓</span></a></div>
        <div className="hero-stats" aria-label="معلومات سريعة"><div><strong>٢</strong><span>كوكبان نبدأ بهما</span></div><div><strong>٤٫٦</strong><span>مليار سنة عمر النظام</span></div><div><strong>∞</strong><span>أسئلة تستحق الاكتشاف</span></div></div>
      </div>
      <div className="hero-art" aria-label="رسم زخرفي للشمس والكواكب"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="sun"><span>☼</span></div><div className="planet-orb mercury-orb"><span /></div><div className="planet-orb venus-orb"><span /></div><div className="star star-one">✦</div><div className="star star-two">✦</div><div className="star star-three">·</div><div className="art-caption"><span /> نظامنا الشمسي، من منظور جديد</div></div>
    </section>
  );
}

export default Hero;
