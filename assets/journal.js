const nameOfBlog = 'Häkelideen und -anleitungen';
const main = document.querySelector('main');
const pages = new Map([
  ['about', { title: 'Über den Blog', body: '<p>Hier findest du Häkelprojekte mit überschaubarem Materialbedarf und Schritt-für-Schritt-Anleitungen. Die Projekte beginnen mit einem Grundmuster und zeigen, wie du Form, Farbe oder Größe für deine eigenen Ideen anpasst.</p><p>Die Projektbilder sind digitale Illustrationen. Die Anleitung gibt dir die Maschenfolge für deine eigene Version.</p>' }],
  ['contact', { title: 'Kontakt', body: '<p>Für Rückfragen zur Seite erreichst du uns per E-Mail unter <a href="mailto:contact@carolynadamsulo-creator.github.io">contact@carolynadamsulo-creator.github.io</a>.</p>' }],
  ['privacy', { title: 'Datenschutz', body: '<p>Der Blog lädt seine Bilder, Skripte und Styles aus dem eigenen Seitenverzeichnis. Die Seitennavigation nutzt den Abschnitt hinter dem Rautezeichen in der Adresse. Der Blogcode setzt keine Cookies und enthält keine Analyse- oder Werbeskripte.</p><p>Wenn du den E-Mail-Link verwendest, öffnet sich dein eigenes E-Mail-Programm. Angaben zur Verarbeitung durch den Hosting-Anbieter hängen davon ab, wo die Website bereitgestellt wird.</p>' }],
  ['terms', { title: 'Nutzung der Anleitungen', body: '<p>Die Häkelanleitungen sind für eigene Handarbeitsprojekte gedacht. Die Größe und das Aussehen der fertigen Stücke hängen von Garn, Nadelstärke und Fadenspannung ab.</p>' }]
]);
const formatDate = new Intl.DateTimeFormat('de-DE', { dateStyle:'long', timeZone:'UTC' });

function home() {
  return `<div class="frame">
    <section class="hero">
      <div class="hero-copy"><h1>Häkelideen und <span>-anleitungen</span></h1><p>Häkle bunte Quadrate, kleine Blüten und Stücke, die du jeden Tag benutzen kannst.</p><a class="button" href="#projekte">Anleitungen entdecken</a></div>
      <img src="./assets/haekeldecke-im-sessel.png" width="1536" height="1024" alt="Bunte Granny-Square-Decke auf einem pflaumenfarbenen Sessel" fetchpriority="high">
    </section>
    <section id="projekte" class="projects" aria-labelledby="projekt-titel">
      <div class="section-head"><h2 id="projekt-titel" tabindex="-1">Dein nächstes Häkelprojekt</h2></div>
      <div class="grid">${posts.map(post => `
        <article class="card">
          <a tabindex="-1" aria-hidden="true" href="#${post.id}"><img src="${post.image}" width="1536" height="1024" alt="" loading="lazy"></a>
          <span class="kicker">${post.category}</span>
          <h3><a href="#${post.id}">${post.title}</a></h3>
          <p>${post.summary}</p>
          <a class="read" href="#${post.id}" aria-label="Anleitung lesen: ${post.title}">Anleitung lesen</a>
        </article>`).join('')}</div>
    </section>
    <section class="atelier" aria-labelledby="atelier-titel">
      <img src="./assets/garn-und-haekelnadel.png" width="1536" height="1024" alt="Goldfarbene Häkelnadel auf einem mehrfarbigen Probestück" loading="lazy">
      <div><h2 id="atelier-titel">Kleine Projekte für Garnreste</h2><p>Ein paar Meter Baumwollgarn reichen für eine Blüte. Für ein größeres Projekt häkelst du mehrere Quadrate und setzt sie nach und nach zusammen.</p><a href="#haekelblumen-mit-fuenf-bluetenblaettern">Mit einer Blüte anfangen</a></div>
    </section>
  </div>`;
}

function render() {
  const route = location.hash.slice(1);
  const page = pages.get(route);
  const post = posts.find(item => item.id === route);
  const isHome = ['', 'projekte', 'inhalt'].includes(route);
  if (route === 'inhalt' && main.hasChildNodes()) { main.focus(); return; }
  document.title = isHome ? nameOfBlog : `${(post || page)?.title || 'Seite nicht gefunden'} | ${nameOfBlog}`;
  document.querySelectorAll('nav a').forEach(link => {
    if (route && link.hash === location.hash) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (isHome) {
    if (!main.querySelector('.hero')) main.innerHTML = home();
    if (route === 'projekte') {
      document.querySelector('#projekt-titel').focus({preventScroll:true});
      document.querySelector('#projekte').scrollIntoView();
    } else if (route === 'inhalt') {
      main.focus();
    } else {
      window.scrollTo({top:0, behavior:'instant'});
    }
    return;
  }
  const title = (post || page)?.title || 'Seite nicht gefunden';
  main.innerHTML = `<div class="frame"><article class="reader">
    <a class="back" href="#${post ? 'projekte' : ''}">${post ? 'Alle Anleitungen' : 'Zur Startseite'}</a>
    <h1 tabindex="-1">${title}</h1>
    ${post ? `<time datetime="${post.iso}">${formatDate.format(new Date(post.iso))}</time><img class="cover" src="${post.image}" width="1536" height="1024" alt="${post.alt}">` : ''}
    ${post ? `<details class="post-preview"><summary>Beschreibung zum Merken</summary><p>${post.excerpt}</p></details>` : ''}
    <div class="prose">${post?.content || page?.body || '<p>Diese Seite ist unter der angegebenen Adresse nicht verfügbar.</p>'}</div>
  </article></div>`;
  main.querySelector('h1').focus({preventScroll:true});
  window.scrollTo({top:0, behavior:'instant'});
}

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView();
});
window.addEventListener('hashchange', render);
render();