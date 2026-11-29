'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const JS_ROOT_DIR = path.join(__dirname, '..', 'caesar-assets', 'web', 'js-3.4.113');
const SRC_DIR = path.join(JS_ROOT_DIR, 'src');
const CLIENT_BUNDLE_PATH = path.join(JS_ROOT_DIR, 'caesar-client.js');

/**
 * Ordered module manifest assembled into `caesar-client.js`.
 * Keep exact top-level execution order to preserve global bindings and inline hooks.
 */
const MODULE_FILES = [
    '00-core/i18n.js',
    '00-core/navbar.js',
    '00-core/namespaces.js',
    '01-engine/phaser-loader.js',
    '01-engine/phaser-scenes.js',
    '00-core/lbase-api.js',
    '00-core/preload-assets.js',
    '00-core/base-data.js',
    '04-world/world-unit-data.js',
    '00-core/utils.js',
    '00-core/box-mid.js',
    '03-city/player-profile.js',
    '04-world/province.js',
    '03-city/city-state.js',
    '03-city/city-floor.js',
    'vendor/screenfull.js',
    '00-core/alerts.js',
    '03-city/city-profile.js',
    '00-core/runtime-globals.js',
    '00-core/menu-bar.js',
    '03-city/timed-tasks.js',
    '03-city/building-requirements.js',
    '03-city/building-dialogs.js',
    '03-city/building-sovereignty.js',
    '03-city/building-upgrade.js',
    '04-world/army-helpers.js',
    '04-world/army-building.js',
    '04-world/hero-upgrade.js',
    '04-world/hero.js',
    '04-world/hero-army.js',
    '05-economy/items-use.js',
    '05-economy/items-handlers.js',
    '05-economy/items-boxes.js',
    '03-city/studies.js',
    '00-core/menu-list.js',
    '05-economy/exchange.js',
    '04-world/reports.js',
    '05-economy/dominance-and-itembox.js',
    '06-social/ranking.js',
    '02-realtime/ws-client.js',
    '02-realtime/ws-handlers.js',
    '04-world/world-units.js',
    '04-world/camp-db.js',
    '04-world/world-map-icons.js',
    '04-world/npc-armies.js',
    '04-world/world-unit-review.js',
    '01-engine/world-map.js',
    '04-world/battle.js',
    '06-social/guild.js',
    '06-social/guild-actions.js',
    '04-world/messages.js',
    '04-world/player-review-and-reports.js',
    '06-social/quests.js',
    '00-core/hud-and-fullscreen.js',
    '03-city/player-profile-edit.js',
    '06-social/private-chat.js',
    '00-core/fixed-panels.js',
    '05-economy/luck-wheel.js',
    '05-economy/market.js',
    '05-economy/favorite-coords.js',
    '03-city/palace-and-spy.js',
    '01-engine/city-animations.js',
    '04-world/equipment.js',
    '05-economy/trade-center.js',
    '03-city/jobs.js',
    '05-economy/dominance-harvest.js',
    '06-social/battlefield.js',
    '06-social/god-gate.js',
    '06-social/chat-and-announce.js',
    '06-social/contribute.js',
    '06-social/arena.js',
    '06-social/team.js',
    '00-core/ui-select.js'
];

/**
 * Recursively lists `.js` files under `dirPath` using POSIX relative paths.
 *
 * @param {string} [dirPath]
 * @param {string} [baseDir]
 * @returns {string[]}
 */
function listSourceJsFiles(dirPath = SRC_DIR, baseDir = SRC_DIR) {
    if (!fs.existsSync(dirPath)) {
        return [];
    }
    const entries = fs.readdirSync(dirPath, { withFileTypes: true })
        .sort((a, b) => a.name.localeCompare(b.name));
    const files = [];
    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);
        if (entry.isDirectory()) {
            files.push(...listSourceJsFiles(fullPath, baseDir));
        } else if (entry.isFile() && entry.name.endsWith('.js')) {
            files.push(path.relative(baseDir, fullPath).replace(/\\/g, '/'));
        }
    }
    return files;
}

/**
 * Strips trailing whitespace and collapses leading line indentation inside multi-line HTML
 * template literals without altering JS syntax, comments, strings, regexes, or JS line layout.
 *
 * @param {string} source
 * @returns {string}
 */
