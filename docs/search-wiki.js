const version = new URL(document.currentScript.src).search;
const root = new URL('.', document.currentScript.src);
const dialog = document.querySelector('dialog');
const field = dialog.querySelector('input');
const matches = document.getElementById('matches');
const trigger = document.getElementById('find');
let entries;
trigger.hidden = false;
trigger.onclick = async () => {
  dialog.showModal();
  field.focus();
  if (entries) return;
  try {
    const response = await fetch(new URL('search/search_index.json' + version, root));
    entries = (await response.json()).docs;
    render();
  } catch {
    matches.textContent = 'Search is unavailable. Use the page links above.';
  }
};
function render() {
  if (!entries) return;
  matches.replaceChildren();
  const terms = field.value.toLowerCase().trim().split(/\s+/);
  for (const entry of entries) {
    if (!entry.location.includes("#")) continue;
    const text = (entry.title + ' ' + entry.text).toLowerCase();
    if (!terms.every(term => text.includes(term))) continue;
    const link = document.createElement('a');
    const target = new URL(entry.location, root);
    target.search = version;
    link.href = target.href;
    link.textContent = entry.title;
    link.onclick = () => dialog.close();
    matches.append(link);
  }
  if (!matches.children.length) matches.textContent = 'No matching sections.';
}
field.oninput = render;
