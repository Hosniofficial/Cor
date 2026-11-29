'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const {
    CLIENT_BUNDLE_PATH,
    SRC_DIR,
    MODULE_FILES,
    listSourceJsFiles,
    compactHtmlTemplates,
    buildClientBundle
} = require('../scripts/build-game-client');

function normalizeEol(text) {
    return text.replace(/\r\n/g, '\n');
}

test('client source manifest covers all src modules without duplicates', () => {
    const uniqueFiles = new Set(MODULE_FILES);
    assert.equal(uniqueFiles.size, MODULE_FILES.length, 'MODULE_FILES must not contain duplicates');

    for (const relPath of MODULE_FILES) {
        const fullPath = path.join(SRC_DIR, relPath);
        assert.ok(fs.existsSync(fullPath), `Missing source module: ${relPath}`);
    }

    const discovered = listSourceJsFiles(SRC_DIR);
    assert.deepEqual(
        [...uniqueFiles].sort(),
        discovered.sort(),
        'Every .js file under src/ must be registered in MODULE_FILES'
    );
});

test('every extracted client module parses cleanly on its own', () => {
    for (const relPath of MODULE_FILES) {
        const fullPath = path.join(SRC_DIR, relPath);
        const source = fs.readFileSync(fullPath, 'utf8');
        assert.doesNotThrow(
            () => new vm.Script(source, { filename: relPath }),
            `Module ${relPath} should be syntactically valid JavaScript`
        );
        assert.equal(
            /\b_0x[a-f0-9]+\b/.test(source),
            false,
            `Module ${relPath} should not contain obfuscated _0x identifiers`
        );
        assert.equal(
            /console\s*\.\s*log\s*\(|console\s*\[\s*['"]log['"]\s*\]\s*\(/.test(source),
            false,
            `Module ${relPath} should not contain debug console log calls`
        );
    }
});

test('caesar-client.js matches rebuilt output from src modules', () => {
    const diskBundle = normalizeEol(fs.readFileSync(CLIENT_BUNDLE_PATH, 'utf8'));
    const builtBundle = normalizeEol(buildClientBundle({ write: false }));

    assert.equal(diskBundle, builtBundle, 'caesar-client.js is out of sync with src/; run npm run build:game-client');
    assert.doesNotThrow(
        () => new vm.Script(diskBundle, { filename: 'caesar-client.js' }),
        'caesar-client.js should be syntactically valid JavaScript'
    );
});

test('compactHtmlTemplates strips HTML template indentation without altering JS strings or non-HTML templates', () => {
    const sample = [
        'const plain = `hello',
        '    world`;',
        'const html = `<div class="a">',
        '',
        '        <span>${items.map(x => `<b>',
        '            ${x}</b>`).join("")}</span>',
        '    </div>`;',
        'const keep = "  spaced  ";   '
    ].join('\n');

    const compacted = compactHtmlTemplates(sample);
    assert.equal(
        compacted,
        [
            'const plain = `hello',
            '    world`;',
            'const html = `<div class="a">',
            '<span>${items.map(x => `<b>',
            '${x}</b>`).join("")}</span>',
            '</div>`;',
            'const keep = "  spaced  ";'
        ].join('\n')
    );
});

