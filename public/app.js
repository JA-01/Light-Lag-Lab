const form = document.querySelector('#experiment');
const messageInput = document.querySelector('#message');
const messageHelp = document.querySelector('#message-help');
const run = document.querySelector('#run');
const presets = Array.from(form.querySelectorAll('.preset'));
const testedMessage = document.querySelector('#tested-message');
const status = document.querySelector('#run-status');
const errorBox = document.querySelector('#run-error');
const progressRow = document.querySelector('#progress-row');
const progress = document.querySelector('#rounds');
const roundLabel = document.querySelector('#round-label');
const immediate = replyView('immediate');
const deliberate = replyView('deliberate');

function replyView(id) {
  return {
    text: document.querySelector(`#${id}-text`),
    time: document.querySelector(`#${id}-time`),
  };
}

function showReply(view, text, state, elapsedMs) {
  view.text.textContent = text;
  view.text.dataset.state = state;
  view.time.textContent = elapsedMs === undefined ? 'Not measured'
    : elapsedMs < 1000 ? `${elapsedMs} ms` : `${(elapsedMs / 1000).toFixed(1)} s`;
}

function selectPreset() {
  for (const preset of presets) {
    preset.setAttribute('aria-pressed', String(preset.dataset.message === messageInput.value));
  }
}

function setMessageError(error = '') {
  messageHelp.textContent = error || 'Pick an example or write your own.';
  if (error) messageInput.setAttribute('aria-invalid', 'true');
  else messageInput.removeAttribute('aria-invalid');
}

function setRunning(running) {
  run.disabled = running;
  messageInput.readOnly = running;
  for (const preset of presets) preset.disabled = running;
}

function setProgress(round) {
  progress.value = round;
  roundLabel.textContent = `${round} / ${progress.max} rounds`;
}

for (const preset of presets) {
  preset.addEventListener('click', () => {
    messageInput.value = preset.dataset.message;
    selectPreset();
    setMessageError();
  });
}
messageInput.addEventListener('input', () => {
  selectPreset();
  if (messageInput.hasAttribute('aria-invalid') && messageInput.value.trim()) setMessageError();
});

async function* events(body) {
  let buffer = '';
  for await (const chunk of body.pipeThrough(new TextDecoderStream())) {
    buffer += chunk;
    let start = 0;
    for (let end = buffer.indexOf('\n'); end !== -1; end = buffer.indexOf('\n', start)) {
      yield JSON.parse(buffer.slice(start, end));
      start = end + 1;
    }
    buffer = buffer.slice(start);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (run.disabled) return;
  const message = messageInput.value.trim();
  if (!message || messageInput.value.length > messageInput.maxLength) {
    setMessageError('Enter a message of 1 to 600 characters.');
    messageInput.focus();
    return;
  }

  setRunning(true);
  setProgress(0);
  progressRow.hidden = true;
  errorBox.hidden = true;
  testedMessage.textContent = `Tested message: ${message}`;
  testedMessage.hidden = false;
  status.textContent = 'Getting first reply';
  showReply(immediate, 'Waiting for the first reply…', 'pending');
  showReply(deliberate, 'Revisions start after the first reply.', 'pending');
  let firstReady = false;
  let finalReady = false;

  try {
    const response = await fetch('/api/compare', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (!response.ok) throw new Error((await response.json()).error);

    for await (const update of events(response.body)) {
      switch (update.type) {
        case 'immediate':
          showReply(immediate, update.text, 'ready', update.elapsedMs);
          showReply(deliberate, 'Revising the first reply…', 'pending');
          progressRow.hidden = false;
          status.textContent = 'Revising';
          firstReady = true;
          break;
        case 'revision':
          setProgress(update.round);
          break;
        case 'deliberate':
          showReply(deliberate, update.text, 'ready', update.elapsedMs);
          setProgress(update.round);
          status.textContent = 'Complete';
          finalReady = true;
          break;
        case 'error':
          throw new Error(update.message);
      }
    }
    if (!finalReady) throw new Error('The run ended early. Try again.');
  } catch (error) {
    if (!firstReady) showReply(immediate, 'No reply generated.', 'empty');
    showReply(deliberate, firstReady ? 'Revision stopped.' : 'No revisions started.', 'empty');
    status.textContent = firstReady ? 'Incomplete run' : 'Run failed';
    errorBox.textContent = error instanceof TypeError ? 'Connection lost. Check the server and try again.' : error.message;
    errorBox.hidden = false;
  } finally {
    setRunning(false);
  }
});

setRunning(false);
