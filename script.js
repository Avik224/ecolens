const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const team = ['Avik Gupta', 'Keshav Osni', 'Vihan Ratogi', 'Shristi Bhagchandani', 'Sifat Kaur', 'Yanshi Sharma'];
const grid = document.querySelector('.team-grid');
team.forEach((name) => {
  const card = document.createElement('article');
  card.className = 'team-card reveal';
  card.innerHTML = `<div class="avatar">${name.split(' ').map((part) => part[0]).join('')}</div><h3>${name}</h3><p>Part of the EcoLens AI student team, contributing curiosity, teamwork, and practical thinking to make energy conservation easier to understand.</p>`;
  grid.appendChild(card);
  revealObserver.observe(card);
});

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting || entry.target.dataset.done) return;
    entry.target.dataset.done = 'true';
    const target = Number(entry.target.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.round(target / 80));
    const tick = () => {
      current = Math.min(target, current + step);
      entry.target.textContent = current.toLocaleString('en-IN');
      if (current < target) requestAnimationFrame(tick);
    };
    tick();
  });
}, { threshold: 0.7 });

document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));

const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

const appliances = [
  { name: 'Ceiling fan', watts: 75, standby: 0, confidence: 92, tip: 'Use natural ventilation when possible and turn the fan off when leaving the room.' },
  { name: 'LED television', watts: 95, standby: 3, confidence: 89, tip: 'Enable eco mode and unplug the TV overnight to reduce standby draw.' },
  { name: 'Refrigerator', watts: 180, standby: 0, confidence: 86, tip: 'Keep the door seal clean and leave airflow around the back for efficient cooling.' },
  { name: 'Washing machine', watts: 500, standby: 2, confidence: 84, tip: 'Wash full loads with cold water whenever practical.' },
  { name: 'Laptop', watts: 60, standby: 4, confidence: 91, tip: 'Use battery saver mode and unplug the charger after the device is full.' },
  { name: 'Air conditioner', watts: 1500, standby: 6, confidence: 88, tip: 'Set the temperature near 24°C and clean filters regularly.' }
];

const select = document.querySelector('#applianceSelect');
appliances.forEach((appliance, index) => {
  const option = document.createElement('option');
  option.value = String(index);
  option.textContent = appliance.name;
  select.appendChild(option);
});

const elements = {
  photoInput: document.querySelector('#photoInput'),
  photoPreview: document.querySelector('#photoPreview'),
  hours: document.querySelector('#hoursInput'),
  rate: document.querySelector('#rateInput'),
  standby: document.querySelector('#standbyInput'),
  bill: document.querySelector('#billInput'),
  roof: document.querySelector('#roofInput'),
  title: document.querySelector('#resultTitle'),
  confidence: document.querySelector('#confidenceBadge'),
  watts: document.querySelector('#wattsOut'),
  cost: document.querySelector('#costOut'),
  standbyOut: document.querySelector('#standbyOut'),
  carbon: document.querySelector('#carbonOut'),
  recommendation: document.querySelector('#recommendationOut'),
  solar: document.querySelector('#solarOut'),
  usageChart: document.querySelector('#usageChart'),
  shareChart: document.querySelector('#shareChart'),
  save: document.querySelector('#saveScenario'),
  clear: document.querySelector('#clearHistory'),
  history: document.querySelector('#historyList')
};

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
let history = JSON.parse(localStorage.getItem('ecolens-history') || '[]');

function calculate() {
  const appliance = appliances[Number(select.value)];
  const hours = Number(elements.hours.value) || 0;
  const rate = Number(elements.rate.value) || 0;
  const standbyWatts = Number(elements.standby.value || appliance.standby) || 0;
  const roof = Number(elements.roof.value) || 0;
  const monthlyKwh = appliance.watts * hours * 30 / 1000;
  const standbyKwh = standbyWatts * Math.max(0, 24 - hours) * 30 / 1000;
  const monthlyCost = monthlyKwh * rate;
  const standbyCost = standbyKwh * rate;
  const carbon = (monthlyKwh + standbyKwh) * 0.82;
  const systemSize = Math.min(10, Math.max(1, roof / 120)).toFixed(1);
  const yearlyGeneration = Math.round(Number(systemSize) * 1500);
  const bill = Number(elements.bill.value) || 0;
  const yearlySavings = Math.min(yearlyGeneration * rate, bill * 12);
  const payback = yearlySavings ? (Number(systemSize) * 65000 / yearlySavings).toFixed(1) : '—';
  return { appliance, hours, rate, standbyWatts, monthlyKwh, standbyKwh, monthlyCost, standbyCost, carbon, systemSize, yearlyGeneration, yearlySavings, payback };
}

