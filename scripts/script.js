// ==================== TRANSLATIONS ====================
const translations = {
  en: {
    navHome: "Home", navNutrition: "Nutrition", navMealPrep: "Meal Prep", navCatering: "Catering", navOrder: "Order Now",
    heroTitle: "Fresh, fast &<br>trackable bowls", heroDesc: "Real ingredients, real-time nutrition. Choose Green Bowl for fast-casual dining, weekly meal prep, or elevated catering — with full macro insights.",
    heroBtn: "Track your bowl", stat1: "🌱 100% plant-forward", stat2: "⚡ ready in 5 min", stat3: "📊 live nutrition",
    trackerTitle: "Nutrition Tracker — build your bowl", yourBowl: "Your bowl", emptyBowlMsg: "✨ Your bowl is empty — add items below ✨",
    calories: "Calories", protein: "Protein", carbs: "Carbs", fat: "Fats", capMsg: "Add up to 6 items", resetBtn: "Reset bowl",
    mealPrepTitle: "Meal Prep Subscription", planLiteName: "Lite Prep", planStandardName: "Standard", planFamilyName: "Family Feast",
    weekAbbr: "wk", planLiteDesc: "5 bowls + greens", trackable: "trackable", planStandardDesc: "10 bowls + snacks", freeDelivery: "free delivery",
    planFamilyDesc: "15 bowls + smoothies", subscribeBtn: "Subscribe",
    cateringTitle: "Catering Order System", fullNameLabel: "Full name", emailLabel: "Email", eventDateLabel: "Event date",
    guestsLabel: "Guests", guests10: "10-20 guests", guests25: "25-50 guests", guests75: "50-100 guests", guests120: "100+ guests",
    packageLabel: "Catering package", package1: "Green Bowl Bar", package2: "Protein Feast (tracking)", package3: "Premium Green",
    specialLabel: "Special requests", requestQuoteBtn: "Request Quote", footerText: "🌱 Green Bowl — eat clean, track smart.",
    copyright: "© 2025 Green Bowl – nutrition tracking, meal prep, catering. Max 6 items per bowl.",
    addToBowl: "+ Add to bowl", remove: "Remove", resetToast: "Bowl reset — start fresh!", addedToast: "Added", removedToast: "Removed",
    maxItemsWarning: "⚠️ Max 6 items. Remove something first.", subscribeToast: "🎉 Subscribed to ", cateringToast: "Catering quote ~$", cateringReceived: "Request received",
    orderNowMsg: "🛒 Opening order form — choose your bowl or subscription!"
  },
  it: {
    navHome: "Home", navNutrition: "Nutrizione", navMealPrep: "Pasto Prep", navCatering: "Catering", navOrder: "Ordina Ora",
    heroTitle: "Ciotole fresche, veloci<br>e tracciabili", heroDesc: "Ingredienti veri, nutrizione in tempo reale. Scegli Green Bowl per fast-casual, meal prep settimanale o catering di alto livello — con monitoraggio completo dei macro.",
    heroBtn: "Traccia la tua ciotola", stat1: "🌱 100% vegetale", stat2: "⚡ pronto in 5 min", stat3: "📊 nutrizione live",
    trackerTitle: "Tracciamento Nutrizionale — crea la tua ciotola", yourBowl: "La tua ciotola", emptyBowlMsg: "✨ La tua ciotola è vuota — aggiungi ingredienti ✨",
    calories: "Calorie", protein: "Proteine", carbs: "Carboidrati", fat: "Grassi", capMsg: "Aggiungi fino a 6 ingredienti", resetBtn: "Resetta ciotola",
    mealPrepTitle: "Abbonamento Meal Prep", planLiteName: "Lite Prep", planStandardName: "Standard", planFamilyName: "Family Feast",
    weekAbbr: "sett", planLiteDesc: "5 ciotole + verdure", trackable: "tracciabile", planStandardDesc: "10 ciotole + snack", freeDelivery: "consegna gratis",
    planFamilyDesc: "15 ciotole + smoothie", subscribeBtn: "Abbonati",
    cateringTitle: "Sistema Ordini Catering", fullNameLabel: "Nome completo", emailLabel: "Email", eventDateLabel: "Data evento",
    guestsLabel: "Ospiti", guests10: "10-20 ospiti", guests25: "25-50 ospiti", guests75: "50-100 ospiti", guests120: "100+ ospiti",
    packageLabel: "Pacchetto catering", package1: "Green Bowl Bar", package2: "Protein Feast (tracciabile)", package3: "Premium Green",
    specialLabel: "Richieste speciali", requestQuoteBtn: "Richiedi Preventivo", footerText: "🌱 Green Bowl — mangia sano, traccia intelligente.",
    copyright: "© 2025 Green Bowl – tracciamento nutrizionale, meal prep, catering. Max 6 ingredienti per ciotola.",
    addToBowl: "+ Aggiungi", remove: "Rimuovi", resetToast: "Ciotola resettata — inizia da capo!", addedToast: "Aggiunto", removedToast: "Rimosso",
    maxItemsWarning: "⚠️ Max 6 ingredienti. Rimuovi qualcosa prima.", subscribeToast: "🎉 Iscritto a ", cateringToast: "Preventivo catering ~$", cateringReceived: "Richiesta ricevuta",
    orderNowMsg: "🛒 Apertura modulo ordine — scegli la tua ciotola o abbonamento!"
  }
};

