// ── Storage helpers ──────────────────────────────────────────
function getBookings() {
  return JSON.parse(localStorage.getItem('tn_bookings') || '[]');
}

function saveBooking(data) {
  const bookings = getBookings();
  const duplicate = bookings.find(b => b.phone === data.phone);
  if (duplicate) {
    return { success: false, msg: `Phone ${data.phone} already has an active booking (${duplicate.plan})!` };
  }
  data.id = 'BK' + Date.now();
  data.bookedAt = new Date().toISOString();
  data.status = 'Active';
  bookings.push(data);
  localStorage.setItem('tn_bookings', JSON.stringify(bookings));
  return { success: true, booking: data };
}

function updateBookingStatus(id, status) {
  const bookings = getBookings();
  const idx = bookings.findIndex(b => b.id === id);
  if (idx > -1) { bookings[idx].status = status; localStorage.setItem('tn_bookings', JSON.stringify(bookings)); }
}

function deleteBooking(id) {
  const bookings = getBookings().filter(b => b.id !== id);
  localStorage.setItem('tn_bookings', JSON.stringify(bookings));
}

// ── Toast notification ────────────────────────────────────────
function showToast(msg, isError = false) {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.background = isError ? '#C0392B' : 'var(--teal)';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ── Form validation ────────────────────────────────────────────
function validateBookingForm(data) {
  if (!data.name || data.name.trim().length < 2) return 'Please enter your full name.';
  if (!data.phone || !/^\d{10}$/.test(data.phone)) return 'Enter a valid 10-digit phone number.';
  if (!data.startDate) return 'Please select a start date.';
  if (!data.area || data.area.trim().length < 2) return 'Please enter your area / location.';
  if (!data.plan) return 'Please select a meal plan.';
  return null;
}

// ── Plan price lookup ──────────────────────────────────────────
function getPlanPrice(planId) {
  const map = { basic: 2000, healthy: 3000, choice: 4000 };
  return map[planId] || 0;
}
function getPlanName(planId) {
  const map = { basic: 'Basic Plan', healthy: 'Healthy Plan', choice: 'Choice Plan' };
  return map[planId] || planId;
}

// ── Format date ────────────────────────────────────────────────
function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}
