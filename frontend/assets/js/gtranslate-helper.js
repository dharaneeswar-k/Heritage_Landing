function triggerGoogleTranslate(langCode) {
    const select = document.querySelector('.goog-te-combo');
    if (select) {
        select.value = langCode;
        select.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
    } else {
        setTimeout(() => triggerGoogleTranslate(langCode), 200);
    }
}

function killGoogleBanner() {
    // Aggressively hide Google banners and top shifts
    const banner = document.querySelector('.goog-te-banner-frame');
    if (banner) {
        banner.style.display = 'none';
        banner.style.visibility = 'hidden';
    }
    document.body.style.top = '0px';
    document.documentElement.style.marginTop = '0px';
}

document.addEventListener('DOMContentLoaded', () => {
    const customSwitcher = document.getElementById('languageSwitcher');
    if (customSwitcher) {
        // Init switcher value from cookie if exists
        const match = document.cookie.match(/googtrans=\/[a-z]{2}\/(.*?)(;|$)/);
        if (match && match[1]) {
            customSwitcher.value = match[1];
        }

        customSwitcher.addEventListener('change', (e) => {
            triggerGoogleTranslate(e.target.value);
            // Repeatedly kill the banner as Google might re-inject or show it after change
            setTimeout(killGoogleBanner, 50);
            setTimeout(killGoogleBanner, 500);
            setTimeout(killGoogleBanner, 1000);
        });
    }

    // Monitor for the banner appearing
    const observer = new MutationObserver((mutations) => {
        killGoogleBanner();
    });
    observer.observe(document.body, { attributes: true, childList: true, subtree: true });

    // Initial kill
    killGoogleBanner();
});
