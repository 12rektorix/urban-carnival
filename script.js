
const $ = (id) => document.getElementById(id);

const feed = $('feed');
let incidents = 42;
let feedNumber = 1;
let toastTimer;

function toast(message) {
  const el = $('toast');
  if (!el) return;

  el.textContent = message;
  el.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('show');
  }, 2600);
}

function addAlert(message, tag = 'DRAMATIC', color = 'red') {
  if (!feed) return;

  feedNumber++;
  incidents++;

  $('incidentCount').textContent =
    String(incidents).padStart(3, '0');

  $('feedNumber').textContent = feedNumber;

  const now = new Date().toLocaleTimeString('en-US', {
    hour12: false
  });

  const row = document.createElement('div');
  row.className = 'feed-row';

  const time = document.createElement('span');
  time.className = 'feed-time';
  time.textContent = now;

  const badge = document.createElement('span');
  badge.className = `feed-tag ${color}`;
  badge.textContent = tag;

  const msg = document.createElement('span');
  msg.textContent = message;

  const state = document.createElement('span');
  state.className = 'feed-state';
  state.textContent = 'SIMULATED';

  row.append(time, badge, msg, state);
  feed.prepend(row);

  while (feed.children.length > 7) {
    feed.lastElementChild.remove();
  }
}

const alerts = [
  ['Unauthorized kazoo solo detected near the main stage.', 'NOTICE', 'yellow'],
  ['Confetti levels have exceeded reasonable expectations.', 'DRAMATIC', 'red'],
  ['A suspicious number of rubber ducks entered the lobby.', 'GLITCH', 'purple'],
  ['The virtual popcorn machine is feeling ambitious.', 'NOTICE', 'yellow'],
  ['Reality briefly buffered. Please remain whimsical.', 'GLITCH', 'purple'],
  ['A clown has requested manager-level balloon access.', 'DRAMATIC', 'red']
];

// Generate fake moderation alerts
$('addIncident')?.addEventListener('click', () => {
  const item = alerts[Math.floor(Math.random() * alerts.length)];

  addAlert(...item);

  toast('FAKE ALERT GENERATED. THE CARNIVAL REMAINS UNBOTHERED.');
});

// Enter the carnival
$('enterBtn')?.addEventListener('click', () => {
  $('attractions')?.scrollIntoView({
    behavior: 'smooth'
  });

  toast('WELCOME IN. PLEASE KEEP YOUR EXPECTATIONS FLEXIBLE.');
});

// Attraction buttons
document.querySelectorAll('[data-action]').forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;

    if (action === 'glitch') {
      document.body.classList.remove('glitching');

      void document.body.offsetWidth;

      document.body.classList.add('glitching');

      toast('GLITCH EFFECT ACTIVATED. ALL SYSTEMS ARE STILL FINE.');

    } else if (action === 'flag') {
      addAlert(
        'A completely fictional report has entered the drama queue.',
        'FLAGGED',
        'red'
      );

      toast('ONE IMAGINARY FLAG ADDED. NO REAL REPORT WAS SENT.');

    } else if (action === 'terminal') {
      $('terminalDialog')?.showModal();
      $('terminalInput')?.focus();
    }
  });
});

// Close terminal
document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => {
    $('terminalDialog')?.close();
  });
});

// Close terminal by clicking outside
$('terminalDialog')?.addEventListener('click', event => {
  if (event.target === $('terminalDialog')) {
    $('terminalDialog').close();
  }
});

// Terminal commands
$('terminalForm')?.addEventListener('submit', event => {
  event.preventDefault();

  const input = $('terminalInput');
  const command = input.value.trim().toLowerCase();
  const output = $('terminalOutput');

  const responses = {
    help: 'COMMANDS: help, status, joke, clear, exit',

    status: 'STATUS: CHAOTIC. NETWORK: NONE. REAL FLAGS SENT: ZERO.',

    joke: 'WHY DID THE CLOWN GET PROMOTED? EXCELLENT CIRCUS-MANAGEMENT SKILLS.'
  };

  const line = document.createElement('p');
  line.textContent = `> ${command}`;

  output.appendChild(line);

  if (command === 'clear') {
    output.replaceChildren();

  } else if (command === 'exit') {
    $('terminalDialog').close();

  } else {
    const response = document.createElement('p');

    response.textContent =
      responses[command] || 'UNKNOWN COMMAND. TYPE help.';

    output.appendChild(response);
  }

  input.value = '';
});

// Sound toggle
$('soundToggle')?.addEventListener('click', () => {
  const button = $('soundToggle');

  const enabled =
    button.getAttribute('aria-pressed') !== 'true';

  button.setAttribute('aria-pressed', String(enabled));

  button.textContent = `SOUND: ${enabled ? 'ON' : 'OFF'}`;

  toast(
    enabled
      ? 'SOUND SETTING ENABLED — THIS DEMO HAS NO AUDIO TRACK.'
      : 'SOUND OFF.'
  );
});
