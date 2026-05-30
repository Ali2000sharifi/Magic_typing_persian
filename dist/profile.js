function goBack() {
    navigateToPage('index.html');
}

// تابع لاگ‌آوت
function logout() {
    // حذف همه اطلاعات کاربر از localStorage
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userProfile');
    localStorage.removeItem('user_profile');
    localStorage.removeItem('userData');
    
    // نمایش پیام تأیید
    alert('با موفقیت از حساب کاربری خارج شدید');
    
    // هدایت به صفحه لاگین
    navigateToPage('login.html');
}