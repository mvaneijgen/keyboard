const github = 'https://github.com/mvaneijgen/'
const layout = 'https://www.keyboard-layout-editor.com/#/gists/'
const projects = [
  {
    id: 'split', name: 'Split Flat', keys: '44', layout: 'Split', controller: '2 × Pro Micro',
    intro: 'My handwired split keyboard. A trackpad sits between the two halves, with a dial under my right thumb.',
    repo: 'mvaneijgen_split_flat',
    story: [
      'I split the board down the middle so I could move each half independently. Each hand gets three rows of six keys. The original layout has four thumb positions per side. In the setup pictured here, a large dial takes one of those spots on the right. The taller middle columns follow the reach of my fingers.',
      'Each Pro Micro scans a 4 × 6 matrix. That leaves two positions unused on each half. The controllers talk over a serial connection through the TRRS cable.',
      'I hold a thumb key to put 1 through 0 across the top row. Holding A, S, D or F gives me Control, Option, Command or Shift. My other hand has the same modifiers in reverse order.'
    ],
    links: {
      'Keyboard layout': layout + 'b696cb87b4e10608d2374c7b42fde7b5',
      'Dual encoder firmware variant': github + 'mvaneijgen_split_keyboard'
    },
    caption: 'Split Flat with the trackpad between the two halves and the black thumb dial on the right.',
    wiring: 'Both halves open, with the Pro Micros and TRRS jacks wired up.'
  },
  {
    id: 'small', name: 'Small 40%', keys: '44', layout: '40%', controller: 'Pro Micro',
    intro: 'Four rows, a split spacebar and no number row. I put numbers and symbols on a layer I can reach with my thumb.',
    repo: 'mvaneijgen_small_40',
    story: [
      'I printed a plate for 44 switches and handwired them into a 4 × 12 matrix. The wide keys on the bottom row need stabilizers. You can see the red inserts for them in the wiring photo.',
      'I gave the two wide keys different jobs. The right one is Space. Tap the left one for Enter or hold it to turn the top row into numbers.',
      'I also used QMK Tap Dance for three shortcuts I use all day. A single tap on X, C or V types the letter. A double tap cuts, copies or pastes on macOS.'
    ],
    links: {
      'Keyboard layout': layout + 'f41a3ca038961ca729d600bb026b0529',
      'Vial matrix layout': layout + 'da68f9a6c8f91fdf01563a396de22065',
      'Early firmware': github + '40_keyboard'
    },
    caption: 'Small 40% with turquoise modifiers and two blank spacebars.',
    wiring: 'The underside of my 40%. Blue wires connect the columns, bare diode legs form the rows.'
  },
  {
    id: 'sixty', name: 'Custom 60%', keys: '68', layout: '60%', controller: 'Pro Micro',
    intro: 'A compact board with a full number row, dedicated arrows and a column of media keys down the right.',
    repo: 'mvaneijgen_60_layout',
    caption: 'The legends on my 60% face me. From above, the keys look blank.',
    story: [
      'I kept the number row on this one. The four keys at the far right mute, play or pause, and change the volume. The arrow keys fit around the bottom corner.',
      'The switches occupy 68 positions in a 5 × 15 matrix. I use five layers for typing, symbols, controls, gaming and reset. The gaming layer lets me hold letter keys without triggering home row modifiers.',
      'I also made a separate numpad to go with this build. Its second set of legends shows how the same keys double as a small gaming pad.'
    ],
    links: {
      'Companion numpad layout': layout + '402be2e06a8f2562e017f718c4017672',
      'Numpad Split repository': github + 'mvaneijgen_numpad_split'
    }
  },
  {
    id: 'mini', name: 'Mini Numpad', keys: '9 + dial', layout: '3 × 3', controller: 'Pro Micro',
    intro: 'Nine number keys and a rotary encoder. A press on the dial changes what happens when I turn it.',
    caption: 'The turquoise Return cap sits on the 9 switch. This photo shows the bare encoder shaft. The illustration adds a walnut knob.',
    repo: 'mvaneijgen_mini_numpad_rotary_encoder', branch: 'main',
    story: [
      'I put 7, 8 and 9 at the top and 1, 2 and 3 at the bottom. Where a zero might normally sit, I fitted a rotary encoder with a push switch.',
      'The switch takes one more position in the 4 × 3 matrix. Turning the dial uses two separate pins. Pressing it cycles through four layers. The first pair controls volume and the second pair scrolls.',
      'I included a Vial keymap alongside the default QMK one so I can change assignments without rebuilding the firmware every time.'
    ],
    links: {
      'Keyboard layout': layout + 'c6bb388fac1aabdb0979386ac0f6c825',
      'Vial keymap': github + 'mvaneijgen_mini_numpad_rotary_encoder/tree/main/keymaps/vial'
    }
  },
  {
    id: 'cosmos', name: 'Cosmos 36', keys: '36', layout: 'Sculpted split', controller: 'RP2040',
    intro: 'My next split keyboard has curved key wells and three keys under each thumb. Here’s a first look at the two cases.',
    caption: 'The right case from the side. The three thumb keys follow an arc around the opening for a 40 mm trackpad.',
    design: 'https://ryanis.cool/cosmos/beta#cm:CnUKDxIFEJBBIBMSAiAAEgA4MQoPEgUQkE0gExICIAASADgdChcSBRCQWSATEgIgABIDELAvOAlAgPC8AgoSEgUQkGUgExICIAASAxCwOzgKChUSBRCQcSATEgIgABIAOB5AgIaKgAUYAEDohaCu8FVI3PCioAEKggEKFxITEMCAAkCAgJgCSMKZoJWQvAFQQzgICh0SFwiAgAQQQECb2obYGEjCmaCVkLwBUIYBMBdQOgoVEhAQQECAgCBI0JWA3ZD1A1ALUJ4CChQSEBBAQICA+AFI5pn8p5ALUFdQfxgCIgoIyAEQyAEYACAAQMuL/J/QMUitkdyNwZMGCmQKFxITEMCAAkCAgJgCSMKZnJWgvAFQQzgHChUSEBBAQICAIEjQlfzcoPUDUAtQnQIKFRIQEEBAgID4AUjmmYCsoAtQV1CAARgDIgoIyAEQyAEYACAAQMyL/J/QMUitkeCNsZMGEAIiBgjDARDDATgCaACCAQIEAg==',
    story: [
      'On the Split Flat I staggered the columns to follow the length of my fingers. For Cosmos I’m changing the height and angle of each row too. The switches sit in a shallow bowl, with the outer rows tilted toward my fingertips.',
      'Each half has five columns of three keys and a separate arc of three thumb keys. The round opening on the right is for a Cirque trackpad, so I can move the pointer without reaching for a mouse.',
      'These previews come from the case models. I haven’t built the board yet. I plan to handwire both halves to a single RP2040 on the right, with a 12-wire cable between them.'
    ],
    links: {
      'Early layout on GitHub': 'https://gist.github.com/mvaneijgen/e997847d594bb0e99f8a4f6d51d23349',
      'Open the layout in KLE': layout + 'e997847d594bb0e99f8a4f6d51d23349',
      'Cosmos designer': 'https://ryanis.cool/cosmos/'
    }
  }
]

