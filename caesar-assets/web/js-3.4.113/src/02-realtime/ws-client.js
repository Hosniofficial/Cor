var WS_utile = {};
var ws;
WS_utile.failsConTime = 0;
WS_utile.isAuthenticated = false;



WS_utile.onopen = function() {
    WS_utile.failsConTime = 0;
    WS_utile.isAuthenticated = false;
    ws.send(JSON.stringify({
        url: "Auth/Authenticate",
        data: {
            idPlayer: ID_PLAYER,
            authToken: Caesar.Config.AuthToken
        }
    }));
};

WS_utile.onAuthenticated = function() {
    if (!EXAMINE_PLAYER_MUTE) {
        ws.send(JSON.stringify({
            url: "Player/addPlayer",
            data: {
                idPlayer: ID_PLAYER
            }
        }));
    }

    Caesar.World.Map.getWorldCity().done(function() {
        Caesar.Team.getPlayerTeam();
    });
    Caesar.World.Map.getWorldCityColonized();
    Caesar.World.Map.getWorldFiredUnit();
    Caesar.World.MapBattel.getAllBattels();
};

WS_utile.onmessage = function(e) {

    if (!isJson(e.data)) {
        console.error("[WebSocket] Received a non-JSON message");
        return;
    }

    var data = JSON.parse(e.data);
    if (!data || typeof data.classPath !== "string") {
        console.error("[WebSocket] Received a message without classPath");
        return;
    }

    if (data.classPath === "Auth.Authenticated") {
        if (!data.data || data.data.state !== "ok") {
            console.error("[WebSocket] Authentication failed");
            ws.close(4003, "AUTHENTICATION_FAILED");
            return;
        }
        if (WS_utile.isAuthenticated) {
            return;
        }
        WS_utile.isAuthenticated = true;
        WS_utile.onAuthenticated();
        return;
    }

    if (!WS_utile.isAuthenticated) {
        console.error("[WebSocket] Received a message before authentication");
        ws.close(1008, "AUTHENTICATION_REQUIRED");
        return;
    }

    var classPath = data.classPath.split(".");
    var handler = Caesar.WsLib;
    for (var i = 0; i < classPath.length; i++) {
        if (!handler || !Object.prototype.hasOwnProperty.call(handler, classPath[i])) {
            console.error("[WebSocket] No handler registered for " + data.classPath);
            return;
        }
        handler = handler[classPath[i]];
    }

    if (typeof handler !== "function") {
        console.error("[WebSocket] Handler is not callable for " + data.classPath);
        return;
    }
    handler(data);

};

window.showAccountSessionEnded = function() {
    if (window.accountSessionNoticeShown) return;
    window.accountSessionNoticeShown = true;

    $("#over_lay_alert").remove();
    alert_box.confirmMessage("تم فتح الحساب من جهاز آخر، لذلك تم إنهاء جلستك.");
    $("#over_lay_alert .close-alert").remove();
    $("#closeAlertBoxButton").one("click.accountSessionEnded", function() {
        window.location.replace("/login.php?reason=account_replaced");
    });
};

WS_utile.onclose = function(event) {

    var sessionReplaced = event && event.code === 4001
        && event.reason === "ACCOUNT_LOGIN_ELSEWHERE";
    var authenticationFailed = event && event.code === 4003
        && event.reason === "AUTHENTICATION_FAILED";
    WS_utile.isAuthenticated = false;
    if (sessionReplaced) {
        window.showAccountSessionEnded();
        return;
    }

    alert_box.confirmMessage(authenticationFailed
        ? "تعذر التحقق من الجلسة، يرجى تسجيل الدخول مجدداً."
        : "انقطاع الاتصال");

    $(".close-alert").remove();
    $(".confim-btn").off("click");
    $(".confim-btn").click(function() {
        if (authenticationFailed) {
            var reason = "authentication_failed";
            window.location.href = "/login.php?reason=" + reason;
            window.location.replace("/login.php?reason=" + reason);
        } else {
            window.location.href = "http://localhost:8082/";
            window.location.replace("http://localhost:8082/");
        }
    });


};


WS_utile.connect = function() {

    WS_utile.isAuthenticated = false;
    ws = new WebSocket(`wss://${WS_HOST}:${WS_PORT}`);
    ws.onopen = WS_utile.onopen;
    ws.onmessage = WS_utile.onmessage;
    ws.onclose = WS_utile.onclose;
};

var battleWarSound = null;

function playBattleWarSound() {
    var soundToggle = document.getElementById("ToggelSound");
    if (soundToggle && soundToggle.getAttribute("data-state") === "off")
        return;
    if (!battleWarSound)
        battleWarSound = new Audio(`${BASE_ASSET_BATH}sounds/war_sound.mp3`);

    battleWarSound.currentTime = 0;
    var playResult = battleWarSound.play();
    if (playResult && typeof playResult.catch === "function") {
        playResult.catch(function(error) {
            console.error("Unable to play battle sound", error);
        });
    }
}

