const examples = {
  pwd: { title: 'Where am I, exactly?', description: 'Print your working directory. It’s the terminal’s way of putting a little “you are here” dot on the map.', command: 'pwd', output: '/home/explorer', tip: 'pwd stands for “print working directory”.' },
  ls: { title: 'What’s around here?', description: 'List the files and folders in your current directory. A quick look around before your next step.', command: 'ls', output: 'projects/   notes/   README.md', tip: 'A trailing slash is how the playground marks a folder.' },
  cd: { title: 'A change of scenery.', description: 'Change directory to step into a folder. The prompt updates to show your new location.', command: 'cd projects', output: '~/projects $', tip: 'Use cd .. to go up a level, or cd ~ to return home.' },
  mkdir: { title: 'A space for something new.', description: 'Make a new directory. Today it’s an empty folder; tomorrow it might be the start of your next project.', command: 'mkdir my-first-site', output: 'Created my-first-site/', tip: 'The playground prints a confirmation. A real mkdir is usually silent on success.' },
  echo: { title: 'A little hello goes a long way.', description: 'Print a message to the terminal. Quotes keep the words together as one piece of text.', command: 'echo "Hello, world!"', output: 'Hello, world!', tip: 'Try changing the message when you visit the playground.' },
  cat: { title: 'Every file has a story.', description: 'Read the text inside a file. Start with the welcome note waiting in your home folder.', command: 'cat ~/README.md', output: 'Welcome, explorer.\nYou can find your way, make something new, and keep going.\nEvery developer started with a first command. This is yours.', tip: 'The ~ shortcut means your home directory.' }
};
const tabs = [...document.querySelectorAll('[role="tab"][data-command]')];
let activeCommand = 'pwd';
let copyTimer;
function selectCommand(tab, moveFocus = false) {
  activeCommand = tab.dataset.command;
  const example = examples[activeCommand];
  tabs.forEach(item => { const selected = item === tab; item.setAttribute('aria-selected', String(selected)); item.tabIndex = selected ? 0 : -1; });
  document.getElementById('demo-panel').setAttribute('aria-labelledby', tab.id);
  document.getElementById('demo-count').textContent = String(tabs.indexOf(tab) + 1).padStart(2, '0') + ' / 06';
  document.getElementById('demo-title').textContent = example.title;
  document.getElementById('demo-description').textContent = example.description;
  document.getElementById('demo-command').textContent = example.command;
  document.getElementById('demo-output').textContent = example.output;
  document.getElementById('demo-tip').textContent = 'FIELD TIP: ' + example.tip;
  document.getElementById('copy-status').textContent = '';
  document.getElementById('copy-command').innerHTML = 'Copy command <span>⧉</span>';
  clearTimeout(copyTimer);
  if (moveFocus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectCommand(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); selectCommand(tabs[next], true); }
  });
});
document.getElementById('copy-command').addEventListener('click', async () => {
  const command = examples[activeCommand].command;
  const button = document.getElementById('copy-command');
  try {
    await navigator.clipboard.writeText(command);
    button.textContent = 'Copied ✓';
    document.getElementById('copy-status').textContent = 'Copied: ' + command;
    copyTimer = setTimeout(() => { button.innerHTML = 'Copy command <span>⧉</span>'; }, 2000);
  } catch {
    document.getElementById('copy-status').textContent = 'Copy unavailable. Select the command text to copy it manually.';
    button.textContent = 'Select text to copy';
  }
});
const menuButton = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
function closeMenu() { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); }
menuButton.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menuButton.focus(); } });