const $ = selector => document.querySelector(selector)
const number = n => String(n).padStart(2, '0')
const theme = $('#theme')
const root = document.documentElement
function updateTheme() {
  const light = root.dataset.theme === 'light'
  theme.title = light ? 'Switch to dark mode' : 'Switch to light mode'
  theme.setAttribute('aria-label', theme.title)
  $('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim()
}
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
  updateTheme()
  try { localStorage.setItem('keyboard.theme', root.dataset.theme) } catch {}
}
updateTheme()

const choices = $('#choices')
const dialog = $('dialog')
let current = 0
let overhead = false

function showView() {
  const project = projects[current]
  $('#render').src = 'assets/' + project.id + (overhead ? '-top' : '') + '.webp'
  const subject = project.design ? 'Cosmos 36 sculpted case halves with exposed switch openings' : project.name
  $('#render').alt = subject + (overhead ? ' from above' : ' in perspective') + (project.id === 'mini' ? ' with a walnut knob' : '') + ', 3D illustration'
  $('#angle span').textContent = overhead ? 'Angled view' : 'Top view'
}

function showPhoto(wiring = false) {
  const project = projects[current]
  const suffix = project.design ? 'side' : wiring ? 'wiring' : 'photo'
  const caption = wiring ? project.wiring : project.caption
  $('#photo').src = `assets/${project.id}-${suffix}.webp`
  $('#photo').alt = caption
  $('#caption').textContent = caption
  $('#photo-choices').hidden = !project.wiring
  $('#finished').setAttribute('aria-pressed', !wiring)
  $('#wiring').setAttribute('aria-pressed', wiring)
}
$('#finished').onclick = () => showPhoto()
$('#wiring').onclick = () => showPhoto(true)

