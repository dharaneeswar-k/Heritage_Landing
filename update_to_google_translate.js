const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'frontend');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const oldSwitcherRegex = /<div class="lang-switcher-container">[\s\S]*?<\/div>/;

const newSwitcher = `<div class="lang-switcher-container">
                <div id="google_translate_element"></div>
            </div>`;

const oldScriptRegex1 = /<script src="assets\/js\/i18n\.js"><\/script>\n*/g;
const oldScriptRegex2 = /<script src="assets\/js\/i18n\.js"><\/script>/g;

const googleScripts = `<script type="text/javascript">
        function googleTranslateElementInit() {
            new google.translate.TranslateElement({pageLanguage: 'en', includedLanguages: 'en,ta,hi,ml,kn', layout: google.translate.TranslateElement.InlineLayout.SIMPLE}, 'google_translate_element');
        }
    </script>
    <script type="text/javascript" src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>`;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    if (oldSwitcherRegex.test(content)) {
        content = content.replace(oldSwitcherRegex, newSwitcher);
    }

    content = content.replace(oldScriptRegex1, '');
    content = content.replace(oldScriptRegex2, '');

    if (!content.includes('googleTranslateElementInit')) {
        content = content.replace(/<\/body>/, `${googleScripts}\n</body>`);
    }

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated HTML: ${file}`);
    }
});

const cssPath = path.join(dir, 'assets', 'css', 'styles.css');
let css = fs.readFileSync(cssPath, 'utf8');
const cssPattern = /\/\* Language Switcher UI \*\/[\s\S]*$/;
const newCss = `/* Google Translate Neat UI */
.lang-switcher-container {
    display: flex;
    align-items: center;
    margin-right: 15px;
}
.goog-te-gadget-simple {
    background-color: rgba(205, 127, 50, 0.1) !important;
    border: 1px solid var(--color-bronze) !important;
    border-radius: var(--radius-sm) !important;
    padding: 0.3rem 0.6rem !important;
    font-size: 0.9rem !important;
    font-weight: 700 !important;
    font-family: inherit !important;
    transition: all 0.3s ease;
}
.goog-te-gadget-simple:hover {
    background-color: var(--color-bronze) !important;
}
.goog-te-gadget-simple .goog-te-menu-value span {
    color: var(--color-deep-green) !important;
}
.goog-te-gadget-simple:hover .goog-te-menu-value span {
    color: var(--color-white) !important;
}
.goog-te-gadget-icon {
    display: none !important;
}
.goog-te-banner-frame {
    display: none !important;
}
body {
    top: 0px !important; 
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

try { fs.unlinkSync(path.join(dir, 'assets', 'js', 'i18n.js')); console.log('Deleted i18n.js'); } catch (e) { }
try { fs.unlinkSync(path.join(dir, 'assets', 'i18n', 'translations.json')); console.log('Deleted translations.json'); } catch (e) { }
