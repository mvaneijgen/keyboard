const keycodes = new Map()
for (const line of keycodeGroups.trim().split('\n')) {
  const aliases = line.split(' ')
  for (const alias of aliases) keycodes.set(alias, aliases[0])
}

function generateCombos(entries) {
  const seen = new Set()
  const definitions = []
  const combos = []
  let long = false
  for (const [index, [input, output]] of entries.entries()) {
    const keys = input.toUpperCase().split(/[\s,]+/).filter(Boolean)
    const result = output.trim().toUpperCase()
    const canonical = keys.map(key => keycodes.get(key))
    const invalid = [...keys, result].find(key => !keycodes.has(key))
    const signature = canonical.slice().sort().join(',')
    const error = reason => ({error: 'Combo ' + (index + 1) + ' — ' + reason})
    if (keys.length < 2 || keys.length > 9) return error('Enter 2–9 trigger keys.')
    if (!result) return error('Enter an output key.')
    if (invalid) return error('Unknown keycode “' + invalid + '”. Check the basic keycodes list.')
    if (new Set(canonical).size !== keys.length) return error('Use each trigger key once.')
    if (seen.has(signature)) return error('These keys already trigger another combo.')
    seen.add(signature)
    if (keys.length === 9) long = true
    const name = 'combo_keys_' + (index + 1)
    definitions.push(`const uint16_t PROGMEM ${name}[] = { ${keys.join(', ')}, COMBO_END };`)
    combos.push(`    COMBO(${name}, ${result}),`)
  }
  const header = long ? '// Add #define EXTRA_LONG_COMBOS to config.h\n\n' : ''
  return {long, code: header + definitions.join('\n') + '\n\ncombo_t key_combos[] = {\n' + combos.join('\n') + '\n};'}
}

const storage = 'keyboard.qmk.combos.v1'
const rows = $('#rows')
const copy = $('#copy')
const result = $('#result')
let feedback
function update() {
  clearTimeout(feedback)
  copy.textContent = 'Copy code'
  const entries = Array.from(rows.children, row => Array.from(row.querySelectorAll('input'), field => field.value))
  const generated = generateCombos(entries)
  result.textContent = generated.code || ''
  copy.disabled = !!generated.error
  $('#message').textContent = generated.error || (generated.long ? 'Nine keys need #define EXTRA_LONG_COMBOS in config.h.' : '')
  try {
    localStorage.setItem(storage, JSON.stringify(entries))
  } catch {
    $('#message').textContent += ' Local storage unavailable. Changes won’t persist.'
  }
}

function addRow(keys = '', output = '') {
  const row = document.createElement('div')
  row.className = 'combo'
  row.innerHTML = `<label>Press together<input placeholder="KC_J, KC_K" autocapitalize="characters" spellcheck="false"></label>
    <label>Send<input placeholder="KC_ESC" autocapitalize="characters" spellcheck="false"></label>
    <button aria-label="Remove combo" class="circle"><svg><use href="#close"/></svg></button>`
  const [input, target] = row.querySelectorAll('input')
  input.value = keys
  target.value = output
  row.querySelector('button').onclick = () => {
    row.remove()
    update()
    $('#add').focus()
  }
  rows.append(row)
  return input
}

let entries
try { entries = JSON.parse(localStorage.getItem(storage)) } catch {}
if (!Array.isArray(entries) || !entries.length || !entries.every(row =>
  Array.isArray(row) && row.length === 2 && row.every(value => typeof value === 'string'))) {
  entries = [['KC_J, KC_K', 'KC_ESC']]
}
entries.forEach(row => addRow(...row))
rows.oninput = update
$('#add').onclick = () => { addRow().focus(); update() }
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(result.textContent)
    copy.textContent = 'Copied'
    feedback = setTimeout(() => { copy.textContent = 'Copy code' }, 2000)
  } catch {
    const range = document.createRange()
    range.selectNodeContents(result)
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
    $('#message').textContent = 'Code selected. Press Ctrl+C or ⌘C to copy.'
  }
}
update()