let currentLang = 'en';

function applyTranslations() {
  const t = translations[currentLang];
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (t[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        if (el.placeholder !== undefined) el.placeholder = t[key];
      } else if (el.tagName === 'OPTION') {
        el.textContent = t[key];
      } else {
        el.innerHTML = t[key];
      }
    }
  });
  document.getElementById('langBtnText').innerText = currentLang === 'en' ? 'IT' : 'EN';
  renderMenu();
  updateUI();
}

document.getElementById('langToggleBtn')?.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'it' : 'en';
  applyTranslations();
  showToast(currentLang === 'en' ? 'Language: English' : 'Lingua: Italiano');
});

// ==================== APP LOGIC ====================
const menuItems = [
  { id: 1, nameEn: "🌿 Green Goddess Bowl", nameIt: "🌿 Ciotola Dea Verde", calories: 420, protein: 18, carbs: 54, fat: 14 },
  { id: 2, nameEn: "🥩 Spicy Tofu Teriyaki", nameIt: "🥩 Tofu Piccante Teriyaki", calories: 510, protein: 26, carbs: 62, fat: 18 },
  { id: 3, nameEn: "🐟 Citrus Salmon Bowl", nameIt: "🐟 Ciotola Salmone Agrumi", calories: 590, protein: 34, carbs: 48, fat: 26 },
  { id: 4, nameEn: "🌱 Quinoa Power Salad", nameIt: "🌱 Insalata Power Quinoa", calories: 380, protein: 14, carbs: 52, fat: 12 },
  { id: 5, nameEn: "🥑 Avocado Chickpea Wrap", nameIt: "🥑 Wrap Avocado e Ceci", calories: 445, protein: 15, carbs: 55, fat: 20 }
];
const MAX_ITEMS = 6;
let selectedItems = [];

const toast = document.getElementById('toastMsg');
function showToast(msg) {
  toast.style.opacity = '1';
  toast.innerText = msg;
  setTimeout(() => toast.style.opacity = '0', 2600);
}

function getItemName(item) {
  return currentLang === 'en' ? item.nameEn : item.nameIt;
}

