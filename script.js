// Page navigation logic
function showPage(pageId) {
    console.log("Navigating to:", pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    const targetId = pageId.endsWith('-page') ? pageId : `${pageId}-page`;
    const targetPage = document.getElementById(targetId);
    if (targetPage) targetPage.classList.add('active');
    if (window.lucide) lucide.createIcons();
}

// Global App State
let isLoggedIn = false;
let userRole = 'volunteer'; 

// Role Selection Logic
function setUserRole(role) {
    userRole = (role === 'building-2' || role === 'ngo') ? 'ngo' : 'volunteer';
    document.querySelectorAll('.role-card').forEach(card => {
        const isSelected = card.innerText.toLowerCase().includes(userRole) || card.innerHTML.includes(role);
        card.classList.toggle('active', isSelected);
    });
}

// Authentication Logic
function handleLoginSuccess(isSignup = false) {
    isLoggedIn = true;
    document.getElementById('nav-guest').style.display = 'none';
    const navUser = document.getElementById('nav-user');
    navUser.style.display = 'flex';
    
    // Update Profile Icon based on Role
    const profileImg = document.getElementById('profile-img-nav');
    if (profileImg) {
        const iconBase = userRole === 'ngo' ? 'building-2' : 'volunteer';
        profileImg.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${iconBase}`;
    }
    
    injectRoleMenu();

    if (!isSignup) {
        showSuccessModal('Welcome back! 👋', 'We’re so glad to have you with us again 💜');
    }

    showPage(userRole + '-home');
}

function handleLogout() {
    isLoggedIn = false;
    document.getElementById('nav-guest').style.display = 'flex';
    document.getElementById('nav-user').style.display = 'none';
    showPage('login');
}

function injectRoleMenu() {
    const menu = document.getElementById('profile-menu');
    if (!menu) return;

    if (userRole === 'volunteer') {
        menu.innerHTML = `
            <a href="#" onclick="showPage('volunteer-dashboard')"><i data-lucide="layout-dashboard"></i> Dashboard</a>
            <a href="#" onclick="showPage('volunteer-profile')"><i data-lucide="user"></i> My Profile</a>
            <hr>
            <a href="#" onclick="handleLogout()" class="text-error"><i data-lucide="log-out"></i> Logout</a>
        `;
    } else {
        menu.innerHTML = `
            <a href="#" onclick="showPage('ngo-manage-dashboard')"><i data-lucide="layout-dashboard"></i> NGO Dashboard</a>
            <a href="#" onclick="showPage('ngo-profile')"><i data-lucide="user"></i> NGO Profile</a>
            <hr>
            <a href="#" onclick="handleLogout()" class="text-error"><i data-lucide="log-out"></i> Logout</a>
        `;
    }
    lucide.createIcons();
}

// Fixed Registration Logic
function handleNGORegistration(e) {
    if (e) e.preventDefault();
    showSuccessModal('NGO Fully Registered! 🏢', 'Welcome to the partner network. Your organization is now ready to list impact missions.');
    handleLoginSuccess(true);
}

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initLocations();

    const forms = ['login-form-email', 'login-form-phone', 'signup-form-email', 'signup-form-phone'];
    forms.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.onsubmit = (e) => {
            e.preventDefault();
            if (id.includes('signup')) {
                if (userRole === 'ngo') {
                    showSuccessModal('Welcome to Seva Setu 🌍', 'Your organization is now part of a platform creating impact together!');
                    showPage('ngo-registration');
                } else {
                    showSuccessModal('Welcome to Seva Setu 💜', 'You’re now part of a community making a real difference!');
                    handleLoginSuccess(true);
                }
            } else {
                handleLoginSuccess(false);
            }
        };
    });

    const ngoForm = document.getElementById('ngo-form');
    if (ngoForm) ngoForm.onsubmit = handleNGORegistration;
});

// Profile & Dashboard Functions
function previewPFP(event) {
    const reader = new FileReader();
    reader.onload = function() {
        const output = document.getElementById('ngo-pfp-preview');
        if (output) output.src = reader.result;
    }
    if (event.target.files[0]) reader.readAsDataURL(event.target.files[0]);
}

function handleProfileUpdate(e) {
    e.preventDefault();
    showSuccessModal('Profile Updated! ✨', 'Your changes have been saved successfully.');
}

// UI Helper Functions
function handlePostOpportunity(e) { e.preventDefault(); showSuccessModal('Opportunity Live! 🌟', 'Your contribution request has been published.'); showPage('ngo-manage-dashboard'); }
function toggleAuthMethod(m) {
    document.getElementById('login-form-email').style.display = m === 'email' ? 'block' : 'none';
    document.getElementById('login-form-phone').style.display = m === 'phone' ? 'block' : 'none';
    document.querySelectorAll('#login-page .auth-tabs .tab-btn').forEach(t => t.classList.toggle('active', t.innerText.toLowerCase().includes(m)));
}
function toggleSignupMethod(m) {
    document.getElementById('signup-form-email').style.display = m === 'email' ? 'block' : 'none';
    document.getElementById('signup-form-phone').style.display = m === 'phone' ? 'block' : 'none';
    document.querySelectorAll('#signup-page .auth-tabs .tab-btn').forEach(t => t.classList.toggle('active', t.innerText.toLowerCase().includes(m)));
}
function handleOTPRequest() { document.getElementById('otp-group').style.display = 'block'; document.getElementById('otp-btn').style.display = 'none'; document.getElementById('verify-btn').style.display = 'block'; }
function toggleProfileMenu() { document.getElementById('profile-menu')?.classList.toggle('active'); }
function openDonatePopup(ngo, type) { if (!isLoggedIn) return document.getElementById('login-required-modal').classList.add('active'); document.getElementById(type === 'money' ? 'money-ngo-name' : 'goods-ngo-name').innerText = ngo; document.getElementById(type === 'money' ? 'donate-money-modal' : 'donate-goods-modal').classList.add('active'); }
function handleParticipate() { if (!isLoggedIn) return document.getElementById('login-required-modal').classList.add('active'); showSuccessModal('Interest Logged! 🎯', 'Great choice! The NGO will review your application soon.'); }
function closeAllModals() { document.querySelectorAll('.modal').forEach(m => m.classList.remove('active')); }
function closeModal() { document.getElementById('success-modal')?.classList.remove('active'); }
function showSuccessModal(title, msg) { const modal = document.getElementById('success-modal'); if (modal) { document.getElementById('success-title').innerText = title; document.getElementById('success-message').innerText = msg; modal.classList.add('active'); lucide.createIcons(); }}
function handleModalSubmit(e, t) { e.preventDefault(); closeAllModals(); showSuccessModal('Response Received! 🙏', `We have recorded your ${t} interest.`); }
function setAmount(a) { const i = document.getElementById('donate-amount'); if (i) i.value = a; }
function toggleDonationType(t) { document.getElementById('money-fields').style.display = t === 'money' ? 'block' : 'none'; document.getElementById('item-fields').style.display = t !== 'money' ? 'block' : 'none'; document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.innerText.toLowerCase().includes(t))); }
function toggleBehalfFields() { const b = document.getElementById('behalf-fields'); if (b) b.style.display = document.getElementById('on-behalf').checked ? 'block' : 'none'; }
function updateWordCount() { const area = document.getElementById('ngo-desc'); if (!area) return; const w = area.value.trim().split(/\s+/).filter(Boolean).length; const el = document.getElementById('word-count'); if (el) { el.innerText = w; el.style.color = w > 100 ? '#EF4444' : 'var(--text-secondary)'; }}
function toggleNGOTypeSpecify() { const t = document.getElementById('ngo-type')?.value; const g = document.getElementById('ngo-type-specify-group'); if (g) g.style.display = t === 'other' ? 'block' : 'none'; }
const locationData = { "Maharashtra": ["Mumbai", "Pune", "Nagpur"], "Karnataka": ["Bangalore", "Mysore"], "Delhi": ["New Delhi"] };
function initLocations() { const s = document.getElementById('ngo-state'); if (!s) return; Object.keys(locationData).forEach(st => { const opt = document.createElement('option'); opt.value = st; opt.innerText = st; s.appendChild(opt); }); }
function updateCities() { const s = document.getElementById('ngo-state')?.value; const c = document.getElementById('ngo-city'); if (!c) return; c.innerHTML = '<option value="">Select City</option>'; if (s && locationData[s]) locationData[s].forEach(ci => { const opt = document.createElement('option'); opt.value = ci; opt.innerText = ci; c.appendChild(opt); }); }
function redirectToLogin() { closeAllModals(); showPage('login'); }
window.onclick = (e) => { if (!e.target.closest('.profile-dropdown')) document.getElementById('profile-menu')?.classList.remove('active'); };