function select(index, fromPicker = false) {
  current = (index + projects.length) % projects.length
  const p = projects[current]
  const repo = github + p.repo
  $('#build-photo').hidden = !!p.design
  const status = p.design ? 'Coming soon' : 'Built'
  $('#counter').textContent = 'Keyboard ' + number(current + 1) + ' / ' + number(projects.length)
  $('#status').textContent = status
  $('#status').classList.toggle('planned', !!p.design)
  $('#name').textContent = p.name
  $('#name').classList.toggle('long', p.id !== 'split' && p.name.length >= 9)
  $('#description').textContent = p.intro
  $('#specs').innerHTML = [['Keys', p.keys], ['Layout', p.layout], ['Controller', p.controller]]
    .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')
  $('#source').href = p.design || repo
  $('#source span').textContent = p.design ? 'Cosmos' : 'GitHub'
  $('#source svg').style.display = p.design ? 'none' : ''
  $('#cta').textContent = p.design ? 'Sneak peek' : 'Build details'
  showView()

  $('#detail-label').textContent = p.design ? 'Sneak peek · Coming soon' : 'Build notes · ' + (p.id === "mini" ? "9 keys + dial" : p.keys + " keys")
  $('#detail-heading').textContent = p.name
  $('#story').innerHTML = p.story.map(text => `<p>${text}</p>`).join('')
  const links = p.design ? { 'Cosmos design revision 5': p.design } :
    { 'QMK keymap': repo + '/blob/' + (p.branch || 'master') + '/keymaps/default/keymap.c' }
  $('#resources').innerHTML = Object.entries({...links, ...p.links})
    .map(([label, url]) => `<a href="${url}">${label}</a>`).join('')
  showPhoto()
  const active = choices.children[current]
  for (const button of choices.children) button.setAttribute('aria-pressed', button === active)
  choices.scrollLeft = active.offsetLeft - (choices.clientWidth - active.offsetWidth) / 2
  if (fromPicker) {
    const url = new URL(location.href)
    url.searchParams.set('board', p.id)
    url.hash = ''
    history.replaceState(null, '', url)
    updateNavigation()
    if ($('.hero').getBoundingClientRect().top < -80) $('.gallery').scrollIntoView()
  }
}

projects.forEach((project, index) => {
  const button = document.createElement('button')
  button.innerHTML = `<img alt="" src="assets/${project.id}-top.webp"><span>${project.name}</span>`
  if (project.design) button.insertAdjacentHTML('beforeend', '<small>Coming soon</small>')
  button.onclick = () => select(index, true)
  choices.append(button)
})
const board = new URLSearchParams(location.search).get('board')
select(Math.max(0, projects.findIndex(p => p.id === board)))
$('#prev').onclick = () => select(current - 1, true)
$('#next').onclick = () => select(current + 1, true)
choices.onkeydown = event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
  event.preventDefault()
  select(current + (event.key === 'ArrowRight' ? 1 : -1), true)
  choices.children[current].focus({preventScroll: true})
}
$('#angle').onclick = () => { overhead = !overhead; showView() }
function enlarge(image, label) {
  const preview = dialog.querySelector('img')
  preview.src = image.src
  preview.alt = image.alt
  preview.classList.toggle('illustration', image.id === 'render')
  dialog.querySelector('p').textContent = label
  dialog.showModal()
}
$('#enlarge').onclick = () => enlarge($('#render'), projects[current].name + ' · 3D illustration')
$('#build-photo').onclick = () => {
  showPhoto()
  enlarge($('#photo'), $('#caption').textContent)
}
$('#detail-photo').onclick = () => enlarge($('#photo'), $('#caption').textContent)
$('#inspect-wiring').onclick = () => enlarge($('#inspect-wiring img'), $('.wiring-example figcaption').textContent)
dialog.onclick = event => { if (event.target === dialog) dialog.close() }
function updateNavigation() {
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === (location.hash || '#collection')) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('hashchange', updateNavigation)
updateNavigation()
