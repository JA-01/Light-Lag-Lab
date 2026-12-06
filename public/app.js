const form = document.querySelector('#experiment');
const messageInput = document.querySelector('#message');
const messageHelp = document.querySelector('#message-help');
const run = document.querySelector('#run');
const presets = Array.from(form.querySelectorAll('.preset'));
const testedMessage = document.querySelector('#tested-message');
const status = document.querySelector('#run-status');
const errorBox = document.querySelector('#run-error');
const revisionProgress = document.querySelector('#revision-progress');
const revisionBar = document.querySelector('#revision-bar');
const revisionCount = document.querySelector('#revision-count');
const revisionHistory = document.querySelector('#revision-history');
const earlierDrafts = document.querySelector('#earlier-drafts');
const immediate = replyView('immediate');
const deliberate = replyView('deliberate');
let resultMessage = '';

function replyView(id) {
  return {
    text: document.querySelector(`#${id}-text`),
    time: document.querySelector(`#${id}-time`),
  };
}

function showReply(view, text = '', state = 'empty', elapsedMs) {
  view.text.textContent = text;
  view.text.dataset.state = state;
  view.time.textContent = elapsedMs === undefined ? ''
    : elapsedMs < 1000 ? `${elapsedMs} ms` : `${(elapsedMs / 1000).toFixed(1)} s`;
}

function selectPreset() {
  for (const preset of presets) {
    preset.setAttribute('aria-pressed', String(preset.dataset.message === messageInput.value));
  }
}

function showResultMessage() {
  const changed = resultMessage && messageInput.value.trim() !== resultMessage;
  testedMessage.hidden = !changed;
  if (changed) testedMessage.textContent = `Replies to: ${resultMessage}`;
}

function setMessageError(error = '') {
  messageHelp.textContent = error;
  messageHelp.hidden = !error;
  if (error) messageInput.setAttribute('aria-invalid', 'true');
  else messageInput.removeAttribute('aria-invalid');
}

function setRunning(running) {
  run.disabled = running;
  messageInput.readOnly = running;
  for (const preset of presets) preset.disabled = running;
}

function setRevisionProgress(round) {
  revisionBar.value = round;
  revisionCount.textContent = `${round} / ${revisionBar.max}`;
}

function showRevision({ text, round, elapsedMs }) {
  if (revisionBar.value > 0) {
    const earlier = document.createElement('li');
    earlier.textContent = deliberate.text.textContent;
    earlierDrafts.append(earlier);
    revisionHistory.hidden = false;
  }
  setRevisionProgress(round);
  showReply(deliberate, text, 'ready', elapsedMs);
}

for (const preset of presets) {
  preset.addEventListener('click', () => {
    messageInput.value = preset.dataset.message;
    selectPreset();
    showResultMessage();
    setMessageError();
  });
}
messageInput.addEventListener('input', () => {
  selectPreset();
  showResultMessage();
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
  resultMessage = '';
  showResultMessage();
  errorBox.hidden = true;
  revisionProgress.hidden = true;
  revisionBar.value = 0;
  revisionHistory.hidden = true;
  revisionHistory.open = false;
  earlierDrafts.replaceChildren();
  status.textContent = 'Getting first reply';
  showReply(immediate, 'Waiting…', 'pending');
  showReply(deliberate);
  let finalReady = false;

  try {
    const response = await fetch('/api/compare', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (!response.ok) throw new Error((await response.json()).error);

    for await (const update of events(response.body)) {
      status.classList.toggle('visually-hidden', update.type !== 'retry');
      switch (update.type) {
        case 'retry':
          status.textContent = update.message;
          break;
        case 'immediate':
          showReply(immediate, update.text, 'ready', update.elapsedMs);
          revisionBar.max = update.totalRounds;
          setRevisionProgress(0);
          revisionProgress.hidden = false;
          showReply(deliberate, 'Revising…', 'pending');
          status.textContent = 'First reply ready. Revising.';
          resultMessage = message;
          break;
        case 'revision':
          showRevision(update);
          status.textContent = `Revision ${update.round} of ${revisionBar.max} ready.`;
          break;
        case 'deliberate':
          showRevision(update);
          status.textContent = 'Complete';
          finalReady = true;
          break;
        case 'error':
          throw new Error(update.message);
      }
    }
    if (!finalReady) throw new Error('The run ended early. Try again.');
  } catch (error) {
    if (!resultMessage) showReply(immediate);
    if (revisionBar.value === 0) showReply(deliberate);
    status.textContent = '';
    errorBox.textContent = error instanceof TypeError ? 'Connection lost. Check the server and try again.' : error.message;
    errorBox.hidden = false;
  } finally {
    status.classList.add('visually-hidden');
    setRunning(false);
  }
});

setRunning(false);
