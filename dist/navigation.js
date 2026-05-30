/**
 * فایل مسیریابی عمومی برای تمام صفحات
 * Global Navigation Helper for all pages
 */

// تابع مسیریابی اصلی
function navigateToPage(pageName) {
    console.log('🚀 Navigating to:', pageName);
    window.location.href = pageName;
}

// تابع بازگشت به صفحه اصلی
function goToHome() {
    navigateToPage('index.html');
}

// تابع رفتن به صفحه لاگین
function goToLogin() {
    navigateToPage('login.html');
}

// تابع رفتن به پروفایل
function goToProfile() {
    navigateToPage('profile.html');
}

// تابع رفتن به مراحل
function goToStages() {
    navigateToPage('stages.html');
}

// تابع رفتن به تنظیمات
function goToSettings() {
    navigateToPage('setting.html');
}

// تابع رفتن به گزارش‌ها
function goToReports() {
    navigateToPage('report.html');
}

// تابع رفتن به دستاوردها
function goToAchievements() {
    navigateToPage('achivements.html');
}

// تابع رفتن به بازی‌ها
function goToGames() {
    navigateToPage('games.html');
}

// تابع رفتن به ارتباط با من
function goToContact() {
    navigateToPage('contactus.html');
}

// تابع برای جابه‌جایی بین تب‌ها در یک صفحه (برای تنظیمات و غیره)
function switchTab(tabId, contentId) {
    console.log('🔄 Switching to tab:', tabId);
    
    // حذف کلاس active از تمام تب‌ها
    const allTabs = document.querySelectorAll('.tab-btn, .tab-button, .settings-tab');
    allTabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // حذف کلاس active از تمام محتویات
    const allContents = document.querySelectorAll('.tab-content, .settings-content, .tab-pane');
    allContents.forEach(content => {
        content.classList.remove('active');
        content.style.display = 'none';
    });
    
    // اضافه کردن کلاس active به تب انتخاب شده
    const selectedTab = document.getElementById(tabId) || document.querySelector(`[data-tab="${tabId}"]`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // نمایش محتوای مربوط به تب
    const selectedContent = document.getElementById(contentId) || document.querySelector(`[data-content="${contentId}"]`);
    if (selectedContent) {
        selectedContent.classList.add('active');
        selectedContent.style.display = 'block';
    }
}

// تابع برای بستن مودال‌ها
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        modal.classList.remove('active');
    }
}

// تابع برای باز کردن مودال‌ها
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        modal.classList.add('active');
    }
}

// تابع برای reload صفحه
function reloadPage() {
    window.location.reload();
}

// اضافه کردن event listener برای کلیدهای میانبر
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎯 Navigation.js loaded successfully!');
    
    // کلیدهای میانبر
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'h':
                    e.preventDefault();
                    goToHome();
                    break;
                case ',':
                    e.preventDefault();
                    goToSettings();
                    break;
                case 'r':
                    e.preventDefault();
                    reloadPage();
                    break;
            }
        }
    });
    
    // اضافه کردن event listener برای تمام لینک‌هایی که باید از navigateToPage استفاده کنند
    const links = document.querySelectorAll('a[href$=".html"], button[data-page]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href') || this.getAttribute('data-page');
            if (href && href.endsWith('.html')) {
                e.preventDefault();
                navigateToPage(href);
            }
        });
    });
});

// Export functions for global use
window.navigateToPage = navigateToPage;
window.goToHome = goToHome;
window.goToLogin = goToLogin;
window.goToProfile = goToProfile;
window.goToStages = goToStages;
window.goToSettings = goToSettings;
window.goToReports = goToReports;
window.goToAchievements = goToAchievements;
window.goToGames = goToGames;
window.goToContact = goToContact;
window.switchTab = switchTab;
window.closeModal = closeModal;
window.openModal = openModal;
window.reloadPage = reloadPage;