var WsBattel = {};

WsBattel.started = function(battel) {

    if (Number(battel.id_battel) < 0) {
        alert_box.failMessage("حدث خطأ");
        return;
    }

    var startedHero = Caesar.Hero.getHero(battel.idHero);
    if (startedHero && startedHero.Hero && Number.isFinite(Number(battel.heroPower))) {
        startedHero.Hero.power = Number(battel.heroPower);
        startedHero.Hero.power_ls = Number(battel.heroPowerLastSync) || Math.floor(Date.now() / 1000);
    }

    $(".close-alert").click();
    $(".close_dialog").click();

    Hero.heroAttackProc();
    PLAYER_NOTIF.battel_number = Number(PLAYER_NOTIF.battel_number) + 1;
    PLAYER_NOTIF.hero_in_battel = Number(PLAYER_NOTIF.hero_in_battel) + 1;
    Fixed.refreshPlayerNotif();

    var targetX = Number(battel.xCoord);
    var targetY = Number(battel.yCoord);
    var worldUnit = WorldUnit.getWorldUnit(targetX, targetY);
    if (worldUnit) {
        worldUnit.s = 1;
        Animation.fireWorldUnit(targetX, targetY);
    }
    playBattleWarSound();
    city_profile.refresh_hero_view();

    var world_unit = WorldUnit.getWorldUnit(battel_data.x_coord, battel_data.y_coord).entite;
    Matrial.takeNeedsForAttack(world_unit.t);

    if (!Caesar.Battel.Battels) {

        Caesar.Battel.Battels = [battel.Battel];

    } else {

        Caesar.Battel.Battels.push(battel.Battel);

    }



    for (var ii in battel.StartingPrice) {
        Matrial.takeFrom(battel.StartingPrice[ii].Item, battel.StartingPrice[ii].amount);
    }

};

WsBattel.effectedPlayer = function(battel) {

    var Unit = WorldUnit['getWorldUnit'](battel['Battel']['x_coord'], battel['Battel']['y_coord']);
    var Msg = "";
    if (WorldUnit['isArmyCapital'](Unit['ut'])) {
        alert_box['systemChatMessage'](`<p class="round-announce">بدأ <span class="red">  ${battel['Attacker']['PlayerName']} </span>بالهجوم على 
                 <span class="red">  ${Caesar['World']['UnitTypeData'][Unit['ut']]['Title']} </span> ${Extract['coordDirect'](battel['Battel']['x_coord'], battel['Battel']['y_coord'])}
                   التى تسيطر عليها القوات الخاصة بك!</p>`);
    } else {
        if (WorldUnit['isCity'](Unit['ut']))
            if (Caesar['City']['getCityByCoord'](Unit['x'], Unit['y']) != null) {
                Msg = `<div class="battel-f-ann">بدأ الملك  (<span class="red">${battel['Attacker']['PlayerName']}</span>) 
                         حملة (<span class="red"> ${Caesar['BaseData']['BattelTaskData'][battel['Battel']['task']]['Title']} </span>)  من المدينة                     
                         (<span class="span"> ${battel['Attacker']['CityName']}</span>
                         ${Extract['coordDirect'](battel['Battel']['x_city'], battel['Battel']['y_city'])}  على المدينة 
                          ('<span class="red">${ battel['Defender']['CityName']}</span> ${ Extract['coordDirect'](battel['Battel']['x_coord'], battel['Battel']['y_coord'])})
                         التابعة لك.</div>`;
                Chat['append'](Msg);
                Fixed['refreshPlayerNotif']();
                city_profile['afterBattelFinish']();
                playerBattels();
            } else {
                Msg = `<div class="guild_msg">بدأ الملك 
                        (<span class="red">${battel['Attacker']['PlayerName']}</span>) حملة 
                        (<span class="red">${Caesar['BaseData']['BattelTaskData'][battel['Battel']['task']]['Title']}</span>)
                         من المدينة (<span class="span">  ${battel['Attacker']['CityName']} </span> ${Extract['coordDirect'](battel['Battel']['x_city'], battel['Battel']['y_city'])})
                         على المدينة (<span class="red"> ${battel['Defender']['CityName']}  </span>   ${Extract['coordDirect'](battel['Battel']['x_coord'], battel['Battel']['y_coord'])})
                         التابعة للملك <span class="red"> ${battel['Defender']['PlayerName']} </span>. 
                      </div>`;
                Chat['append'](Msg);
            }
    }


};



