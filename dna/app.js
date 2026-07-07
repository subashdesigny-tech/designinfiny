/**
 * Design Infiny DNA™ - Brand Strategy Lead Magnet Engine
 */

// Global State
const state = {
  currentView: 'setup', // 'setup', 'scanning', 'dashboard'
  selectedBrandData: null,
  booking: {
    selectedDate: null,
    selectedTime: null,
    currentMonth: 6, // July (0-indexed: 6 = July)
    currentYear: 2026
  }
};

// Dynamic Brand Diagnosis Generator (Founder-Focused, Junior Brand Strategist behavior)
function generateBrandDiagnosis(name, type, goal, stage, website, social) {
  // Compute Overall Score based on business stage & inputs
  let baseScore = 5.8;
  if (stage === 'Startup') baseScore += 0.8;
  if (stage === 'Growing Business') baseScore += 1.5;
  if (stage === 'Established Business') baseScore += 2.2;
  
  // Custom variance
  const overall = Math.round((baseScore + Math.random() * 0.8) * 10) / 10;
  const overallScore = Math.min(overall, 9.2);
  
  // Score Label
  let scoreLabel = 'Promising Brand';
  if (overallScore < 6.0) scoreLabel = 'High Potential Brand (Needs Work)';
  if (overallScore > 8.0) scoreLabel = 'Established Authority Brand';
  
  const scoreAppearance = Math.min(Math.round((overallScore + (Math.random() - 0.5) * 1.0) * 10) / 10, 10);
  const scoreTrust = Math.min(Math.round((overallScore - 0.5 + (Math.random() - 0.5) * 1.2) * 10) / 10, 10);
  const scoreExperience = Math.min(Math.round((overallScore + (Math.random() - 0.5) * 1.4) * 10) / 10, 10);
  const scoreClarity = Math.min(Math.round((overallScore + 0.3 + (Math.random() - 0.5) * 1.0) * 10) / 10, 10);
  const scoreSocial = Math.min(Math.round((overallScore - 0.8 + (Math.random() - 0.5) * 1.8) * 10) / 10, 10);
  
  const cleanName = name || 'Your Brand';
  const cleanUrl = website || 'yourwebsite.com';
  
  // Custom Opportunities tailored to the business goal
  let opt1 = {
    title: 'Build Trust',
    desc: 'Customers need more proof before purchasing. Add testimonials, client logos, case studies and reviews to your primary pages.',
    impact: '⭐⭐⭐⭐⭐'
  };
  let opt2 = {
    title: 'Improve Positioning',
    desc: `Your brand looks professional, but the value proposition is unclear. Clarify why customers should choose you for your biggest goal of "${goal}".`,
    impact: '⭐⭐⭐⭐'
  };
  let opt3 = {
    title: 'Increase Consistency',
    desc: 'Your social creatives and logo style feel disconnected. Creating a consistent visual system will improve brand recall and recognition.',
    impact: '⭐⭐⭐⭐'
  };

  // Adjust opportunities based on chosen Business Goal
  if (goal === 'Get More Leads') {
    opt1 = {
      title: 'Clarify Call-to-Actions',
      desc: 'Mobile users bounce because it is hard to find where to request a quote. Enlarge and contrast your primary action buttons.',
      impact: '⭐⭐⭐⭐⭐'
    };
  } else if (goal === 'Increase Sales') {
    opt2 = {
      title: 'Optimize Product Value Visuals',
      desc: 'Your product listings lack clear hierarchy and high-quality photo layout. Standardize grid formats to increase average cart values.',
      impact: '⭐⭐⭐⭐⭐'
    };
  } else if (goal === 'Improve Positioning') {
    opt2 = {
      title: 'Unify Brand Messaging Strategy',
      desc: 'Your website lists services but does not explain your unique differentiator above the fold. Redefine who your target user is.',
      impact: '⭐⭐⭐⭐⭐'
    };
  }
  
  return {
    name: cleanName,
    url: cleanUrl,
    type: type,
    goal: goal,
    stage: stage,
    scores: {
      overall: overallScore,
      label: scoreLabel,
      appearance: scoreAppearance,
      trust: scoreTrust,
      experience: scoreExperience,
      clarity: scoreClarity,
      social: scoreSocial
    },
    summary: `Your brand, ${cleanName}, has a strong foundation and a modern visual identity. However, your messaging lacks clear differentiation and your social presence does not fully support your positioning. By improving consistency and customer trust signals, your brand can appear significantly more professional and convert more visitors into active bookings.`,
    opportunities: [opt1, opt2, opt3],
    roadmap30: [
      { tag: 'Positioning', title: 'Rewrite Above-the-Fold Hero Copy', desc: `Reframe the main headline to state what your ${type} business does, who it is for, and the benefit, aligned to your goal of: ${goal}.`, effort: 'Low', impact: 'High' },
      { tag: 'CTA Polish', title: 'Contrast Primary Form Buttons', desc: 'Enlarge target form buttons to at least 48px with vibrant contrast color so they are impossible to miss.', effort: 'Low', impact: 'High' }
    ]
  };
}

