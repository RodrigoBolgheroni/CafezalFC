const main = document.querySelector('main')
const menu = document.querySelector('#menu')
const gallery = document.querySelector('dialog')
const login = document.querySelector('.login')
const cover = document.querySelector('#cover')
const video = cover.querySelector('video')
const pause = cover.querySelector('.pause')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
let game = 0
let photo = 0
let photos = []

const image = (file, alt = '') => `<img src="assets/${file}.jpg" alt="${alt}">`
const date = day => day.length === 5 ? day + '/2027' : day
const isoDate = day => date(day).split('/').reverse().join('-')
const latest = [...noticias].sort((a,b) => isoDate(b[2]).localeCompare(isoDate(a[2])))
const arrows = (type, label) => `<button class="arrow prev" data-${type}="-1" aria-label="${label} anterior"></button><button class="arrow" data-${type}="1" aria-label="${label} seguinte"></button>`
const team = (name, code, rival = false) => `<span class="team${rival ? ' rival' : ''}">${name}<b>${code}</b></span>`
function fixture() {
  const [name, code, day, time, home] = jogos[game]
  const club = team('Costa Azul', 'CAFC')
  const rival = team(name, code, true)
  document.querySelector('#game').innerHTML = `
    <div class="league"><b>Campeonato Paulista 2027</b><small>${game + 1}ª rodada</small></div>
    <div class="versus">${home ? club : rival}<em>×</em>${home ? rival : club}</div>
    <div class="when"><b>${date(day)} · ${time}</b><small>${home ? '<a href="#ingressos-' + (game+1) + '">Arena Costa Azul</a>' : 'Fora de casa'}</small></div>`
}

