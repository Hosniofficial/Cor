'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadLBaseApiContext(ajaxImpl) {
    const source = fs.readFileSync(
        path.join(__dirname, '..', 'caesar-assets', 'web', 'js-3.4.113', 'src', '00-core', 'lbase-api.js'),
        'utf8'
    );
    const errors = [];
    const context = {
        API_URL: 'https://api.example.test',
        NODE_URL: 'https://ws.example.test:8080',
        Caesar: {
            LBase: {},
            Config: {
                idServer: 7,
                AuthToken: 'tok_abc'
            }
        },
        $: {
            ajax: ajaxImpl || (() => ({}))
        },
        window: { CAESAR_ENV: 'production' },
        alert_box: {
            failMessage(msg) {
                errors.push(msg);
            }
        },
        console: { error() {}, warn() {} }
    };
    vm.runInNewContext(source, context);
    return { context, errors };
}

test('Caesar.Api.buildUrl resolves PHP API_URL and NODE_URL paths cleanly', () => {
    const { context } = loadLBaseApiContext();
    const { Api } = context.Caesar;

    assert.equal(Api.buildUrl('/api/AArena/getRankList'), 'https://api.example.test/api/AArena/getRankList');
    assert.equal(Api.buildUrl('api/AArena/getArenaData', { node: true }), 'https://ws.example.test:8080/api/AArena/getArenaData');
    assert.equal(Api.buildUrl('https://cdn.example.test/direct.json'), 'https://cdn.example.test/direct.json');
});

test('Caesar.Api.request injects server and token and dispatches parsed JSON', () => {
    let capturedConfig = null;
    let parsedPayload = null;
    const { context, errors } = loadLBaseApiContext((cfg) => {
        capturedConfig = cfg;
        cfg.success(JSON.stringify({ state: 'ok', count: 3 }), 'success', {});
    });

    context.Caesar.Api.request({
        endpoint: 'api/AArenaChallange/getArenaData',
        node: true,
        data: { ArenaFor: 'Arena' },
        onJson(json) {
            parsedPayload = json;
        }
    });

    assert.equal(capturedConfig.url, 'https://ws.example.test:8080/api/AArenaChallange/getArenaData');
    assert.equal(capturedConfig.type, 'POST');
    assert.deepEqual(
        { ...capturedConfig.data },
        {
            ArenaFor: 'Arena',
            server: 7,
            token: 'tok_abc'
        }
    );
    assert.deepEqual(
        { ...parsedPayload },
        { state: 'ok', count: 3 }
    );
    assert.equal(errors.length, 0);
});

test('Caesar.Api.request reports invalid JSON via Caesar.LBase.Error and skips onJson', () => {
    let onJsonCalled = false;
    let onInvalidJsonCalled = false;
    const { context, errors } = loadLBaseApiContext((cfg) => {
        cfg.success('not-valid-json', 'success', {});
    });

    context.Caesar.Api.request({
        endpoint: '/api/test',
        onJson() {
            onJsonCalled = true;
        },
        onInvalidJson() {
            onInvalidJsonCalled = true;
        }
    });

    assert.equal(onJsonCalled, false);
    assert.equal(onInvalidJsonCalled, true);
    assert.equal(errors.length, 1);
});

test('Caesar.ArenaChallange delegates network calls through Caesar.Api and unifies fight handling', () => {
    const lbaseSource = fs.readFileSync(
        path.join(__dirname, '..', 'caesar-assets', 'web', 'js-3.4.113', 'src', '00-core', 'lbase-api.js'),
        'utf8'
    );
    const arenaSource = fs.readFileSync(
        path.join(__dirname, '..', 'caesar-assets', 'web', 'js-3.4.113', 'src', '06-social', 'arena.js'),
        'utf8'
    );

    const requests = [];
    const failMessages = [];
    const jqFactory = () => ({
        on() { return this; },
        off() { return this; },
        attr() { return undefined; },
        html() {},
        replaceWith() {}
    });
    jqFactory.ajax = (cfg) => {
        requests.push(cfg);
        if (cfg.url.includes('fightSomeTeam')) {
            cfg.success(JSON.stringify({ state: 'error_1' }), 'success', {});
        } else if (cfg.url.includes('getRankList')) {
            cfg.success(JSON.stringify([]), 'success', {});
        }
        return { done(cb) { if (typeof cb === 'function') cb(); return this; } };
    };

    const context = {
        document: {},
        API_URL: 'https://api.example.test',
        NODE_URL: 'https://ws.example.test:8080',
        Caesar: {
            LBase: {},
            Config: { idServer: 2, AuthToken: 'arena_tok' }
        },
        $: jqFactory,
        window: { CAESAR_ENV: 'production' },
        alert_box: {
            failMessage(msg) { failMessages.push(msg); },
            succesMessage() {}
        },
        console: { error() {}, warn() {} }
    };

    vm.runInNewContext(`${lbaseSource}\n${arenaSource}`, context);

    context.Caesar.ArenaChallange.ArenaRankingList(10);
    context.Caesar.ArenaChallange.startFight(
        'api/AArenaChallange/fightSomeTeam',
        { idTeamToFight: 44 },
        'لا يمكنك قتال فريق فى هذا المستوى'
    );

    assert.equal(requests.length, 2);
    assert.equal(requests[0].url, 'https://api.example.test/api/AArenaChallange/getRankList');
    assert.equal(requests[0].type, 'GET');
    assert.deepEqual({ ...requests[0].data }, { offset: 10, orderBy: 0, server: 2, token: 'arena_tok' });

    assert.equal(requests[1].url, 'https://ws.example.test:8080/api/AArenaChallange/fightSomeTeam');
    assert.equal(requests[1].type, 'POST');
    assert.deepEqual({ ...requests[1].data }, { idTeamToFight: 44, server: 2, token: 'arena_tok' });
    assert.deepEqual(failMessages, ['لا يمكنك قتال فريق فى هذا المستوى']);
});