// Initializers
document.addEventListener('DOMContentLoaded', () => {
  setupFormHandlers();
  setupUploadHandlers();
  setupBookingHandlers();
  setupDismissHandlers();
});

// View Toggle
function setView(viewName) {
  state.currentView = viewName;
  document.querySelectorAll('.view-screen').forEach(screen => {
    screen.classList.remove('active');
  });
  
  const targetScreen = document.getElementById(`screen-${viewName}`);
  if (targetScreen) {
    targetScreen.classList.add('active');
  }
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Inputs logic
function setupFormHandlers() {
  const submitBtn = document.getElementById('btn-start-audit');
  
  submitBtn.addEventListener('click', () => {
    const brandNameInput = document.getElementById('input-brand-name');
    if (!brandNameInput.value.trim()) {
      brandNameInput.reportValidity();
      return;
    }
    
    // Read Form parameters
    const brandName = brandNameInput.value;
    
    const typeRadio = document.querySelector('input[name="brand-type"]:checked');
    const type = typeRadio ? typeRadio.value : 'SaaS';
    
    const goalRadio = document.querySelector('input[name="business-goal"]:checked');
    const goal = goalRadio ? goalRadio.value : 'Get More Leads';
    
    const stageRadio = document.querySelector('input[name="brand-stage"]:checked');
    const stage = stageRadio ? stageRadio.value : 'Startup';
    
    const website = document.getElementById('input-website').value;
    
    // Generate Strategy results
    const diagData = generateBrandDiagnosis(brandName, type, goal, stage, website);
    runBrandEngineScanner(diagData);
  });
}

// File drop visual indicator triggers
function setupUploadHandlers() {
  const boxes = ['logo', 'creatives', 'book', 'packaging'];
  
  boxes.forEach(id => {
    const box = document.getElementById(`upload-${id}`);
    const input = document.getElementById(`input-${id}`);
    
    if (box && input) {
      input.addEventListener('change', () => {
        if (input.files && input.files.length > 0) {
          box.classList.add('has-file');
        } else {
          box.classList.remove('has-file');
        }
      });
      
      // Drag/Drop logic
      box.addEventListener('dragover', (e) => {
        e.preventDefault();
        box.style.borderColor = 'var(--primary)';
        box.style.background = 'rgba(99, 102, 241, 0.08)';
      });
      
      box.addEventListener('dragleave', (e) => {
        e.preventDefault();
        box.style.borderColor = 'var(--border-light)';
        box.style.background = 'rgba(6, 9, 19, 0.2)';
      });
      
      box.addEventListener('drop', (e) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          input.files = e.dataTransfer.files;
          box.classList.add('has-file');
        }
      });
    }
  });
}

// Simulator scanning timeline
function runBrandEngineScanner(diagData) {
  setView('scanning');
  state.selectedBrandData = diagData;
  
  const logConsole = document.getElementById('terminal-log-console');
  const progressBar = document.getElementById('scan-progress-bar');
  const percentText = document.getElementById('scan-percentage');
  const statusText = document.getElementById('scan-status-text');
  
  logConsole.innerHTML = '';
  
  const scannerTimeline = [
    { percent: 20, status: 'Understanding your brand identity', log: 'Scanning logo geometry and styling guides...', type: 'info' },
    { percent: 45, status: 'Evaluating customer trust', log: 'Auditing reviews, SSL paths, and case study displays...', type: 'info' },
    { percent: 70, status: 'Analyzing positioning', log: `Reviewing hero messages for business goal: ${diagData.goal}...`, type: 'info' },
    { percent: 85, status: 'Reviewing brand consistency', log: `Checking style harmony across ${diagData.type} assets...`, type: 'success' },
    { percent: 100, status: 'Generating growth recommendations', log: 'Compiling Strategy Lead Roadmap report...', type: 'success' }
  ];
  
  let currentIndex = 0;
  
  function runNextStep() {
    if (currentIndex >= scannerTimeline.length) {
      setTimeout(() => {
        populateReportDetails(state.selectedBrandData);
        setView('dashboard');
      }, 500);
      return;
    }
    
    const step = scannerTimeline[currentIndex];
    
    progressBar.style.width = `${step.percent}%`;
    percentText.innerText = `${step.percent}%`;
    statusText.innerText = step.status;
    
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
    
    const logLine = document.createElement('div');
    logLine.className = 'log-line';
    if (step.type === 'success') logLine.classList.add('success');
    logLine.innerHTML = `
      <span style="color:var(--text-dim); font-size:0.75rem; margin-right:0.5rem;">[${timeStr}]</span>
      <span>${step.log}</span>
    `;
    logConsole.appendChild(logLine);
    logConsole.scrollTop = logConsole.scrollHeight;
    
    currentIndex++;
    
    const delay = 600 + Math.random() * 500;
    setTimeout(runNextStep, delay);
  }
  
  runNextStep();
}

