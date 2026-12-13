// One decorative photo from Openverse (CC0 / public domain, no API key). Stays hidden if unavailable.
(async () => {
  const figure = document.getElementById('stock');
  try {
    const res = await fetch('https://api.openverse.org/v1/images/?q=circuit+board+macro&license=cc0,pdm&aspect_ratio=wide&page_size=1');
    const item = (await res.json()).results?.[0];
    if (!item) return;
    const img = figure.querySelector('img');
    img.onload = () => window.ScrollTrigger?.refresh();
    img.onerror = () => { figure.hidden = true; };
    img.src = item.url;
    const link = Object.assign(document.createElement('a'), { href: item.foreign_landing_url, target: '_blank', rel: 'noopener', textContent: `${item.title || 'Photo'} — ${item.creator || 'Openverse'} (${item.license.toUpperCase()})` });
    figure.querySelector('figcaption').append(link);
    figure.hidden = false;
  } catch {}
})();