function compactHtmlTemplates(source) {
    let out = '';
    let state = 'code'; // code | sq | dq | lineComment | blockComment | regex | regexClass | tmpl
    let escaped = false;
    let braceDepth = 0;
    let lastSigToken = '';
    const tmplStack = [];

    function emit(str) {
        if (tmplStack.length > 0) {
            const top = tmplStack[tmplStack.length - 1];
            top.parts[top.parts.length - 1].text += str;
        } else {
            out += str;
        }
    }

    const len = source.length;
    for (let i = 0; i < len; i++) {
        const c = source[i];
        const next = source[i + 1];

        if (state === 'lineComment') {
            emit(c);
            if (c === '\n') state = 'code';
            continue;
        }
        if (state === 'blockComment') {
            emit(c);
            if (c === '*' && next === '/') {
                emit('/');
                state = 'code';
                i++;
            }
            continue;
        }
        if (state === 'sq') {
            emit(c);
            if (escaped) { escaped = false; continue; }
            if (c === '\\') { escaped = true; continue; }
            if (c === '\'' || c === '\n') {
                state = 'code';
                lastSigToken = 'STR';
            }
            continue;
        }
        if (state === 'dq') {
            emit(c);
            if (escaped) { escaped = false; continue; }
            if (c === '\\') { escaped = true; continue; }
            if (c === '"' || c === '\n') {
                state = 'code';
                lastSigToken = 'STR';
            }
            continue;
        }
        if (state === 'regex') {
            emit(c);
            if (escaped) { escaped = false; continue; }
            if (c === '\\') { escaped = true; continue; }
            if (c === '[') { state = 'regexClass'; continue; }
            if (c === '/' || c === '\n') {
                state = 'code';
                lastSigToken = 'REGEX';
            }
            continue;
        }
        if (state === 'regexClass') {
            emit(c);
            if (escaped) { escaped = false; continue; }
            if (c === '\\') { escaped = true; continue; }
            if (c === ']') { state = 'regex'; continue; }
            if (c === '\n') state = 'code';
            continue;
        }
        if (state === 'tmpl') {
            const top = tmplStack[tmplStack.length - 1];
            if (escaped) {
                emit(c);
                escaped = false;
                continue;
            }
            if (c === '\\') {
                emit(c);
                escaped = true;
                continue;
            }
            if (c === '`') {
                top.parts.push({ type: 'raw', text: '`' });
                const isHtmlTemplate = top.parts.some(
                    (part) => part.type === 'text' && part.text.includes('<')
                );
                let rendered = '';
                for (const part of top.parts) {
                    if (part.type === 'text' && isHtmlTemplate) {
                        rendered += part.text.replace(/\r?\n(?:[ \t]*\r?\n)*[ \t]*/g, '\n');
                    } else {
                        rendered += part.text;
                    }
                }
                tmplStack.pop();
                emit(rendered);
                state = 'code';
                lastSigToken = 'TMPL';
                continue;
            }
            if (c === '$' && next === '{') {
                top.parts.push({ type: 'expr', text: '${' });
                top.exprDepths.push(braceDepth);
                braceDepth++;
                state = 'code';
                lastSigToken = '{';
                i++;
                continue;
            }
            emit(c);
            continue;
        }

        // state === 'code'
        if (c === '/' && next === '/') {
            emit('//');
            state = 'lineComment';
            i++;
            continue;
        }
        if (c === '/' && next === '*') {
            emit('/*');
            state = 'blockComment';
            i++;
            continue;
        }
        if (c === '\'') {
            emit(c);
            state = 'sq';
            continue;
        }
        if (c === '"') {
            emit(c);
            state = 'dq';
            continue;
        }
        if (c === '`') {
            tmplStack.push({
                exprDepths: [],
                parts: [{ type: 'raw', text: '`' }, { type: 'text', text: '' }]
            });
            state = 'tmpl';
            continue;
        }
        if (c === '/') {
            const divPrev = ['ID', 'NUM', 'STR', ')', ']', '}', 'REGEX', 'TMPL', '++', '--'];
            if (!divPrev.includes(lastSigToken)) {
                emit(c);
                state = 'regex';
                continue;
            }
        }
        if (c === '{') {
            braceDepth++;
            emit(c);
            lastSigToken = '{';
            continue;
        }
        if (c === '}') {
            braceDepth--;
            const top = tmplStack[tmplStack.length - 1];
            if (top && top.exprDepths.length > 0 && braceDepth === top.exprDepths[top.exprDepths.length - 1]) {
                top.exprDepths.pop();
                emit('}');
                top.parts.push({ type: 'text', text: '' });
                state = 'tmpl';
                continue;
            }
            emit(c);
            lastSigToken = '}';
            continue;
        }
        if (c === '(' || c === '[' || c === ')' || c === ']') {
            emit(c);
            lastSigToken = c;
            continue;
        }
        if ((c === '+' && next === '+') || (c === '-' && next === '-')) {
            emit(c + next);
            lastSigToken = c + next;
            i++;
            continue;
        }
        if (/[a-zA-Z0-9_$]/.test(c)) {
            let j = i;
            while (j < len && /[a-zA-Z0-9_$]/.test(source[j])) j++;
            const word = source.slice(i, j);
            emit(word);
            i = j - 1;
            const kwList = ['return', 'typeof', 'void', 'delete', 'in', 'of', 'instanceof', 'new', 'case', 'throw', 'else', 'await', 'yield'];
            lastSigToken = kwList.includes(word) ? 'KW' : 'ID';
            continue;
        }
        if (!/\s/.test(c)) {
            lastSigToken = c;
        }
        emit(c);
    }

    return out.replace(/[ \t]+(?=\r?\n|$)/g, '');
}

/**
 * Concatenates ordered `src/` module files into the client bundle string.
 *
 * @param {{ write?: boolean, eol?: string, compact?: boolean }} [options]
 * @returns {string}
 */
function buildClientBundle(options = {}) {
    const { write = true, eol = os.EOL, compact = true } = options;
    const chunks = MODULE_FILES.map((relativePath) => {
        const modulePath = path.join(SRC_DIR, relativePath);
        const raw = fs.readFileSync(modulePath, 'utf8');
        const processed = compact ? compactHtmlTemplates(raw) : raw;
        const normalized = processed.replace(/\r?\n/g, eol);
        return normalized.endsWith(eol) ? normalized : `${normalized}${eol}`;
    });

    const bundle = chunks.join('');
    if (write) {
        fs.writeFileSync(CLIENT_BUNDLE_PATH, bundle, 'utf8');
    }
    return bundle;
}

if (require.main === module) {
    buildClientBundle({ write: true });
}

module.exports = {
    CLIENT_BUNDLE_PATH,
    SRC_DIR,
    MODULE_FILES,
    listSourceJsFiles,
    compactHtmlTemplates,
    buildClientBundle
};
