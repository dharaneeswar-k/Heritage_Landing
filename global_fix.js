const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'frontend');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const cssInjection = `    <style>
        /* Force kill Google Translate banner and all related overhead */
        .goog-te-banner-frame, 
        .goog-te-banner-frame.skiptranslate,
        .goog-te-gadget-icon,
        .goog-te-menu-value img,
        .goog-te-menu-value span,
        #goog-gt-tt, 
        .goog-tooltip,
        .goog-tooltip:hover,
        .goog-text-highlight,
        .goog-te-balloon-frame,
        #\\3a 1\\.container,
        #\\3a 0\\.container,
        .skiptranslate {
            display: none !important;
            visibility: hidden !important;
            height: 0px !important;
            opacity: 0 !important;
        }
        /* Reveal our container even if .skiptranslate is hidden globally */
        .lang-switcher-container, .lang-switcher-container * {
            display: flex !important;
            visibility: visible !important;
            height: auto !important;
            opacity: 1 !important;
        }
        body { top: 0px !important; position: static !important; }
        html { margin-top: 0px !important; }
    </style>`;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Remove any previous injected style to avoid duplicates
    const oldStylePattern = /<style>\s*\/\* Force kill Google Translate banner[\s\S]*?<\/style>/g;
    content = content.replace(oldStylePattern, '');

    // Inject new CSS
    if (!content.includes('Force kill Google Translate banner')) {
        content = content.replace(/<\/head>/, `${cssInjection}\n</head>`);
    }

    // Clean up data-i18n attributes
    content = content.replace(/ data-i18n=".*?"/g, '');

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Successfully updated ${file}`);
    }
});