var completedBattleNotifications = {};
WsBattel.ended = function(data) {
    if (!data || !data.Battel || !data.Battel.id_battel) {
        console.error("[WebSocket] Invalid battle completion payload", data);
        return;
    }
    var battleId = String(data.Battel.id_battel);
    if (completedBattleNotifications[battleId]) return;
    completedBattleNotifications[battleId] = true;
    data.Player = data.Player || {};
    data.Player.Honor = Number(data.Player.Honor) || 0;
    data.ItemPrize = Array.isArray(data.ItemPrize) ? data.ItemPrize : [];

    for (var iii = 0; iii < Caesar.Battel.Battels.length; iii++) {

        if (Number(Caesar.Battel.Battels[iii].id_battel) === Number(data.Battel.id_battel)) {
            Caesar.Battel.Battels.splice(iii, 1);
            break;
        }

    }

    $("#dialg_box[type=reports] .left-nav .selected").click();

    city_profile.afterBattelFinish(data);

    Battel.afterFininsh(data);

    PLAYER_NOTIF.msg_report = Number(PLAYER_NOTIF.msg_report) + 1;
    PLAYER_NOTIF.battel_number = Math.max(0, (Number(PLAYER_NOTIF.battel_number) || 0) - 1);
    Fixed.refreshPlayerNotif();


};


WsBattel.cityIsOnFire = function(data) {

    alert_box.failMessage(`يبدأ الآن الهجوم على المدينة ${data.city_name}(${data.x_to},${data.y_to})  من [${data.x_from},${data.y_from}]`);
    alert_box.systemChatMessage(`يبدأ الآن الهجوم على المدينة ${data.city_name}(${data.x_to},${data.y_to})  من [${data.x_from},${data.y_from}]`);
    // Crafty.audio.play("war_sound");
    PLAYER_NOTIF.battel_number = Number(PLAYER_NOTIF.battel_number) + 1;
    Fixed.refreshPlayerNotif();
    city_profile.afterBattelFinish();
    playerBattels();

};


WsBattel.helperList = function(data) {
    var enemyNames = [];
    var allayNames = [];

    if (Array.isArray(data && data.Joiners) || Array.isArray(data && data.Defender)) {
        (data.Joiners || []).forEach(function(member) {
            if (member && member.name) allayNames.push(escapeHtml(String(member.name)));
        });
        (data.Defender || []).forEach(function(member) {
            if (member && member.name) enemyNames.push(escapeHtml(String(member.name)));
        });
    } else if (Array.isArray(data && data.players)) {
        data.players.forEach(function(player) {
            var playerName = "";
            if (Array.isArray(data.playersName)) {
                data.playersName.forEach(function(p) {
                    if (p && Number(p.id_player) === Number(player.id_player)) {
                        playerName = String(p.name || "");
                    }
                });
            } else if (player && player.name) {
                playerName = String(player.name || "");
            }

            if (!player || Number(player.id_player) === Number(data.attacker)) {
                return;
            }
            var safePlayerName = escapeHtml(playerName);
            if (!safePlayerName) return;
            if (Number(player.side) === 1) {
                enemyNames.push(safePlayerName);
            } else if (Number(player.side) === 0) {
                allayNames.push(safePlayerName);
            }
        });
    }

    return {
        allaylist: allayNames.length > 0 ? `وذالك بمساعدة <span class="red">${allayNames.join(" , ")}</span>` : "",
        enemyList: enemyNames.length > 0 ? ` و معاونية <span class="red">${enemyNames.join(" , ")}</span>` : ""
    };
};



WsBattel.announceHonorGained = function(data) {

    var honor = 0;
    data.players.forEach(function(player) {
        if (Number(player.id_player) === Number(data.attacker)) {
            honor = player.prize.honor;
        }

    });

    return honor;

};

WsBattel.announceAttackerName = function(data) {

    var name = '';
    data.playersName.forEach(function(player) {

        if (Number(player.id_player) === Number(data.attacker)) {
            name = player.name;
        }

    });

    return name;
};

WsBattel.endedAnnounce = function(data) {


    var playerNames = this.helperList(data);

    var msg = `<div class="battel-f-ann">
                        قام <span class="red">${data.Attacker.name}</span> بهزيمة بطل النظام ${playerNames.enemyList} فى <span class="red">${Caesar.World.UnitTypeData[data.WorldUnit.t].Title}</span> مستوى <span class="red">${data.WorldUnit.l}</span>.
                        ${playerNames.allaylist},
                        وفى المقابل  حصل على  <span class="red">${Matrial.prizeToString(data.WinPrize)}</span> 
                        وايضا <span class="red">${data.honor}</span> شرف
                 </div>`;
    Chat.append(msg);

};


$(document).on("PlayerReady", "html", function() {
    WS_utile.connect();
});