function showCover(visible) {
  cover.hidden = !visible
  if (!visible) {
    video.pause()
    return
  }
  if (!reducedMotion.matches) playCover()
}
function playCover() {
  if (!video.src) video.src = 'assets/arena.mp4'
  video.play().catch(() => { pause.hidden = Boolean(video.error) })
}
pause.onclick = () => {
  if (video.paused) playCover()
  else video.pause()
}
video.onplay = video.onpause = () => {
  pause.textContent = video.paused ? '▶' : 'Ⅱ'
  pause.setAttribute('aria-label', video.paused ? 'Reproduzir vídeo' : 'Pausar vídeo')
}
function cards(items) {
  return `<div class="grid">${items.map(([id, file, day, title, intro]) => `
    <a class="card" href="#${id}"><figure>${image(file)}</figure>
      <time datetime="${isoDate(day)}">${date(day)}</time><h3>${title}</h3><p>${intro}</p><b>Ler mais</b>
    </a>`).join('')}</div>`
}
function carousel(title, items, link, label) {
  return `<section class="wrap section carousel" aria-label="${title}">
    <div class="heading"><h2>${title}</h2><div class="controls">${arrows('shift', title)}</div></div>
    ${items}
    <a class="btn more" href="#${link}">${label}</a>
  </section>`
}
function athletes(key) {
  return `<div class="grid">${elencos[key].map(([number,name,position]) => `
    <a href="#${key}-${number}" class="player">
      <strong>${number}</strong><div><h3>${name}</h3><p>${position}</p></div>
    </a>`).join('')}</div>`
}
function players(key) {
  return `<div class="squads">${carousel('Elenco ' + key, athletes(key), key, 'Ver elenco completo')}</div>`
}
function home() {
  return `<h1 class="visually-hidden">Costa Azul Futebol Clube</h1>
    <div class="latest">${carousel('Notícias do Costa Azul',cards(latest),'todas-noticias','Ver todas as notícias')}</div>
    ${players('masculino')}${players('feminino')}
    <section class="channel">${image('1884574')}<div class="wrap"><h2>TV Costa Azul</h2><p>Melhores momentos, bastidores e entrevistas</p><a class="btn" href="#tv">Assistir agora</a></div></section>
    <section class="wrap section"><div class="heading"><h2>Álbuns</h2><a href="#albuns">Ver todos</a></div>${albums()}</section>
    <section class="wrap section partners"><h2>Patrocinadores</h2><b>Maré Sports</b><b>Banco Litoral</b><b>Via Norte</b></section>`
}
function albums() {
  return `<div class="grid">${albuns.map(([name, file, ...rest], i) => `<a class="card" href="#album-${i+1}"><figure>${image(file)}</figure><h3>${name}</h3><small>${rest.length+1} fotos</small></a>`).join('')}</div>`
}
function album([name, ...files]) {
  photos = files
  return `<div class="wrap section page"><a class="back" href="#albuns">Álbuns</a><h1>${name}</h1>
    <div class="grid">${files.map((file, i) => `<button class="card" data-photo-index="${i}" aria-label="Ampliar foto ${i+1} de ${files.length}"><figure>${image(file)}</figure></button>`).join('')}</div></div>`
}
function transparency() {
  return page('Transparência', `<p>Documentos demonstrativos do Costa Azul Futebol Clube.</p>
    ${documentos.map(([file, title, day]) => `<a class="row report" href="assets/${file}.pdf" target="_blank" rel="noopener">
      <div><time>${date(day)}</time><h3>${title}</h3></div><b>Visualizar PDF</b></a>`).join('')}
    <details class="row"><summary>Gestão do clube</summary><p>O conselho deliberativo reúne 30 membros eleitos pelos associados. O mandato atual termina em dezembro de 2027.</p></details>`)
}
function page(title, content) {
  return `<div class="wrap section page"><a class="back" href="#inicio">Início</a><h1>${title}</h1>${content}</div>`
}
function article([id, file, day, title, intro, body, women]) {
  return `<article class="wrap section"><a class="back" href="#noticias${women ? '-f' : ''}">Notícias do futebol ${women?'feminino':'masculino'}</a>
    <time datetime="${isoDate(day)}">${date(day)}</time><h1>${title}</h1>${image(file)}<p>${intro}</p><p>${body}</p></article>`
}
function squad(key) {
  return page('Elenco ' + key, `<div class="tabs"><a href="#masculino">Masculino</a><a href="#feminino">Feminino</a></div>
    ${athletes(key)}`)
}
function athlete(key, [number,name,position,height,age,city]) {
  return `<div class="wrap section page">
    <a class="back" href="#${key}">Elenco ${key}</a>
    <div class="bio"><strong>${number}</strong><div><h1>${name}</h1><h2>${position}</h2>
    <dl><div><dt>Altura</dt><dd>${(height/100).toFixed(2).replace('.',',')} m</dd></div>
    <div><dt>Idade</dt><dd>${age} anos</dd></div>
    <div><dt>Cidade natal</dt><dd>${city}</dd></div></dl></div></div></div>`
}
function tickets(selected) {
  return page('Ingressos', `<p>Jogos na Arena Costa Azul. Os ingressos serão vendidos na bilheteria a partir de duas horas antes da partida.</p>
    ${jogos.map(([name, code, day, time, home], i) => home ? `<details class="row" ${selected === i ? 'open' : ''}><summary>Costa Azul × ${name} <span>${date(day)} · ${time}</span></summary>
    <p>${i+1}ª rodada do Campeonato Paulista. Arquibancada R$ 40,00 e cadeira R$ 70,00. Meia-entrada com comprovante.</p><p>Bilheteria na Avenida da Praia, 200.</p></details>` : '').join('')}`)
}
function profile() {
  const name = sessionStorage.getItem('torcedor')
  if (name) return page('Meu perfil', '<p id="user"></p><button class="btn" id="logout">Sair</button>')
  return page('Fazer login', `<form id="profile"><p>Perfil de demonstração válido nesta aba.</p><label>Nome do torcedor<input name="name" required maxlength="60" pattern=".*\\S.*"></label><button class="btn">Entrar</button></form>`)
}
const pages = {
  inicio: home,
  historia: () => page('História', `<article>${image('1884574')}
    <h2>Da praia à arena</h2>
    <section class="milestone"><h3>1954</h3><div><h3>Fundação</h3><p>Em 12 de março, pescadores e trabalhadores do porto de Santos fundaram o Costa Azul Futebol Clube. O primeiro time representava o bairro da Ponta da Praia e jogava em um campo de areia.</p></div></section>
    <section class="milestone"><h3>1982</h3><div><h3>Inauguração da arena</h3><p>A Arena Costa Azul abriu as portas no terreno do antigo campo. A arquibancada da Avenida da Praia recebeu a torcida para o primeiro jogo no novo gramado.</p></div></section>
    <section class="milestone"><h3>2008</h3><div><h3>Estreia do feminino</h3><p>A equipe feminina disputou pela primeira vez o Campeonato Paulista. O clube passou a receber as partidas das duas equipes na arena.</p></div></section>
    <section class="milestone"><h3>2026</h3><div><h3>Acesso à primeira divisão</h3><p>O time masculino conquistou o acesso à elite paulista diante da torcida. A estreia na primeira divisão ficou marcada para janeiro de 2027.</p></div></section>
    </article>`),
  noticias: () => news(false),
  'noticias-f': () => news(true),
  'todas-noticias': () => news(),
  masculino: () => squad('masculino'),
  feminino: () => squad('feminino'),
  ingressos: tickets,
  albuns: () => page('Álbuns', albums()),
  lojas: () => page('Lojas oficiais', `<div class="row"><h3>Loja da Arena</h3><p>Avenida da Praia, 200 · Santos, SP</p><p>Terça a sábado, das 10h às 18h. Em dias de jogo, até o fim da partida.</p></div><div class="row"><h3>Loja do Centro</h3><p>Rua do Comércio, 54 · Santos, SP</p><p>Segunda a sexta, das 9h às 18h.</p></div>`),
  transparencia: transparency,
  perfil: profile,
  tv: () => page('TV Costa Azul', `<video controls playsinline preload="metadata" poster="assets/1884574.jpg" src="assets/jogo.mp4" aria-label="Partida de futebol vista do alto"></video><p>Partida vista do alto · Vídeo demonstrativo</p>`)
}
for (const [key, team] of Object.entries(elencos)) {
  for (const player of team) pages[key + '-' + player[0]] = () => athlete(key, player)
}
albuns.forEach((item, index) => {
  pages['album-' + (index+1)] = () => album(item)
})
jogos.forEach((match, index) => {
  if (match[4]) pages['ingressos-' + (index+1)] = () => tickets(index)
})
function news(women) {
  const title = women === undefined ? 'Notícias do Costa Azul' : 'Notícias do futebol ' + (women ? 'feminino' : 'masculino')
  const items = women === undefined ? latest : latest.filter(item => Boolean(item[6]) === women)
  return page(title, `<div class="tabs"><a href="#todas-noticias">Todas</a><a href="#noticias">Masculino</a><a href="#noticias-f">Feminino</a></div>` + cards(items))
}
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false')
  document.querySelectorAll('nav details').forEach(el => el.open = false)
}
function render() {
  closeMenu()
  gallery.close()
  const id = location.hash.slice(1) || 'inicio'
  const story = noticias.find(item => item[0] === id)
  const isHome = id === 'inicio' || (!story && !Object.hasOwn(pages, id))
  main.innerHTML = isHome ? home() : story ? article(story) : pages[id]()
  showCover(isHome)
  const name = sessionStorage.getItem('torcedor')
  login.textContent = name ? 'Meu perfil' : 'Fazer login'
  if (document.querySelector('#user')) document.querySelector('#user').textContent = 'Olá, ' + name
  document.title = isHome ? 'Costa Azul FC' : main.querySelector('h1').textContent + ' | Costa Azul FC'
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
  img.alt = main.querySelector('h1').textContent + ' · Foto ' + (photo+1)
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
  if (el.matches('nav summary')) document.querySelectorAll('nav details').forEach(d => {
    if (d !== el.parentElement) d.open = false
  })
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
  if (el.id === 'logout') {
    sessionStorage.removeItem('torcedor')
    render()
  }
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !gallery.open) {
    if (menu.getAttribute('aria-expanded') === 'true') menu.focus()
    else document.querySelector('nav details[open] summary')?.focus()
    closeMenu()
  }
  if (gallery.open && ['ArrowLeft','ArrowRight'].includes(event.key)) showPhoto(event.key === 'ArrowLeft' ? -1 : 1)
})
document.addEventListener('submit', event => {
  event.preventDefault()
  const form = event.target
  if (form.id === 'profile') {
    sessionStorage.setItem('torcedor', form.elements.name.value.trim())
    render()
  } else {
    localStorage.setItem('newsletter', form.elements.email.value)
    form.querySelector('small').textContent = 'E-mail salvo neste dispositivo.'
    form.reset()
  }
})
history.scrollRestoration = 'manual'
window.addEventListener('hashchange', render)
fixture()
render()
