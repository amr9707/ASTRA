const details = document.querySelectorAll('.planet-detail');

function showPlanet() {
  const hash = window.location.hash.slice(1);
  const selected = document.getElementById(hash) || details[0];

  details.forEach((detail) => {
    detail.hidden = detail !== selected;
  });

  const name = selected.querySelector('h1').childNodes[0].textContent.trim();
  document.title = `أسترا | ${name}`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('hashchange', showPlanet);
showPlanet();
