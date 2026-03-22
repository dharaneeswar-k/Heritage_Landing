const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'frontend');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const classHtml = `<div class="lang-switcher-container">
                <select id="languageSwitcher" class="lang-switcher">
                    <option value="en">🌐 English</option>
                    <option value="ta">🌐 தமிழ்</option>
                    <option value="hi">🌐 हिन्दी</option>
                    <option value="ml">🌐 മലയാളം</option>
                    <option value="kn">🌐 ಕನ್ನಡ</option>
                </select>
            </div>`;

const inlinePattern = /<select id="languageSwitcher"[\s\S]*?<\/select>/;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Remove inline switcher if this is index.html
    if (inlinePattern.test(content)) {
        content = content.replace(inlinePattern, classHtml.trim());
    } else if (content.includes('class="nav-links"')) {
        // Find <nav class="nav-links"> and inject after it
        content = content.replace(/<nav class="nav-links">/, `<nav class="nav-links">\n            ${classHtml}`);
    }

    // Ensure the i18n script is linked
    if (!content.includes('assets/js/i18n.js') && content.includes('</body>')) {
        content = content.replace(/<\/body>/, `    <script src="assets/js/i18n.js"></script>\n</body>`);
    } else if (!content.includes('assets/js/i18n.js')) {
        // Just append if no </body>
        content += `\n<script src="assets/js/i18n.js"></script>`;
    }

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Successfully updated ${file}`);
    } else {
        console.log(`Skipped ${file}`);
    }
});