// Populate the report elements
function populateReportDetails(brand) {
  // Title headers
  document.getElementById('dash-brand-title').innerText = `${brand.name} DNA Report`;
  document.getElementById('dash-timestamp').innerText = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  document.getElementById('dash-goal').innerText = brand.goal;
  
  // Radial Dial score angle fill
  document.getElementById('dash-score-val').innerText = brand.scores.overall;
  document.getElementById('dash-score-label').innerText = brand.scores.label;
  
  const radius = 90;
  const circumference = 2 * Math.PI * radius; // ~565
  const offset = circumference * (1 - brand.scores.overall / 10);
  
  const fillCircle = document.getElementById('dash-gauge-fill');
  fillCircle.style.strokeDasharray = circumference;
  fillCircle.style.strokeDashoffset = offset;
  
  // Categories scores
  document.getElementById('score-lbl-visual').innerText = `${brand.scores.appearance} / 10`;
  document.getElementById('score-lbl-trust').innerText = `${brand.scores.trust} / 10`;
  document.getElementById('score-lbl-ux').innerText = `${brand.scores.experience} / 10`;
  document.getElementById('score-lbl-messaging').innerText = `${brand.scores.clarity} / 10`;
  document.getElementById('score-lbl-social').innerText = `${brand.scores.social} / 10`;
  
  setTimeout(() => {
    document.getElementById('bar-visual').style.width = `${brand.scores.appearance * 10}%`;
    document.getElementById('bar-trust').style.width = `${brand.scores.trust * 10}%`;
    document.getElementById('bar-ux').style.width = `${brand.scores.experience * 10}%`;
    document.getElementById('bar-messaging').style.width = `${brand.scores.clarity * 10}%`;
    document.getElementById('bar-social').style.width = `${brand.scores.social * 10}%`;
  }, 200);

  // Summary Text
  document.getElementById('dash-dna-summary-text').innerText = brand.summary;

  // Populate Lead Info Card
  document.getElementById('lbl-lead-industry').innerText = brand.type;
  document.getElementById('lbl-lead-stage').innerText = brand.stage;
  document.getElementById('lbl-lead-goal').innerText = brand.goal;

  // Opportunities Cards (BIG CARDS)
  const container = document.getElementById('problems-container-list');
  container.innerHTML = '';
  brand.opportunities.forEach((opp, i) => {
    const card = document.createElement('div');
    card.className = 'big-opportunity-card';
    card.innerHTML = `
      <div>
        <span style="font-size:0.75rem; text-transform:uppercase; color:var(--primary); font-weight:700; display:block; margin-bottom:0.25rem;">Opportunity #${i+1}</span>
        <h4 class="opp-title-badge">${opp.title}</h4>
        <p class="opp-desc">${opp.desc}</p>
      </div>
      <div class="opp-meta">
        <span style="font-size: 0.75rem; color: var(--text-dim); text-transform:uppercase; font-weight:600;">Potential Impact</span>
        <span class="opp-stars">${opp.impact}</span>
      </div>
    `;
    container.appendChild(card);
  });

  // Timeline roadmap populate
  const roadmapContainer = document.getElementById('roadmap-30-day');
  roadmapContainer.innerHTML = '';
  brand.roadmap30.forEach(node => {
    const div = document.createElement('div');
    div.className = 'roadmap-node';
    div.innerHTML = `
      <span class="roadmap-node-tag">${node.tag}</span>
      <h4 class="roadmap-node-title">${node.title}</h4>
      <p style="font-size: 0.8rem; color: var(--text-muted);">${node.desc}</p>
    `;
    roadmapContainer.appendChild(div);
  });
}

