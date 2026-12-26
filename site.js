const main = document.querySelector('main')
const menu = document.querySelector('#menu')
const gallery = document.querySelector('dialog')
const cover = document.querySelector('#cover')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
let game = 0
let photo = 0
let photos = []

const image = file => `<img src="assets/${file}.jpg" alt="${fotos[file][0]}">`
const arrows = title => `<button class="arrow prev" data-shift="-1" aria-label="${title} anterior"></button><button class="arrow" data-shift="1" aria-label="${title} seguinte"></button>`
const source = (url, label) => `<a class="source" href="${url}" target="_blank" rel="noopener">${label}</a>`
const team = name => `<span class="team">${name}${name === 'Cafezal FC' ? '<img src="assets/escudo.png" alt="">' : ''}</span>`
function score([day, stage, home, left, right, away, venue]) {
  return `<div class="league"><b>Primeira Divisão de SBC</b><small>${stage}</small></div>
    <div class="versus">${team(home)}<b>${left} × ${right}</b>${team(away)}</div>
    <div class="when"><b>${day}/2026</b><small>${venue}</small></div>`
}
function fixture() {
  document.querySelector('#game').innerHTML = score(jogos[game])
}
function cards() {
  return `<div class="grid">${noticias.map(([id, file, day, title, intro]) => `
    <a class="card" href="#${id}"><figure>${image(file)}</figure>
      <time>${day}/2026</time><h3>${title}</h3><p>${intro}</p><b>Ler mais</b>
    </a>`).join('')}</div>`
}
function carousel(title, items, link, label) {
  return `<section class="wrap section carousel" aria-label="${title}">
    <div class="heading"><h2>${title}</h2><div class="controls">${arrows(title)}</div></div>
    ${items}
    <a class="btn more" href="#${link}">${label}</a>
  </section>`
}
function athletes() {
  return `<div class="grid roster">${elenco.map(([name, position, id]) => `
    <a class="player" href="https://uniligas.com.br/atletas/${id}?campeonato_id=37&visita=1" rel="noopener" target="_blank">
      <img src="assets/elenco/${id}.jpg" alt="" width="400" height="400" loading="lazy">
      <div><h3>${name}</h3><p>${position}</p></div>
    </a>`).join('')}</div>`
}
function sponsors() {
  return `<section class="sponsors" aria-labelledby="partners-title">
    <div class="wrap section">
      <h2 id="partners-title">Patrocinadores de 2026</h2>
      <div class="logos">${patrocinadores.map(([name,x,y]) => `
        <span role="img" aria-label="${name}" title="${name}" style="--x:${x};--y:${y}"></span>`).join('')}</div>
      ${source(instagram + 'p/Dak9YlVgMf1/', 'Ver cartaz do Cafezal no Instagram')}
    </div>
  </section>`
}
function socialLinks() {
  return redes.map(([name, icon, url]) => {
    const glyph = `<span aria-hidden="true">&#x${icon};</span>`
    return url
      ? `<a href="${url}" aria-label="Seguir o Cafezal no ${name}" title="${name}" target="_blank" rel="noopener">${glyph}</a>`
      : `<span role="img" aria-label="${name} sem link cadastrado" title="${name} sem link cadastrado">${glyph}</span>`
  }).join('')
}
document.querySelector('footer .networks').innerHTML = socialLinks()