function drawUsageChart(ctx, values) {
  ctx.clearRect(0, 0, 520, 180);
  ctx.strokeStyle = 'rgba(255,255,255,.12)';
  for (let y = 30; y < 170; y += 35) { ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(500, y); ctx.stroke(); }
  ctx.beginPath();
  values.forEach((value, index) => {
    const x = 30 + index * 88;
    const y = 160 - value;
    if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#8ee8b1'; ctx.lineWidth = 4; ctx.stroke();
  ctx.lineTo(470, 160); ctx.lineTo(30, 160); ctx.fillStyle = 'rgba(142,232,177,.12)'; ctx.fill();
}

function drawShareChart(ctx, selectedWatts) {
  ctx.clearRect(0, 0, 240, 180);
  const values = [75, 95, 180, 500, 1500, selectedWatts];
  values.forEach((value, index) => {
    const height = Math.max(16, value / 10);
    ctx.fillStyle = index === 5 ? '#8ee8b1' : 'rgba(143,199,255,.45)';
    ctx.fillRect(20 + index * 36, 160 - height, 22, height);
  });
}

function renderHistory() {
  elements.history.innerHTML = history.length ? '' : '<p class="history-item">No saved scenarios yet.</p>';
  history.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'history-item';
    row.innerHTML = `<span><strong>${item.name}</strong><br>${item.kwh.toFixed(1)} kWh / month</span><span>${rupees.format(item.cost)}</span>`;
    elements.history.appendChild(row);
  });
}

function render() {
  const data = calculate();
  elements.title.textContent = data.appliance.name;
  elements.confidence.textContent = `${data.appliance.confidence}% match`;
  elements.watts.textContent = `${data.appliance.watts} W`;
  elements.cost.textContent = rupees.format(data.monthlyCost);
  elements.standbyOut.textContent = rupees.format(data.standbyCost);
  elements.carbon.textContent = `${data.carbon.toFixed(1)} kg`;
  elements.recommendation.textContent = data.appliance.tip;
  elements.solar.textContent = `Recommended ${data.systemSize} kW rooftop system, estimated yearly generation of ${data.yearlyGeneration.toLocaleString('en-IN')} kWh, yearly savings up to ${rupees.format(data.yearlySavings)}, and approximate payback in ${data.payback} years.`;
  drawUsageChart(elements.usageChart.getContext('2d'), [52, 72, 62, 96, 78, Math.min(145, data.monthlyKwh + data.standbyKwh + 24)]);
  drawShareChart(elements.shareChart.getContext('2d'), data.appliance.watts);
}

select.addEventListener('change', () => { elements.standby.value = appliances[Number(select.value)].standby; render(); });
['input', 'change'].forEach((eventName) => {
  [elements.hours, elements.rate, elements.standby, elements.bill, elements.roof].forEach((field) => field.addEventListener(eventName, render));
});
elements.photoInput.addEventListener('change', () => {
  const file = elements.photoInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => { elements.photoPreview.innerHTML = `<img src="${reader.result}" alt="Uploaded appliance preview">`; };
  reader.readAsDataURL(file);
});
elements.save.addEventListener('click', () => {
  const data = calculate();
  history = [{ name: data.appliance.name, kwh: data.monthlyKwh + data.standbyKwh, cost: data.monthlyCost + data.standbyCost }, ...history].slice(0, 6);
  localStorage.setItem('ecolens-history', JSON.stringify(history));
  renderHistory();
});
elements.clear.addEventListener('click', () => { history = []; localStorage.removeItem('ecolens-history'); renderHistory(); });

render();
renderHistory();
