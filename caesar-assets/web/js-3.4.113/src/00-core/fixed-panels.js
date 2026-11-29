Fixed = {};

Fixed.refresePlayerStateList = function() {
    if (!Caesar.DPlayer.PlayerState)
        return;
    $("#player_stat_bar ul").html("");
    for (var key in Caesar.DPlayer.PlayerState) {
        if (key !== "id_player") {

            if (parseInt(Caesar.DPlayer.PlayerState[key]) > Date.now() / 1000) {
                var stateInfo = Caesar.BaseData.PlayerStateData[key];
                if (!stateInfo || !stateInfo.image) continue;

                var list_i = `<li>
                                 <img src="${stateInfo.image}"/>
                                 <div class="duration stroke">${changeTimeFormat(Caesar.DPlayer.PlayerState[key] - (Date.now() / 1000))}</div>
                             </li> `;
                $("#player_stat_bar ul").append(list_i);
            }

        }

    }

    if (window.player && player.chat_panne > Date.now() / 1000) {
        var silanceState = Caesar.BaseData.PlayerStateData.silance;
        if (silanceState && silanceState.image) {
            var list_i = `<li>
                            <img src="${silanceState.image}"/>
                            <div class="duration stroke">${changeTimeFormat(player.chat_panne - (Date.now() / 1000))}</div>
                        </li> `;
            $("#player_stat_bar ul").append(list_i);
        }
    }

    if (Caesar.CurrentCity && Caesar.CurrentCity.City && Number(Caesar.CurrentCity.City.attack_cooldown_until) > Date.now() / 1000) {
        var cdRemaining = Math.max(0, Math.floor(Number(Caesar.CurrentCity.City.attack_cooldown_until) - (Date.now() / 1000)));
        var list_cd = `<li title="فترة تهدئة نقل المدينة: لا يمكن إرسال قوات للهجوم لمدة 24 ساعة من النقل">
                         <img src="images/items/item008.jpg"/>
                         <div class="duration stroke">${changeTimeFormat(cdRemaining)}</div>
                       </li> `;
        $("#player_stat_bar ul").append(list_cd);
    }

};

Fixed.getArmyAmountColor = function(amount) {
    return amount >= 1e5 ? "army-over-100k" : (amount >= 1e4 ? "army-over-10k" : (amount >= 1e3 ? "army-over-1k" : ""))
};





Fixed.refeshColorArmyHeroTrans = function() {
    army.rightTrade(Caesar.NextHero);
    Hero.refreshCurrentHeroArmy().done(function() {
        army.refreshArmy_leftTrade();
    });

};

Fixed.refreshPlayerNotif = function() {
    var green_msg = Number(PLAYER_NOTIF.msg_diff) + Number(PLAYER_NOTIF.msg_in);
    $("#green-msg-notif").html(green_msg > 0 ? green_msg : "");
    var red_msg = Number(PLAYER_NOTIF.msg_report) + Number(PLAYER_NOTIF.spy_report);
    $("#red-msg-notif").html(red_msg > 0 ? red_msg : "");
    var green_report = Number(PLAYER_NOTIF.hero_in_battel) + Number(PLAYER_NOTIF.hero_back) + Number(PLAYER_NOTIF.spy_task);
    $("#hero-not-in-city").html(green_report > 0 ? green_report : "");
    $("#hero-attacking").html(PLAYER_NOTIF.battel_number > 0 ? PLAYER_NOTIF.battel_number : "");

    Quest.refrehQuestNotif();
};

$(document).on("PlayerReady", "html", function() {

    Player_profile.getPlayerStateData().done(function(data) {
        Fixed.refreshPlayerNotif();
    });
    Player_profile.startNotificationPolling();

});