test('deduplicated item and box handlers preserve endpoints, metal_7 item key, and gift handling', () => {
    const handlersSource = fs.readFileSync(
        path.join(__dirname, '..', 'caesar-assets', 'web', 'js-3.4.113', 'src', '05-economy', 'items-handlers.js'),
        'utf8'
    );
    const boxesSource = fs.readFileSync(
        path.join(__dirname, '..', 'caesar-assets', 'web', 'js-3.4.113', 'src', '05-economy', 'items-boxes.js'),
        'utf8'
    );

    const itemKeys = [
        'flag', 'player_name', 'flag_emblem', 'motiv_60', 'motiv_7', 'prot_pop', 'peace', 'a_play',
        'freedom_help', 'medical_moun', 'mediacl_statue', 'sparta_stab', 'qulinds_shaft', 'marmlo_helmet',
        'march_prot', 'random_move', 'certain_move', 'wheat_1', 'wheat_7', 'stone_1', 'stone_7', 'wood_1',
        'wood_7', 'metal_1', 'metal_7', 'coin_1', 'coin_7', 'gold_5', 'gold_1', 'gold_10', 'gold_25',
        'gold_75', 'gold_100', 'gold_500', 'gold_1000', 'arena_attempt_1', 'arena_attempt_5',
        'arena_attempt_10', 'arena_exp_1', 'arena_exp_5', 'arena_exp_10', 'arena_exp_25',
        'gift_box', 'wood_box', 'golden_box', 'beginner_back_1', 'beginner_back_10', 'army_box',
        'tagned_3p', 'tagned_8p', 'coin_a', 'metal_d', 'hidden_box', 'army_all_1', 'army_f_1000'
    ];

    const calls = [];
    const giftsShown = [];
    const givenItems = [];
    const context = {
        document: {},
        API_URL: 'https://api.example.test',
        NODE_URL: 'https://ws.example.test:8080',
        Caesar: {
            BaseData: { Items: Object.fromEntries(itemKeys.map((k) => [k, {}])) },
            CurrentCity: { City: { id_city: 9 } },
            City: { getCity: () => ({ City: {} }) },
            Config: { AuthToken: 'tok', idServer: 1 },
            LBase: { isJson: () => true, Error() {} },
            Item: {}
        },
        $: Object.assign(
            () => ({ on() { return this; }, attr() { return ''; }, click() {} }),
            {
                ajax: (cfg) => {
                    calls.push(cfg);
                    return { done() { return this; } };
                }
            }
        ),
        city_profile: { refresh_resource_view() {}, refresh_army_view() {} },
        Player_profile: { getPlayerStateData() {}, getPlayerBaseData() {} },
        showMatrialGiftList: (items) => giftsShown.push(items),
        Matrial: { givePlayer: (item, amount) => givenItems.push({ item, amount }) }
    };

    vm.runInNewContext(`${handlersSource}\n${boxesSource}`, context);
    context.Caesar.Item.useItemFunc();
    context.Caesar.Item.useItemBoxFunc();
    context.Caesar.Item.useArmyBackFunc();

    context.Caesar.BaseData.Items.metal_7.UseFunc(2);
    context.Caesar.BaseData.Items.beginner_back_10.UseFunc(1);
    context.Caesar.BaseData.Items.army_f_1000.UseFunc(3);

    assert.equal(calls[0].url, 'https://ws.example.test:8080/api/AItemUse/useMetal');
    assert.equal(calls[0].data.Item, 'metal_7');
    assert.equal(calls[0].data.amount, 2);

    assert.equal(calls[1].url, 'https://ws.example.test:8080/api/AItemBoxUse/useBeginnerPack');
    assert.equal(calls[1].data.Item, 'beginner_back_10');
    calls[1].success(JSON.stringify({ state: 'ok', Item: [{ Item: 'wood_a', amount: 4 }] }));
    assert.equal(giftsShown.length, 1);
    assert.deepEqual({ ...givenItems[0] }, { item: 'wood_a', amount: 4 });

    assert.equal(calls[2].url, 'https://ws.example.test:8080/api/AItemArmyPack/useArmyPackF1000');
    assert.equal(calls[2].data.Item, 'army_f_1000');
    assert.equal(calls[2].data.amount, 3);
});