function updateUI() {
  const remaining = MAX_ITEMS - selectedItems.length;
  const capMsg = document.getElementById('capInfoMsg');
  if (selectedItems.length >= MAX_ITEMS) {
    capMsg.innerHTML = `<i class="fas fa-ban"></i> ${currentLang === 'en' ? 'Bowl full! Max 6 items' : 'Ciotola piena! Max 6'}`;
  } else if (selectedItems.length === 0) {
    capMsg.innerHTML = `<i class="fas fa-plus-circle"></i> ${currentLang === 'en' ? 'Empty — add up to 6 items' : 'Vuota — aggiungi fino a 6'}`;
  } else {
    capMsg.innerHTML = `<i class="fas fa-leaf"></i> ${remaining}/${MAX_ITEMS} ${currentLang === 'en' ? 'spots left' : 'posti rimasti'}`;
  }
  document.getElementById('itemCountSpan').innerText = selectedItems.length;
  document.getElementById('maxCapSpan').innerText = MAX_ITEMS;

  const totals = selectedItems.reduce((acc, i) => {
    acc.cal += i.calories; acc.pro += i.protein; acc.car += i.carbs; acc.fat += i.fat;
    return acc;
  }, { cal: 0, pro: 0, car: 0, fat: 0 });
  document.getElementById('totalCal').innerText = totals.cal;
  document.getElementById('totalProtein').innerText = totals.pro;
  document.getElementById('totalCarbs').innerText = totals.car;
  document.getElementById('totalFat').innerText = totals.fat;

  const bowlContainer = document.getElementById('bowlItemsList');
  if (selectedItems.length === 0) {
    bowlContainer.innerHTML = `<div style="color:#888; text-align:center; padding:8px;">${currentLang === 'en' ? '🍽️ No items yet — tap "Add to bowl"' : '🍽️ Nessun ingrediente — premi "Aggiungi"'}</div>`;
  } else {
    bowlContainer.innerHTML = selectedItems.map((item, idx) => `
        <div class="bowl-item-row">
          <span>${getItemName(item)}</span>
          <button class="remove-single-btn" data-remove-idx="${idx}"><i class="fas fa-trash-alt"></i> ${translations[currentLang].remove}</button>
        </div>
      `).join('');
    document.querySelectorAll('.remove-single-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(btn.getAttribute('data-remove-idx'));
        if (!isNaN(idx) && idx >= 0 && idx < selectedItems.length) {
          const removed = selectedItems[idx];
          selectedItems.splice(idx, 1);
          updateUI();
          updateAddButtons();
          showToast(`${translations[currentLang].removedToast} ${getItemName(removed)}`);
        }
      });
    });
  }
  updateAddButtons();
}

function addItemToBowl(item) {
  if (selectedItems.length >= MAX_ITEMS) {
    showToast(translations[currentLang].maxItemsWarning);
    return false;
  }
  selectedItems.push({ ...item });
  updateUI();
  showToast(`✓ ${translations[currentLang].addedToast} ${getItemName(item)} (${selectedItems.length}/${MAX_ITEMS})`);
  return true;
}

function resetBowl() {
  selectedItems = [];
  updateUI();
  showToast(translations[currentLang].resetToast);
}

function updateAddButtons() {
  const isFull = selectedItems.length >= MAX_ITEMS;
  document.querySelectorAll('.add-btn').forEach(btn => btn.disabled = isFull);
}

function renderMenu() {
  const container = document.getElementById('menuItemsList');
  if (!container) return;
  const addBtnText = translations[currentLang].addToBowl;
  container.innerHTML = menuItems.map(item => `
      <div class="meal-item">
        <div class="meal-name">${getItemName(item)}</div>
        <div class="nutrition">🔥${item.calories} cal &nbsp; P:${item.protein}g &nbsp; C:${item.carbs}g &nbsp; F:${item.fat}g</div>
        <button class="add-btn" data-id="${item.id}">${addBtnText}</button>
      </div>
    `).join('');
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const found = menuItems.find(i => i.id === id);
      if (found) addItemToBowl(found);
    });
  });
  updateAddButtons();
}

// Hamburger Menu Logic
const hamburger = document.getElementById('hamburgerBtn');
const navLinks = document.getElementById('navLinks');
const overlay = document.getElementById('menuOverlay');
function closeMenu() { navLinks.classList.remove('active'); overlay.classList.remove('active'); document.body.style.overflow = ''; }
function openMenu() { navLinks.classList.add('active'); overlay.classList.add('active'); document.body.style.overflow = 'hidden'; }
hamburger?.addEventListener('click', (e) => { e.stopPropagation(); navLinks.classList.contains('active') ? closeMenu() : openMenu(); });
overlay?.addEventListener('click', closeMenu);

