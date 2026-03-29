/**
 * PanderX Common UI Functions
 * Shared across all pages for consistent navbar/sidebar/dropdown behavior
 */

// ============================================
// Sidebar Functions
// ============================================
window.toggleSidebar = function(e) {
    if (e) e.stopPropagation();
    const drawer = document.getElementById('sidebarDrawer');
    const overlay = document.getElementById('sidebarOverlay');
    const btn = document.getElementById('hamburgerBtn');
    
    if (!drawer) return;
    const isOpen = drawer.classList.toggle('open');
    
    if (overlay) overlay.classList.toggle('open', isOpen);
    if (btn) {
        btn.classList.toggle('active', isOpen);
        btn.setAttribute('aria-expanded', isOpen);
    }
    document.body.style.overflow = isOpen ? 'hidden' : '';
};

window.closeSidebar = function() {
    const drawer = document.getElementById('sidebarDrawer');
    const overlay = document.getElementById('sidebarOverlay');
    const btn = document.getElementById('hamburgerBtn');
    
    if (drawer) drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    if (btn) {
        btn.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
};

// ============================================
// Profile Dropdown Functions
// ============================================
window.toggleProfileDropdown = function(e) {
    if (e) e.stopPropagation();
    const dropdown = document.getElementById('profileDropdown');
    const arrow = document.getElementById('dropdownArrow');
    const trigger = document.getElementById('profileTrigger');
    
    if (dropdown) {
        const isActive = dropdown.classList.toggle('active');
        if (arrow) arrow.style.transform = isActive ? 'rotate(180deg)' : '';
        if (trigger) trigger.classList.toggle('active', isActive);
    }
};

window.closeProfileDropdown = function() {
    const dropdown = document.getElementById('profileDropdown');
    const arrow = document.getElementById('dropdownArrow');
    const trigger = document.getElementById('profileTrigger');
    
    if (dropdown) dropdown.classList.remove('active');
    if (arrow) arrow.style.transform = '';
    if (trigger) trigger.classList.remove('active');
};

// ============================================
// Navigation Helpers
// ============================================
window.goToLogin = function() {
    window.location.href = './login.html';
};

window.goToRegister = function() {
    window.location.href = './register.html';
};

window.handleMenuClick = function(page) {
    const routes = {
        profile: './profile.html',
        orders: './orders.html',
        topup: './topup.html',
        settings: './settings.html',
        admin: './admin.html'
    };
    if (routes[page]) window.location.href = routes[page];
};

// ============================================
// Toast Notification
// ============================================
window.showToast = function(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
        success: '<svg width="20" height="20" fill="none" stroke="#10b981" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>',
        error: '<svg width="20" height="20" fill="none" stroke="#ef4444" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>',
        info: '<svg width="20" height="20" fill="none" stroke="#38bdf8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
        warning: '<svg width="20" height="20" fill="none" stroke="#f59e0b" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>'
    };
    
    toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;
    container.appendChild(toast);
    
    void toast.offsetWidth;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// ============================================
// Logout Handler
// ============================================
window.handleLogout = async function() {
    try {
        if (window._signOut) {
            await window._signOut();
        }
        showToast('ออกจากระบบสำเร็จ', 'success');
        setTimeout(() => window.location.href = './index.html', 500);
    } catch (err) {
        showToast('ออกจากระบบไม่สำเร็จ', 'error');
    }
};

// ============================================
// Global Event Listeners
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        const dropdown = document.getElementById('profileDropdown');
        const trigger = document.getElementById('profileTrigger');
        
        if (dropdown && trigger && 
            !trigger.contains(e.target) && 
            !dropdown.contains(e.target)) {
            closeProfileDropdown();
        }
    });
    
    // Close sidebar on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSidebar();
            closeProfileDropdown();
        }
    });
});