function home() {
  return `<div class="latest">${carousel('Notícias do Cafezal', cards(), 'noticias', 'Ver todas as notícias')}</div>
    <div class="squads">${carousel('Elenco 2026', athletes(), 'elenco', 'Ver elenco completo')}</div>
    <section class="wrap section"><div class="heading"><h2>Álbuns</h2><a href="#albuns">Ver todos</a></div>${albums()}</section>
    <section class="channel" aria-labelledby="social-title"><div class="wrap">
      <h2 id="social-title">Siga o Cafezal nas redes sociais</h2>
      <div class="networks">${socialLinks()}</div>
    </div></section>
    ${sponsors()}`
}
function albums() {
  return `<div class="grid">${albuns.map(([name, file, ...rest], i) => `<a class="card" href="#album-${i+1}"><figure>${image(file)}</figure><h3>${name}</h3><small>${rest.length+1} fotos</small></a>`).join('')}</div>`
}
function album([name, ...files]) {
  photos = files
  return `<div class="wrap section page"><a class="back" href="#albuns">Álbuns</a><h1>${name}</h1>
    <div class="grid">${files.map((file, i) => `<button class="card" data-photo-index="${i}" aria-label="Ampliar foto ${i+1} de ${files.length}"><figure>${image(file)}</figure></button>`).join('')}</div></div>`
}
function page(title, content) {
  return `<div class="wrap section page"><a class="back" href="#inicio">Início</a><h1>${title}</h1>${content}</div>`
}
function article([id, file, day, title, intro, body]) {
  const [, author, url] = fotos[file]
  return `<article class="wrap section"><a class="back" href="#noticias">Notícias</a>
    <time>${day}/2026</time><h1>${title}</h1>${image(file)}<p>${intro}</p><p>${body}</p>
    ${source(url, 'Publicação de ' + author)}
    ${id === 'camisa' ? '' : source(liga, 'Resultados na Liga de Futebol de SBC')}</article>`
}
const pages = {
  historia: () => page('História', `<article>${image('camisa')}<h2>Desde 1987</h2>
    <p>O Cafezal Futebol Clube nasceu em 1987 em São Bernardo do Campo, no ABC Paulista. A equipe de futebol amador leva o nome da comunidade do Cafezal.</p>
    <p>Em 2026, o clube disputou a Primeira Divisão da Liga de Futebol de São Bernardo do Campo. A campanha teve 12 partidas, com seis vitórias, dois empates e quatro derrotas.</p>
    ${source(instagram, 'Instagram do Cafezal FC')}${source(liga, 'Campanha de 2026 na Liga de Futebol de SBC')}</article>`),
  noticias: () => page('Notícias do Cafezal', cards()),
  jogos: () => page('Resultados de 2026', `<h2>Primeira Divisão de SBC</h2>
    ${jogos.map(match => '<div class="row result">' + score(match) + '</div>').join('')}
    ${source(liga, 'Confira os jogos na Liga de Futebol de SBC')}`),
  elenco: () => page('Elenco 2026', athletes() + source(liga, 'Confira o elenco na Liga de Futebol de SBC')),
  albuns: () => page('Álbuns', albums())
}
noticias.forEach(item => { pages[item[0]] = () => article(item) })
albuns.forEach((item, index) => { pages['album-' + (index+1)] = () => album(item) })

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false')
  document.querySelectorAll('nav details').forEach(el => el.open = false)
}
function render() {
  closeMenu()
  gallery.close()
  const id = location.hash.slice(1) || 'inicio'
  const isHome = id === 'inicio' || !Object.hasOwn(pages, id)
  main.innerHTML = isHome ? home() : pages[id]()
  cover.hidden = !isHome
  document.title = isHome ? 'Cafezal Futebol Clube' : main.querySelector('h1').textContent + ' | Cafezal FC'
  const state = history.state
  if (Array.isArray(state?.offsets)) {
    main.querySelectorAll('.carousel .grid').forEach((grid, i) => {
      grid.scrollLeft = state.offsets[i]
    })
    window.scrollTo(0, state.top)
    main.querySelector('a[href="' + CSS.escape(state.link) + '"]')?.focus({preventScroll: true})
  } else {
    window.scrollTo(0,0)
    const heading = main.querySelector('h1')
    if (!isHome && heading) {
      heading.tabIndex = -1
      heading.focus({preventScroll: true})
    }
  }
}
function showPhoto(step) {
  photo = (photo + step + photos.length) % photos.length
  const img = gallery.querySelector('img')
  img.src = 'assets/' + photos[photo] + '.jpg'
  const [alt, author, url] = fotos[photos[photo]]
  img.alt = alt
  gallery.querySelector('.credit').href = url
  gallery.querySelector('.credit').textContent = author + ' · Ver publicação'
  gallery.querySelector('span').textContent = (photo+1) + ' / ' + photos.length
}
function shift(button) {
  const grid = button.closest('.carousel').querySelector('.grid')
  const step = grid.children[1].offsetLeft - grid.children[0].offsetLeft
  const end = grid.scrollWidth - grid.clientWidth
  const target = grid.scrollLeft + Number(button.dataset.shift) * step
  grid.scrollTo({left: target > end + 2 ? 0 : target < -2 ? end : target, behavior: reducedMotion.matches ? 'instant' : 'smooth'})
}
document.addEventListener('click', event => {
  const el = event.target.closest('button, a, summary')
  if (!event.target.closest('nav, #menu')) closeMenu()
  if (!el) return
  if (el === menu) menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') === 'false')
  if (el.matches('a')) {
    closeMenu()
    if (el.hash && el.hash !== location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      const offsets = Array.from(main.querySelectorAll('.carousel .grid'), grid => grid.scrollLeft)
      history.replaceState({top: scrollY, offsets, link: el.hash}, '')
    }
  }
  const data = el.dataset
  if (data.game) {
    game = (game + Number(data.game) + jogos.length) % jogos.length
    fixture()
  }
  if (data.shift) shift(el)
  if (data.photoIndex) {
    photo = Number(data.photoIndex)
    showPhoto(0)
    gallery.showModal()
  }
  if (data.photo) showPhoto(Number(data.photo))
  if (el.matches('.close')) gallery.close()

})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !gallery.open) {
    if (menu.getAttribute('aria-expanded') === 'true') menu.focus()
    else document.querySelector('nav details[open] summary')?.focus()
    closeMenu()
  }
  if (gallery.open && ['ArrowLeft','ArrowRight'].includes(event.key)) showPhoto(event.key === 'ArrowLeft' ? -1 : 1)
})
history.scrollRestoration = 'manual'
window.addEventListener('hashchange', render)
fixture()
render()