// Smooth scroll for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMenu();
      }
    } else if (href === '#') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      closeMenu();
    }
  });
});

// ORDER NOW BUTTON FUNCTIONALITY
const orderNowBtn = document.getElementById('orderNowNavBtn');
orderNowBtn?.addEventListener('click', (e) => {
  e.preventDefault();
  const t = translations[currentLang];
  showToast(t.orderNowMsg);
  setTimeout(() => {
    document.getElementById('nutrition').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 400);
});

// Meal prep subscription
let selectedPlan = "standard";
const planCards = document.querySelectorAll('.plan-card');
planCards.forEach(card => {
  card.addEventListener('click', () => { planCards.forEach(c => c.classList.remove('selected')); card.classList.add('selected'); selectedPlan = card.getAttribute('data-plan'); });
  if (card.getAttribute('data-plan') === 'standard') card.classList.add('selected');
});
document.getElementById('subscribePrepBtn')?.addEventListener('click', () => {
  let planName = selectedPlan === 'lite' ? (currentLang === 'en' ? "Lite Prep ($49/week)" : "Lite Prep (49$/sett)") : (selectedPlan === 'standard' ? (currentLang === 'en' ? "Standard ($79/week)" : "Standard (79$/sett)") : (currentLang === 'en' ? "Family Feast ($139/week)" : "Family Feast (139$/sett)"));
  showToast(`${translations[currentLang].subscribeToast}${planName}`);
});

// Catering quote
document.getElementById('placeCateringBtn')?.addEventListener('click', () => {
  const name = document.getElementById('catName').value.trim();
  const email = document.getElementById('catEmail').value.trim();
  const eventDate = document.getElementById('eventDate').value;
  if (!name || !email) { showToast(currentLang === 'en' ? "Please enter name and email" : "Inserisci nome ed email"); return; }
  if (!eventDate) { showToast(currentLang === 'en' ? "Select event date" : "Seleziona data evento"); return; }
  let guestNumber = 20, pricePerPerson = 15;
  const guestSelect = document.getElementById('guestCount');
  const guestVal = guestSelect.value;
  if (guestVal === "25") guestNumber = 40; else if (guestVal === "75") guestNumber = 75; else if (guestVal === "120") guestNumber = 120;
  const packageSelect = document.getElementById('cateringPackage');
  const pkg = packageSelect.value;
  if (pkg === "protein feast") pricePerPerson = 22; else if (pkg === "premium greens") pricePerPerson = 28;
  const estimate = guestNumber * pricePerPerson;
  const resultDiv = document.getElementById('cateringResult');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `<i class="fas fa-check-circle" style="color:#2c5e2e;font-size:1.5rem;"></i><h3>${translations[currentLang].cateringReceived}, ${name}!</h3><p>📧 ${currentLang === 'en' ? 'Quote to' : 'Preventivo a'} ${email}<br>📅 ${eventDate}<br>💰 ${currentLang === 'en' ? 'Est.' : 'Stimato'} $${estimate}<br>📝 ${document.getElementById('specialReq').value || (currentLang === 'en' ? 'No special requests' : 'Nessuna richiesta')}</p><small>${currentLang === 'en' ? 'We\'ll contact you within 2h.' : 'Ti contatteremo entro 2 ore.'}</small>`;
  showToast(`${translations[currentLang].cateringToast}${estimate}`);
});

document.getElementById('exploreTrackerBtn')?.addEventListener('click', () => { document.getElementById('nutrition').scrollIntoView({ behavior: 'smooth', block: 'start' }); closeMenu(); });
document.getElementById('resetTrackerBtn')?.addEventListener('click', resetBowl);

renderMenu();
updateUI();
applyTranslations();