// Scheduler Calendar overlays
function setupBookingHandlers() {
  const overlay = document.getElementById('booking-modal-overlay');
  const openBtn = document.getElementById('btn-open-scheduler');
  
  openBtn.addEventListener('click', () => {
    document.getElementById('booking-selection-state').style.display = 'grid';
    document.getElementById('booking-success-state').classList.remove('active');
    document.getElementById('booking-form-area').classList.remove('active');
    
    state.booking.selectedDate = null;
    state.booking.selectedTime = null;
    
    renderCalendar();
    renderTimeSlots();
    
    overlay.classList.add('active');
  });

  // Calendar month buttons
  document.getElementById('btn-prev-month').addEventListener('click', () => {
    if (state.booking.currentMonth > 6) {
      state.booking.currentMonth--;
      renderCalendar();
    }
  });

  document.getElementById('btn-next-month').addEventListener('click', () => {
    state.booking.currentMonth++;
    renderCalendar();
  });

  // Confirm booking
  document.getElementById('btn-confirm-booking').addEventListener('click', () => {
    const emailInput = document.getElementById('booking-email');
    if (!emailInput.value.trim() || !emailInput.reportValidity()) {
      emailInput.reportValidity();
      return;
    }
    
    const email = emailInput.value;
    const dateStr = state.booking.selectedDate;
    const timeStr = state.booking.selectedTime;
    
    document.getElementById('booking-selection-state').style.display = 'none';
    
    const successState = document.getElementById('booking-success-state');
    successState.classList.add('active');
    
    document.getElementById('lbl-booked-email').innerText = email;
    document.getElementById('lbl-booked-time').innerText = `July ${dateStr}, 2026 at ${timeStr} EST`;
  });
}

function setupDismissHandlers() {
  const overlay = document.getElementById('booking-modal-overlay');
  const closeBtn = document.getElementById('btn-close-booking');
  
  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
  });
  
  document.getElementById('btn-booking-success-dismiss').addEventListener('click', () => {
    overlay.classList.remove('active');
  });

  // Share link
  document.getElementById('btn-share-audit').addEventListener('click', () => {
    const link = window.location.href + '?report=' + encodeURIComponent(state.selectedBrandData ? state.selectedBrandData.name : 'Business');
    navigator.clipboard.writeText(link).then(() => {
      alert('Strategy Report share link copied to clipboard!');
    }).catch(err => {
      alert('Report link: ' + link);
    });
  });
}

function renderCalendar() {
  const container = document.getElementById('calendar-days-container');
  container.innerHTML = '';
  
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  document.getElementById('calendar-month-lbl').innerText = `${monthNames[state.booking.currentMonth]} ${state.booking.currentYear}`;
  
  document.getElementById('btn-prev-month').disabled = (state.booking.currentMonth <= 6);
  
  const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  dayNames.forEach(d => {
    const div = document.createElement('div');
    div.className = 'calendar-day-header';
    div.innerText = d;
    container.appendChild(div);
  });

  const firstDay = 3; // Wed
  const totalDays = 31; // July
  
  for (let i = 0; i < firstDay; i++) {
    const div = document.createElement('div');
    container.appendChild(div);
  }
  
  for (let day = 1; day <= totalDays; day++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'calendar-cell';
    btn.innerText = day;
    
    const dayOfWeek = (firstDay + day - 1) % 7;
    const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
    
    if (isWeekend) btn.disabled = true;
    if (state.booking.selectedDate === day) btn.classList.add('active');
    
    btn.addEventListener('click', () => {
      document.querySelectorAll('.calendar-cell').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      state.booking.selectedDate = day;
      renderTimeSlots();
    });
    
    container.appendChild(btn);
  }
}

function renderTimeSlots() {
  const container = document.getElementById('time-slots-list');
  container.innerHTML = '';
  
  const form = document.getElementById('booking-form-area');
  
  if (!state.booking.selectedDate) {
    container.innerHTML = '<span class="text-dim" style="font-size:0.8rem;">Select a date to display slots</span>';
    form.classList.remove('active');
    return;
  }
  
  const slots = ['9:30 AM', '11:00 AM', '1:30 PM', '3:00 PM', '4:30 PM'];
  
  slots.forEach(slot => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'time-slot-btn';
    btn.innerText = slot;
    if (state.booking.selectedTime === slot) btn.classList.add('active');
    
    btn.addEventListener('click', () => {
      document.querySelectorAll('.time-slot-btn').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      state.booking.selectedTime = slot;
      form.classList.add('active');
    });
    
    container.appendChild(btn);
  });
}
