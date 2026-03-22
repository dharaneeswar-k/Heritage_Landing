const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'frontend');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    const target = `, layout: google.translate.TranslateElement.InlineLayout.SIMPLE`;
    if (content.includes(target)) {
        content = content.replace(target, '');
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated HTML: ${file}`);
    }
});
