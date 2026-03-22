const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'frontend');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const badSwitcherRegex = /<div class="lang-switcher-container">\s*<div id="google_translate_element"><\/div>\s*<\/div>/;

const goodSwitcher = `<div class="lang-switcher-container">
                <select id="languageSwitcher" class="lang-switcher">
                    <option value="en">🌐 English</option>
                    <option value="ta">🌐 தமிழ்</option>
                    <option value="hi">🌐 हिन्दी</option>
                    <option value="ml">🌐 മലയാളം</option>
                    <option value="kn">🌐 ಕನ್ನಡ</option>
                </select>
                <div id="google_translate_element" style="display:none;"></div>
            </div>`;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Replace the switcher HTML
    if (badSwitcherRegex.test(content)) {
        content = content.replace(badSwitcherRegex, goodSwitcher);
    }

    // Add gtranslate-helper.js script reference if not present
    if (!content.includes('gtranslate-helper.js')) {
        content = content.replace(/<\/body>/, `    <script src="assets/js/gtranslate-helper.js"></script>\n</body>`);
    }

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated HTML: ${file}`);
    }
});

// Update CSS
const cssPath = path.join(dir, 'assets', 'css', 'styles.css');
let css = fs.readFileSync(cssPath, 'utf8');
const cssPattern = /\/\* Google Translate Neat UI \*\/[\s\S]*$/;
const newCss = `/* Hidden Google Elements & Original Neat UI */
#google_translate_element,
.goog-te-banner-frame,
.skiptranslate > iframe.goog-te-banner-frame,
.goog-tooltip,
.goog-tooltip:hover,
.goog-text-highlight,
.goog-text-highlight:hover,
#goog-gt-tt {
    display: none !important;
    visibility: hidden !important;
}
body {
    top: 0px !important;
}

.lang-switcher-container {
    display: flex;
    align-items: center;
    margin-right: 15px;
}
.lang-switcher {
    background: rgba(205, 127, 50, 0.1);
    color: var(--color-deep-green);
    border: 1px solid var(--color-bronze);
    padding: 0.3rem 0.6rem;
    border-radius: var(--radius-sm);
    font-family: inherit;
    font-size: 0.9rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
    outline: none;
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23cd7f32' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 0.5rem center;
    background-size: 1em;
    padding-right: 2rem;
}
.lang-switcher:hover, .lang-switcher:focus {
    background-color: var(--color-bronze);
    color: var(--color-white);
    background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
}
.lang-switcher option {
    color: var(--color-text-main);
    background: var(--color-white);
    font-weight: normal;
}
@media screen and (max-width: 768px) {
    .lang-switcher-container {
        margin: 10px 0;
        justify-content: center;
    }
}`;

if (cssPattern.test(css)) {
    css = css.replace(cssPattern, newCss);
    fs.writeFileSync(cssPath, css, 'utf8');
    console.log('Updated styles.css');
}
