const OWNER_API_KEYS = [
  "sk_maestro_7Xp#9qR$vN2mLwE4fY6hJcUoB1iS5aG0dX3tHnVqCjZeFyAuO8kP!rT",
  "sk_maestro_K8m@2zQwE5rT9yU3iO7pA4sD6fG1hJ0kL3xC9vB7nM5qW2eR8tY!uI",
  "sk_maestro_P3n$6bVcX9mZ1qW4eR7tY2uI5oA8sD0fG3hJ6kL9xC2vB5nM8qW!eR"
];
let isOwner = false;

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.dataset.tab === 'maestro') {
      document.getElementById('ownerLogin').style.display = 'block';
      return;
    }
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

function verifyOwner() {
  const inputKey = document.getElementById('apiKey').value;
  if (OWNER_API_KEYS.includes(inputKey)) {
    isOwner = true;
    document.getElementById('ownerLogin').style.display = 'none';
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelector('[data-tab="maestro"]').classList.add('active');
    document.getElementById('maestro').classList.add('active');
  } else {
    alert('? —„“ API €Ì— ’ÕÌÕ!');
  }
}

function startTrading() { alert('?  „ › Õ „Õ«ﬂÌ «· œ«Ê·!'); }
function createStore() { alert('?  „ ≈‰‘«¡ „ Ã—ﬂ «·≈·ﬂ —Ê‰Ì!'); }
function startCoding() { alert('?  „ › Õ „Õ—— «·ﬂÊœ!'); }
function enterLab() { alert('?  „ «·œŒÊ· ≈·Ï „Œ »— «·√„‰ «·”Ì»—«‰Ì!'); }
function createGame() { alert('? »œ√ „‘—Ê⁄ «··⁄»…!'); }
function createAnime() { alert('? »œ√ ≈‰ «Ã «·√‰„Ì!'); }

function askAI() {
  const input = document.getElementById('aiInput').value;
  if (!input.trim()) return;
  const responses = [
    "√‰« √⁄„· ⁄·Ï  Õ”Ì‰ «·‰Ÿ«„ »«” „—«—.",
    " „ Õ›Ÿ ÿ·»ﬂ Ê”Ì „  ‰›Ì–Â ﬁ—Ì»«.",
    "Â–« «ﬁ —«Õ „„ «“! ”√ﬁÊ„ » Õ·Ì·Â.",
    "«·‰Ÿ«„ ›Ì Õ«·…  √Â» ﬁ’ÊÏ.",
    "«·√—»«Õ   —«ﬂ„ »”—⁄…!"
  ];
  document.getElementById('aiResponse').textContent =
    responses[Math.floor(Math.random() * responses.length)];
}

function withdrawEarnings() {
  if (!isOwner) {
    alert('? «·Ê’Ê· „„‰Ê⁄!');
    return;
  }
  alert('??  „ »œ¡ ”Õ» $1,000,000,000,000,000,000 ≈·Ï „Õ›Ÿ ﬂ!');
}