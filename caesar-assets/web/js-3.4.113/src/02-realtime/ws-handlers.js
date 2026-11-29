Caesar.WsLib.Chat = {};

Caesar.WsLib.Chat.scrollChat = function() {
    var chatArea = $("#msg-area");
    if (!chatArea.length || typeof chatArea.getNiceScroll !== "function") return;
    var scroll = chatArea.getNiceScroll(0);
    if (!scroll || !scroll.page || typeof scroll.getScrollTop !== "function" || typeof scroll.doScrollTop !== "function") return;
    if (scroll.page.maxh - scroll.getScrollTop() < 15) {
        setTimeout(function() {
            var contentSize = typeof scroll.getContentSize === "function" ? scroll.getContentSize() : null;
            if (contentSize) scroll.doScrollTop(contentSize.h, 0);
        }, 100);
    }
};

Caesar.WsLib.Chat.WorldMsg = function(data) {
    Chat.worldMessage(data);
    Caesar.WsLib.Chat.scrollChat();
};

Caesar.WsLib.Chat.GuildMsg = function(data) {
    Chat.guildMessage(data);
    Caesar.WsLib.Chat.scrollChat();
};


Caesar.WsLib.Chat.deleteMsg = function(data) {
    $(`#msg-area .msg-unit[data-id-msg=${data.idMsg}]`).animate({
        opacity: 0
    }, 800, function() {
        var msg = `قام ${data.DeletedBy}  بحذف رسالة اللاعب ${data.DeletedFor}`;
        $(this).html(`<div class='d-msg-replacement font-2'>${msg}</div>`);
        $(this).css({
            opacity: 1
        });
    });
    Caesar.WsLib.Chat.scrollChat();
};

Caesar.WsLib.Chat.banPlayer = function(data) {
    var msg = `<div class="msg-unit panne-msg font-2">قام ${data.p_name_panner} بحظر اللاعب ${data.p_name_panned} لمدة ${changeTimeFormat(data.duration)}</div>`;
    if (Number(data.idPlayerToPan) === Number(Caesar.DPlayer.Player.id_player)) {
        alert_box.confirmMessage("  لقد قام المراقب بحظرك من الشات  <br/>\n\
                                 دعم الشكاوى المحلي غير متاح حالياً.");
        Caesar.DPlayer.Player.chat_panne = Math.floor(Date.now() / 1000) + Number(data.duration);
        Fixed.refresePlayerStateList();
        Player_profile.refresh_player_data();
    }

    $("#msg-area").append(msg);
    Caesar.WsLib.Chat.scrollChat();
};



Caesar.WsLib.Chat.privateMsg = function(data) {
    data = Chat.normalizeMessage(data);
    showPrivateChatNotif(data.idFrom, data.fromName, data.playerFromAvatar);

    var chatRoom = $("#SMB-" + data.idFrom);
    var msg_container = `<div class="sender-msg">
                                        <div class="content"><span>[${escapeHtml(data.fromName)}]:</span> ${extractEmjoi(extractUrl(data.chatMsg))}</div>
                                    </div>`;
    chatRoom.append(msg_container);
    setTimeout(function() {
        chatRoom.getNiceScroll(0).doScrollTop(chatRoom.getNiceScroll(0).getContentSize().h, 0);
    }, 35);

};

Caesar.WsLib.Chat.NotOnline = function(msg) {
    alert_box['confirmMessage']('هذا اللاعب غير متصل الان');
}

Caesar.WsLib.Chat.SendFailed = function(data) {
    data = data && data.data && typeof data.data === "object" ? data.data : data;
    var messages = {
        invalid_message: "تعذر إرسال الرسالة. تحقق من النص وحاول مرة أخرى.",
        invalid_channel: "قناة المحادثة غير صالحة.",
        muted: "لا يمكنك إرسال رسائل العالم أثناء الحظر.",
        not_in_guild: "يجب أن تكون عضوًا في حلف لاستخدام محادثة الحلف."
    };
    alert_box['confirmMessage'](messages[data && data.reason] || "تعذر إرسال الرسالة.");
};


Caesar.WsLib.Chat.sendMsgImage = function(data) {

    var msg = `<div data-id-msg="${data.idFrom}-${data.idMsg}" 
                        class="msg-unit world_chat ${"user-group-"+data.userGroup}" 
                        data-id-player="${data.idFrom}" data-avatar="${data.playerAvatar}" 
                        data-name="${data.fromName}" data-user-group="${data.userGroup}">
                        <div class="msg-from">
                            [${data.fromName}]:
                        </div>
                        <div class="msg-body">
                            <P>
                              <img style="max-width: 100%;" src="${data.image}"/>
                            </P>
                        </div>
                    </div>`;
    $("#msg-area").append(msg);
    Caesar.WsLib.Chat.scrollChat();
};

Caesar.WsLib.Chat.QueenPrizeSent = function(data) {
    var payload = (data && data.data && data.xCoord === undefined) ? data.data : (data || {});
    var Unit = (typeof WorldUnit !== "undefined" && typeof WorldUnit.getWorldUnit === "function")
        ? WorldUnit.getWorldUnit(payload.xCoord, payload.yCoord)
        : null;
    var ut = Number((Unit && Unit.ut) || payload.unitType) || 0;
    var unitMeta = (Caesar.World && Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[ut]) || {};
    var unitTitle = escapeHtml(String(unitMeta.Title || "المملكة"));
    var msg = ` <div class="msg-unit battel-f-ann">
                    تم فوز حلفك بـ <span class="ann-red">&nbsp;${unitTitle}&nbsp;</span>  و حصلت على قائمة الهدايا (ستجد رسالة فى بريدك)
                </div>`;
    Player_profile.refreshPlayerNotif();
    Player_profile.refreshMatrialBox();
    Chat.append(msg);
};

Caesar.WsLib.Chat.PrizeSent = function(data) {
    var payload = (data && data.data && data.xCoord === undefined) ? data.data : (data || {});
    var Unit = (typeof WorldUnit !== "undefined" && typeof WorldUnit.getWorldUnit === "function")
        ? WorldUnit.getWorldUnit(payload.xCoord, payload.yCoord)
        : null;
    var ut = Number((Unit && Unit.ut) || payload.unitType) || 0;
    var unitMeta = (Caesar.World && Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[ut]) || {};
    var unitTitle = escapeHtml(String(unitMeta.Title || "المعلم"));
    var msg = ` <div class="msg-unit  battel-f-ann">
                    تم وصول جوائز الى صندوقك على قائمة الهدايا بعد الفوز على<span class="ann-red">&nbsp;${unitTitle}&nbsp;</span> (ستجد رسالة فى بريدك)
                </div>`;
    Player_profile.refreshPlayerNotif();
    Player_profile.refreshMatrialBox();
    Chat.append(msg);
};


Caesar.WsLib.Chat.PlayerTitleChanged = function(data) {

    var msg = ` <div class="msg-unit  battel-f-ann">حصل الملك <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> على لقب جديد !! </div>`;
    Chat.append(msg);
};

Caesar.WsLib.Chat.TitledPlayerOpen = function(data) {
    var msg = ` <div class="msg-unit  battel-f-ann"> ${data.Title} <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> متصل الأن!! </div>`;
    Chat.append(msg);
};

Caesar.WsLib.Battel = {};



Caesar.WsLib.Battel.battel = function(data) {

    if (data.task === "finish") {
        WsBattel.ended(data);
    } else if (data.task === "YOUR_CITY_FIRE") {
        WsBattel.cityIsOnFire(data);
    } else if (data.task === "aborted") {

        for (var iii = 0; iii < Caesar.Battel.Battels.length; iii++) {
            if (Number(Caesar.Battel.Battels[iii].id_battel) === Number(data.id_battel)) {
                Caesar.Battel.Battels.splice(iii, 1);
            }
        }

        $('#dialg_box[type="reports"] .left-nav .selected').click();
        PLAYER_NOTIF.battel_number = Math.max(0, Number(PLAYER_NOTIF.battel_number) - 1);
        Fixed.refreshPlayerNotif();
        alert_box.succesMessage("تم سحب الابطال من المعركة بنجاح");


    } else if (data.task === "aborted_fail") {
        alert_box.confirmMessage("لا يمكنك الانسحاب من المعركة لقد فات الاوان");
    } else if (data.task === "not_in_city") {
        alert_box.confirmMessage("البطل الحالى ليس فى المدينة");
    } else if (data.task === "no_more_lvls") {
        alert_box.confirmMessage("لا توجد مستويت اخرى للهجوم عليها");
    } else if (data.task === "locked_unit") {
        alert_box.confirmMessage("لا يمكنك الهجوم على وحدة مغلقة");
    } else if (data.task === "hero_cant_used") {
        alert_box.confirmMessage("لا يمكنك الهجوم بالبطل الحالى");
    } else if (data.task === "no_enough_mat") {
        alert_box.confirmMessage("لا توجد مواد كافية");
    }

};


Caesar.WsLib.Battel.Started = function(data) {
    WsBattel.started(data);
}

Caesar.WsLib.Battel.StartFailed = function(data) {
    if (data.state === "not_his_role") {
        alert_box.confirmMessage("لست الحلف المسيطر عليها");
    } else if (data.state === "guild_owns_target") {
        alert_box.confirmMessage("هدف المعركة تحت سيطرة حلفك بالفعل");
    } else if (data.state === "not_in_city") {
        alert_box.confirmMessage("البطل الحالى ليس فى المدينة");
    } else if (data.state === "no_more_lvls") {
        alert_box.confirmMessage("لا توجد مستويت اخرى للهجوم عليها");
    } else if (data.state === "locked_unit") {
        alert_box.confirmMessage("لا يمكنك الهجوم على وحدة مغلقة");
    } else if (data.state === "hero_cant_used") {
        alert_box.confirmMessage("لا يمكنك الهجوم بالبطل الحالى");
    } else if (data.state === "hero_not_enough_power") {
        alert_box.confirmMessage("لا توجد لياقة بدنية كافية للبطل");
    } else if (data.state === "no_enough_mat") {
        alert_box.confirmMessage("لا توجد مواد كافية");
    } else if (data.state === "hero_carry_no_army") {
        alert_box.confirmMessage("البطل لا يحمل اى قوات");
    } else if (data.state === "city_move_cooldown" || data.state === "error_city_move_cooldown") {
        alert_box.confirmMessage(data.msg || "لا يمكن إرسال أو استخدام القوات بعد تغيير موقع المدينة ولمدة 24 ساعة من وقت النقل");
    } else if (data.state === "in_attackable") {
        alert_box.confirmMessage("لا يمكنك الهجوم");
    } else if (data.state === "hero_count_over_plaze") {
        alert_box.confirmMessage("اكتملت سعة البلازا للأبطال الموجودين خارج المدينة");
    } else if (data.state === "not_in_guild" || data.state === "error_6") {
        alert_box.confirmMessage(data.msg || "يجب ان تكون عضو فى حلف لتتمكن من الهجوم");
    }
}



Caesar.WsLib.Battel.Finished = function(data) {

    WsBattel.ended(data);

}

Caesar.WsLib.Battel.ended = function(data) {
    WsBattel.ended(data);
};

Caesar.WsLib.Battel.startAnnounce = function(data) {
    WsBattel.effectedPlayer(data);
};



Caesar.WsLib.Battel.finishAnnounce = function(data) {
    WsBattel.endedAnnounce(data);
};

Caesar.WsLib.Battel.unitLastLvl = function(data) {

    PLAYER_NOTIF.battel_number -= 1;
    Fixed.refreshPlayerNotif();
    $("#dialg_box[type='reports'] .nav_bar .left-nav ul .selected").click();

};

Caesar.WsLib.Battel.Spy = {};

Caesar.WsLib.Battel.Spy.Notif = function(data) {

    PLAYER_NOTIF.spy_task -= 1;
    PLAYER_NOTIF.spy_report = Number(PLAYER_NOTIF.spy_report) + 1;
    Fixed.refreshPlayerNotif();
    Caesar.CurrentCity.City.spies = Number(Caesar.CurrentCity.City.spies) + Number(data.spy_num);
    city_profile.refresh_army_view();
    city_profile.afterBattelFinish();
    $("#dialg_box[type=reports] .selected[head_title=spy]").click();

};

Caesar.WsLib.Battel.garrisonFire = function(data) {

    Animation.fireWorldUnit(data.x_to, data.y_to);
    PLAYER_NOTIF.battel_number = Number(PLAYER_NOTIF.battel_number) + 1;
    Fixed.refreshPlayerNotif();
};



Caesar.WsLib.Battel.garrisonCityAdded = function(data) {

    Palace.getCityGarison().done(function() {

        if ($("#dialg_box .nav_bar .left-nav .selected").attr("head_title") === "city_garrison") {
            $("#palace_content").html(Palace.cityGarrison($("#city-garrison-list .tr:first-child").data("offset")));
        }
        var residencePanel = $(".building_residence_army");
        if (residencePanel.length) {
            var place = residencePanel.data("building-place");
            var offset = Number($("#plaza-residence-army-list .tr:first-child").data("offset")) || 0;
            residencePanel.replaceWith(Building.dialogBoxContent_forResidenceArmy(place, offset));
        }
        alert_box.systemChatMessage("تم استقبال حراس الى مدينتك");
    });
};
Caesar.WsLib.Guild = {};
Caesar.WsLib.Team = {};



Caesar.WsLib.Guild.GuildInvSent = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                تم إرسال دعوة إلى الملك <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span>
                 بواسطة الملك <span class="ann-red">&nbsp;${data.InvByName}&nbsp;</span> قائد حلف <span class="ann-red">&nbsp;${escapeHtml(data.GuildName)}&nbsp;</span>
                </div>`;
    Chat.append(msg);
    Guild.getGuildData();

};

Caesar.WsLib.Guild.PlayerInvRejected = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    تم رفض دعوة إنضمام اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> إلى حلف <span class="ann-red">&nbsp;${escapeHtml(data.GuildName)}&nbsp;</span> !
                </div>`;
    Chat.append(msg);
    Guild.getGuildData();
};


Caesar.WsLib.Guild.PlayerInvAccepted = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    تم قبول دعوة إنضمام اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> إلى حلف <span class="ann-red">&nbsp;${escapeHtml(data.GuildName)}&nbsp;</span> !
                </div>`;
    Chat.append(msg);
    Guild.getGuildData();
};


Caesar.WsLib.Guild.PlayerInvCanceled = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                تم إلغاء  دعوة  الملك <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span>
                 بواسطة الملك <span class="ann-red">&nbsp;${data.CancelledBy}&nbsp;</span> قائد حلف <span class="ann-red">&nbsp;${escapeHtml(data.GuildName)}&nbsp;</span>
                </div>`;
    Chat.append(msg);
    Guild.getGuildData();

};

Caesar.WsLib.Guild.joinReqSent = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    قام اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> بإرسال طلب إنضمام لحلف <span class="ann-red">&nbsp;${escapeHtml(data.GuildName)}&nbsp;</span>
                </div>`;
    Chat.append(msg);
    Guild.getGuildData();

};

Caesar.WsLib.Guild.joinReqCanceled = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    قام اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> بإلغاء طلب الإنضمام لحلف <span class="ann-red">&nbsp;${escapeHtml(data.GuildName)}&nbsp;</span>
                </div>`;
    Chat.append(msg);
    Guild.getGuildData();

};



Caesar.WsLib.Guild.joinReqAccepted = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    قام اللاعب <span class="ann-red">&nbsp;${data.AcceptBy}&nbsp;</span> بقبول طلب إنضمام <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> إلى حلف <span class="ann-red">&nbsp;${escapeHtml(data.GuildName)}&nbsp;</span>
                </div>`;
    Chat.append(msg);
    Guild.getGuildData();

};


Caesar.WsLib.Guild.joinReqRejected = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    قام اللاعب <span class="ann-red">&nbsp;${data.RejectedBy}&nbsp;</span> برفض طلب إنضمام <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> إلى حلف <span class="ann-red">&nbsp;${escapeHtml(data.GuildName)}&nbsp;</span>
                </div>`;
    Chat.append(msg);
    Guild.getGuildData();

};




Caesar.WsLib.Guild.announceRelation = function(data) {

    var relation_title = Caesar.BaseData.GuildRelationTitle;

    var msg = `تم تغير العلاقة بين حلف ${escapeHtml(data.GuildNameOne)} وحلف ${escapeHtml(data.GuildNameTwo)} الى -${relation_title[data.relation]}- بواسطة  ${data.PlayerName}`;
    alert_box.systemChatMessage(msg);
    if (Number(data.idGuildOne) === Number(Caesar.DPlayer.Player.id_guild) || Number(data.idGuildTwo) === Number(Caesar.DPlayer.Player.id_guild)) {
        Guild.getGuildData();
    }

};




Caesar.WsLib.Guild.msgSent = function(data) {

    PLAYER_NOTIF.msg_in = Number(PLAYER_NOTIF.msg_in) + 1;
    Fixed.refreshPlayerNotif();

};


Caesar.WsLib.Guild.PrizeSent = function(data) {
    var payload = (data && data.data && data.GuildName === undefined) ? data.data : (data || {});
    alert_box.systemChatMessage(`تم إرسال هدايا إلى جميع أعضاء حلف ${escapeHtml(String(payload.GuildName || "---"))} الأن !`);
};




Caesar.WsLib.Guild.GuildNameChanged = function(data) {

    var msg = `قام الملك <span class="ann-red">&nbsp;${escapeHtml(data.ChangeBy)}&nbsp;</span> بتغير إسم حلفه <span class="ann-red">&nbsp;(${escapeHtml(data.OldName)})&nbsp;</span> إلى <span class="ann-red">&nbsp;${escapeHtml(data.NewName)}&nbsp;</span> !`;
    alert_box.systemChatMessage(msg);
    if (!data.idGuild || Number(data.idGuild) === Number(Caesar.DPlayer.Player.id_guild)) {
        if (Caesar.DPlayer.Player) Caesar.DPlayer.Player.guild = data.NewName;
        if (Caesar.DPlayer.GuildData) Caesar.DPlayer.GuildData.name = data.NewName;
        if (Caesar.Guild.GuildData) Caesar.Guild.GuildData.name = data.NewName;
        if (typeof $("#player_guild span").text === "function") {
            $("#player_guild span").text(data.NewName);
        }
        if (typeof $("#A-A-P-guild").text === "function") {
            $("#A-A-P-guild").text(data.NewName);
        }
        if (typeof $(".guild-name-wrap h1").text === "function") {
            $(".guild-name-wrap h1").text(data.NewName);
        }
        Player_profile.refresh_view();
        Guild.getGuildData();
    }
}

Caesar.WsLib.Guild.DominanceAcquired = function(data) {
    var guildId = Number(data && data.id_guild);
    var playerGuildId = Number(Caesar.DPlayer && Caesar.DPlayer.Player && Caesar.DPlayer.Player.id_guild);
    var xCoord = Number(data && data.xCoord);
    var yCoord = Number(data && data.yCoord);
    var unitType = Number(data && data.unitType);

    if (!Number.isSafeInteger(guildId) || guildId <= 0
        || !Number.isInteger(xCoord) || !Number.isInteger(yCoord)
        || !Number.isInteger(unitType)) {
        console.error("[WebSocket] Invalid guild dominance notification", data);
        return;
    }

    if (guildId !== playerGuildId) return;

    var unitData = WorldUnit.getUnitData(unitType);
    var unitTitle = unitData && unitData.Title ? escapeHtml(unitData.Title) : "المعلم";
    var unitLevel = Number(data.unitLvl);
    unitLevel = Number.isFinite(unitLevel) ? Math.max(1, unitLevel) : 1;
    alert_box.systemChatMessage(
        `🏆 سيطر حلفك على ${unitTitle} مستوى ${getArabicNumbers(unitLevel)} عند [${getArabicNumbers(xCoord)}، ${getArabicNumbers(yCoord)}] وأصبح متاحًا له الحصاد اليومي.`
    );
};


Caesar.WsLib.Team.announceRelation = function(data) {

    var relation_title = Caesar.BaseData.GuildRelationTitle;

    var msg = `<div class="msg-unit team-ann">تم تغير العلاقة بين الفريق ${data.TeamNameOne} و الفريق ${data.TeamNameTwo} الى -${relation_title[data.relation]}- بواسطة  ${data.PlayerName}</div>`;
    alert_box.systemChatMessage(msg);
    if (!Caesar.Team.PlayerTeam.Team)
        return;

    if (Number(data.idTeamOne) === Number(Caesar.Team.PlayerTeam.Team.id_team))
        Caesar.Team.getPlayerTeam();
    if (Number(data.idTeamTwo) === Number(Caesar.Team.PlayerTeam.Team.id_team))
        Caesar.Team.getPlayerTeam();

};


Caesar.WsLib.Team.TeamInvSent = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                تم إرسال دعوة إلى الملك <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span>
                 بواسطة الملك <span class="ann-red">&nbsp;${data.InvByName}&nbsp;</span> قائد فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span> 
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam();

};

Caesar.WsLib.Team.TeamReqSent = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                تم إرسال طلب للإنضمام إلى فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span> من اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span>
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam();
};

Caesar.WsLib.Team.PlayerInvRejected = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    تم رفض دعوة إنضمام اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> إلى فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span> !
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam();
};


Caesar.WsLib.Team.PlayerAcceptInv = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    تم قبول دعوة إنضمام اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> إلى فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span> !
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam();
};

Caesar.WsLib.Team.playerTeamLeave = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    غادر اللاعب<span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span>  فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span> !
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam();
};

Caesar.WsLib.Team.TeamDisbanded = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    تم تفكيك فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span>!
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam();
};

Caesar.WsLib.Team.playerTeamResign = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    إستقال اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span>  من منصبة فى فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span> !
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam();
};

Caesar.WsLib.Team.TeamMemberFired = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                    تم طرد اللاعب <span class="ann-red">&nbsp;${data.FiredName}&nbsp;</span> من فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span>!
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam().done(function() {
        $("#TeamHeaderNavBar .selected").click();
    });
};

Caesar.WsLib.Team.TeamReqCanceled = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                   تم ألغاء طلب أنضمام اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> إلى فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span>! 
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam();
};


Caesar.WsLib.Team.TeamReqAccepted = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                   تم قبول طلب أنضمام اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> إلى فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span>! 
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam();
};


Caesar.WsLib.Team.TeamReqRejected = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                   تم رفض طلب أنضمام اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> إلى فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span>! 
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam();
};

Caesar.WsLib.Team.TeamInvCanceled = function(data) {

    var msg = ` <div class="msg-unit team-ann">
                   تم إلغاء دعوة أنضمام اللاعب <span class="ann-red">&nbsp;${data.PlayerName}&nbsp;</span> إلى فريق <span class="ann-red">&nbsp;${data.TeamName}&nbsp;</span>! 
                </div>`;
    Chat.append(msg);
    Caesar.Team.getPlayerTeam();
};
Caesar.WsLib.Mail = {};


Caesar.WsLib.Mail.sentTo = function(data) {
    PLAYER_NOTIF.msg_in = Number(PLAYER_NOTIF.msg_in) + 1;
    Fixed.refreshPlayerNotif();
    if (typeof refreshMsg === "function") {
        refreshMsg(function() {
            if ($("#dialg_box").length && $(".right-content-footer[msg_for='msg_income']").length) {
                var offset = Number($(".for_msg .tr:first").attr("db_offset")) || 0;
                message.dialogBoxcontent_msgIncome(offset);
            }
        });
    }
};

Caesar.WsLib.Mail.someOneSpy = function(data) {
    PLAYER_NOTIF.spy_report = Number(PLAYER_NOTIF.spy_report) + 1;
    Fixed.refreshPlayerNotif();
    city_profile.afterBattelFinish();
};
Caesar.WsLib.Hero = {};

Caesar.WsLib.Hero.Power = {};

Caesar.WsLib.Hero.Power.Added = function(data) {

    for (var iii in data.Heros) {
        if (Caesar.Hero.getHero(data.Heros[iii].idHero))
            if (Caesar.Hero.getHero(data.Heros[iii].idHero).Hero)
                Caesar.Hero.getHero(data.Heros[iii].idHero).Hero.power = data.Heros[iii].power;

        if (Number(Caesar.CurrentHero.Hero.id_hero) === Number(data.Heros[iii].idHero)) {
            if ($("#dialg_box[type=hero]").length > 0) {
                $("#dialg_box .middle-content").replaceWith(army.middle_content(Caesar.CurrentHero));
            }
        }
    }

};


Caesar.WsLib.Hero.Back = function(data) {

    var HeroName = '';
    var CityName = 'المدينة';
    var Hero = Caesar.Hero.getHero(data['idHero']);
    var City = Caesar['City']['getCityByCoord'](data['xTo'], data['yTo']);

    if (Hero && Hero['Hero'] && Hero['Hero']['name'])
        HeroName = Hero['Hero']['name'];
    if (City && City['City'] && City['City']['name'])
        CityName = City['City']['name'];
    PLAYER_NOTIF['hero_in_battel'] = Math.max(0, (Number(PLAYER_NOTIF['hero_in_battel']) || 0) - 1);
    if (Hero && Hero['Hero'])
        Hero['Hero']['in_city'] = data['inCity'];
    else {
        Fixed['refreshPlayerNotif']();
        return;
    }
    if (Number(data['Task']) === Caesar['BaseData']['BattelTasks']['BATTEL_TASK_SUPPLY'] ||
        Number(data['Task']) === Caesar['BaseData']['BattelTasks']['BATTEL_TASK_SUPPORT'] ||
        data['task'] == Caesar['BaseData']['BattelTasks']['BATTEL_TASK_HERO_TRANS']) {
        var idCity = Number(Caesar['CurrentCity']['City']['id_city']);
        var CityC = Caesar['City']['getCityByCoord'](data['xTo'], data['yTo']);
        if (CityC && CityC['City']) {
            Caesar.City.getCityHero(CityC['City']['id_city']);
            Caesar.City.getCityHeroArmy(CityC['City']['id_city']);
            Caesar.City.getCityHeroMedal(CityC['City']['id_city']);
            Caesar.City.getCityHeroEquip(CityC['City']['id_city']);
            Caesar.City.getCityHero(idCity);
            Caesar.City.getCityHeroArmy(idCity);
            Caesar.City.getCityHeroMedal(idCity);
            Caesar.City.getCityHeroEquip(idCity);
        }

    }
    Fixed['refreshPlayerNotif']();
    city_profile['refresh_hero_view']();
    var Msg = ` عاد البطل   ${HeroName}   من   ${BATTAL_TASKS[data['Task']]['ar_title']}    [ ${data['xTo']}  ,  ${data['yTo']} ] الى المدينة   ${CityName}  `;
    if (Number(data['Task']) === BATTEL_TYPES_CONST['GARRISON'])
        (Msg = ' تم ارسال البطل ' + HeroName + '  بنجاح الى [' + data['xTo'] + ',' + data['yTo'] + '] لبدء عملية الامداد');
    alert_box['systemChatMessage'](Msg);

};
Caesar.WsLib.Player = {};

Caesar.WsLib.Player.someOneOppend = function() {

    alert_box.confirmMessage("هذا الحساب مفتوح فى  مكان اخر");
    $(".close-alert").remove();
    $(".confim-btn").off("click");
    $(".confim-btn").click(function() {
        window.location.href = "http://localhost:8082/";
        window.location.replace("http://localhost:8082/");
    });

};
Caesar.WsLib.ServerAnnounce = {};

Caesar.WsLib.ServerAnnounce.capitalUnLock = function(data) {

    var WorldUnit = data.WorldUnit;

    var msg = `<div class="msg-unit ann-red announce">تم فتح ${Caesar.World.UnitTypeData[WorldUnit.ut].Title} ${Extract.coordDirect(WorldUnit.x, WorldUnit.y)} وسيتم اغلاقها بعد ساعتين من الان للمساعدة اضغط <a class="safe-url" href="commingsoon.php" target="_blank">هنا </a></div>`;
    Chat.append(msg);
};



Caesar.WsLib.ServerAnnounce.capitalLock = function(data) {

    var playerName = "---";

    if (data.Player)
        playerName = data.Player.name || "----";

    var WorldUnit = data.WorldUnit;

    var msg = `<div class="msg-unit announce user-group-5">تم اغلاق ${Caesar.World.UnitTypeData[WorldUnit.ut].Title} ${Extract.coordDirect(WorldUnit.x, WorldUnit.y)} و كان الفوز بالمركز الاول من  نصيب&nbsp;<span class="ann-red"> ${playerName} </span> </div>`;
    Chat.append(msg);
};




Caesar.WsLib.ServerAnnounce.QueenCityOpened = function(data) {

    var WorldUnit = data.WorldUnit;
    var msg = ` <div class="msg-unit battel-f-ann">تم فتح &nbsp;<span class="ann-red">${Caesar.World.UnitTypeData[WorldUnit.ut].Title}</span> ${Extract.coordDirect(WorldUnit.x, WorldUnit.y)} &nbsp;
                </div>`;
    Chat.append(msg);
};

Caesar.WsLib.ServerAnnounce.QueenCityClosed = function(data) {

    var WorldUnit = data.WorldUnit;
    var msg = ` <div class="msg-unit  battel-f-ann">تم إغلاق &nbsp;<span class="ann-red">${Caesar.World.UnitTypeData[WorldUnit.ut].Title}</span> ${Extract.coordDirect(WorldUnit.x, WorldUnit.y)} &nbsp;
                    وكان الفوز من نصيب حلف <span class="ann-red">&nbsp;${escapeHtml(data.WinnerGuild.GuildName || " ---")}&nbsp;</span>
                </div>`;
    Chat.append(msg);
};


Caesar.WsLib.ServerAnnounce.RepleCastleOpened = function(data) {

    var GuildAtt = "---";
    var GuildDef = "---";
    var WorldUnit = data.WorldUnit;

    if (data.GuildDef)
        var msg = ` <div class="msg-unit  battel-f-ann">
                    تم فتح 
                    <span class="ann-red">&nbsp;${Caesar.World.UnitTypeData[WorldUnit.ut].Title}&nbsp;</span>
                     للإستقبال معركة حلف <span class="ann-red">&nbsp;${escapeHtml(data.GuildAtt ? data.GuildAtt.GuildName : "----")} (هجوم)&nbsp;</span> ضد حلف <span class="ann-red">&nbsp;${escapeHtml(data.GuildDef ? data.GuildAtt.GuildName : "====")} (دفاع)&nbsp;</span> الأن!
                </div>`;
    else
        var msg = ` <div class="msg-unit announce battel-f-ann">تم فتح &nbsp;<span class="ann-red">${Caesar.World.UnitTypeData[WorldUnit.ut].Title}</span> ${Extract.coordDirect(WorldUnit.x, WorldUnit.y)} &nbsp;
                   </div>`;


    Chat.append(msg);
};





Caesar.WsLib.ServerAnnounce.RepleCastleClosed = function(data) {

    var WorldUnit = data.WorldUnit;
    var msg = ` <div class="msg-unit battel-f-ann">
    تم إغلاق <span class="ann-red">&nbsp;${Caesar.World.UnitTypeData[WorldUnit.ut].Title}&nbsp;</span> !
                </div>`;
    Chat.append(msg);
};


Caesar.WsLib.ServerAnnounce.Battel = {};

Caesar.WsLib.ServerAnnounce.Battel.Win = function(data) {
    var playerNames = WsBattel.helperList(data);
    var attackerName = escapeHtml(String((data && data.Attacker && data.Attacker.name) || ""));
    var worldUnit = (data && data.WorldUnit) || {};
    var ut = Number(worldUnit.ut !== undefined ? worldUnit.ut : worldUnit.t) || 0;
    var lvl = Number(worldUnit.l) || 1;
    var unitMeta = (Caesar.World && Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[ut]) || {};
    var unitTitle = escapeHtml(String(unitMeta.Title || "المعلم"));
    var prizeText = (typeof Matrial !== "undefined" && typeof Matrial.prizeToString === "function")
        ? Matrial.prizeToString((data && data.WinPrize) || [])
        : "";
    var honor = Number(data && (data.honor !== undefined ? data.honor : data.Honor)) || 0;
    var allySection = playerNames.allaylist ? ` ${playerNames.allaylist}` : "";
    var rewardSection = prizeText
        ? `وفى المقابل حصل على <span class="red">${prizeText}</span> وايضا <span class="red">${honor}</span> شرف`
        : `وحصل على <span class="red">${honor}</span> شرف`;

    var msg = `<div class="battel-f-ann">
                        قام <span class="red">${attackerName}</span> بهزيمة بطل النظام${playerNames.enemyList} فى <span class="red">${unitTitle}</span> مستوى <span class="red">${lvl}</span>.${allySection} ${rewardSection}
                 </div>`;
    Chat.append(msg);
};

Caesar.WsLib.ServerAnnounce.Battel.GuildWin = function(data) {
    var Unit = (typeof WorldUnit !== "undefined" && typeof WorldUnit.getWorldUnit === "function")
        ? WorldUnit.getWorldUnit(data.xCoord, data.yCoord)
        : null;
    var ut = Number((Unit && Unit.ut) || (data && data.unitType)) || 0;
    var unitMeta = (Caesar.World && Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[ut]) || {};
    var unitTitle = escapeHtml(String(unitMeta.Title || "المعلم"));
    var ux = Unit && Number.isFinite(Number(Unit.x)) ? Unit.x : Number(data && data.xCoord);
    var uy = Unit && Number.isFinite(Number(Unit.y)) ? Unit.y : Number(data && data.yCoord);
    var guildName = escapeHtml(String((data && data.GuildName) || "---"));
    var playerName = escapeHtml(String((data && data.PlayerName) || ""));

    var msg = `<div class="battel-f-ann">نجح حلف <span class="red">${guildName}</span> بقيادة <span class="red">${playerName}</span> بالسيطرة على ${unitTitle} ${Extract.coordDirect(ux, uy)}</div>`;
    Chat.append(msg);
};

Caesar.WsLib.ServerAnnounce.Battel.Started = function(data) {
    var Unit = (typeof WorldUnit !== "undefined" && typeof WorldUnit.getWorldUnit === "function")
        ? WorldUnit.getWorldUnit(data.xCoord, data.yCoord)
        : null;
    var ut = Number((Unit && Unit.ut) || (data && data.unitType)) || 0;
    var unitMeta = (Caesar.World && Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[ut]) || {};
    var unitTitle = escapeHtml(String(unitMeta.Title || "المعلم"));
    var ux = Unit && Number.isFinite(Number(Unit.x)) ? Unit.x : Number(data && data.xCoord);
    var uy = Unit && Number.isFinite(Number(Unit.y)) ? Unit.y : Number(data && data.yCoord);

    var msg = `<div class="battel-f-ann">بداء حلف <span class="red">${escapeHtml(String((data && data.GuildName) || "---"))}</span> بقيادة <span class="red">${escapeHtml(String((data && data.PlayerName) || ""))}</span> معركة ضد ${unitTitle} ${Extract.coordDirect(ux, uy)} الان</div>`;
    Chat.append(msg);
};


Caesar.WsLib.ServerAnnounce.CityColonized = function(data) {
    var Unit = (typeof WorldUnit !== "undefined" && typeof WorldUnit.getWorldUnit === "function")
        ? WorldUnit.getWorldUnit(data.xCoord, data.yCoord)
        : null;
    if (Unit) {
        Unit.CityColonizerFlag = data.CityColonizerFlag;
        Unit.CityColonized = true;
        Unit.ColonizerIdGuild = data.ColonizerIdGuild;
        Unit.ColonizerIdPlayer = data.ColonizerIdPlayer;
    }
    if (Caesar.World && Caesar.World.Map && typeof Caesar.World.Map.RefreshWorld === "function") {
        Caesar.World.Map.RefreshWorld();
    }
    var msg = `<div class="battel-f-ann">نجح الملك <span class="red">${escapeHtml(String((data && data.ColonizerName) || ""))}</span> فى استعمار المدينة <span class="red">${escapeHtml(String((data && data.CityColonizedName) || ""))}</span> ${Extract.coordDirect(data.xCoord, data.yCoord)} التابعة للملك <span class="red">${escapeHtml(String((data && data.ColonizedName) || ""))}</span> </div>`;
    Chat.append(msg);
};


Caesar.WsLib.ServerAnnounce.newMailSent = function(data) {
    var Msg = `<div class="msg-unit ann-red announce">تم وصول رسالة بريد من النظام</div>`;
    Chat['append'](Msg);
    PLAYER_NOTIF['msg_in']++;
    Fixed['refreshPlayerNotif']();
}

Caesar.WsLib.ServerAnnounce.NewServerAnnounce = function(data) {
    var Msg = `<div class="msg-unit announce server-announce-${data['AnnounceRank']}">[النظام]:  ${data['Announce']} </div>`;
    Chat['append'](Msg);
};


Caesar.WsLib.ServerAnnounce.ArenachallangeLvlUp = function(data) {
    var Msg = `<div class="battel-f-ann">تهانينا! تم ترقية ميدان الملك  
                (<span class="red"> ${data['Player']['PlayerName']}</span>)
              الى مستوى   (<span class="red">  ${(Number(data['ArenaData']['lvl']) + 1)}  </span>)  
                </div>'`;
    Chat['append'](Msg);
    if (Caesar['DPlayer']['Player']['id_player'] == data['Player']['id_player'])
        Caesar.ArenaChallange.getArenaData().done(function() {
            $('#SArenaField')['click']();
        });
};

Caesar.WsLib.ServerAnnounce.ArenachallangeTeamLvlUp = function(data) {
    var Msg = `<div class="battel-f-ann">تهانينا! تم ترقية ميدان الفريق  
                (<span class="red"> ${data.Team.TeamName}</span>)
              الى مستوى   (<span class="red">  ${(Number(data.ArenaData.lvl) + 1)}  </span>)  
                </div>'`;
    Chat.append(Msg);

    Caesar.ArenaChallange.getArenaData().done(function() {
        $('#SArenaField')['click']();
    });
};

Caesar.WsLib.ServerAnnounce.ArenachallangeGuildLvlUp = function(data) {
    var Msg = `<div class="battel-f-ann">تهانينا! تم ترقية ميدان حلف  
                (<span class="red"> ${escapeHtml(data.Guild.GuildName)}</span>)
              الى مستوى   (<span class="red">  ${(Number(data.ArenaData.lvl) + 1)}  </span>)  
                </div>'`;
    Chat.append(Msg);

    Caesar.ArenaChallange.getArenaData().done(function() {
        $('#SArenaField')['click']();
    });
};

Caesar.WsLib.ServerAnnounce.KingOfArenaChallange = function(data) {
    var Msg = `<div class="battel-f-ann">تهانينا! أصبح الملك   (<span class="red">  ${data['Player']['PlayerName']}  </span>)   ملك ميدان التحدى الاول!}</div>`;
    Chat.append(Msg);
    Caesar.ArenaChallange.getArenaData().done(function() {
        $('#SArenaField')['click']();
    });
};

Caesar.WsLib.ServerAnnounce.KingOfArenaTeamChallange = function(data) {
    var Msg = `<div class="battel-f-ann">تهانينا! أصبح الفريق   (<span class="red">  ${data.Team.TeamName}  </span>)   ملك ميدان تحدى الفرق الاول!}</div>`;
    Chat.append(Msg);
    Caesar.ArenaChallange.getArenaData().done(function() {
        $('#SArenaField')['click']();
    });
};


Caesar.WsLib.ServerAnnounce.KingOfArenaGuildChallange = function(data) {
    var Msg = `<div class="battel-f-ann">تهانينا! أصبح حلف   (<span class="red">  ${escapeHtml(data.Guild.GuildName)}  </span>)   ملك ميدان تحدى الأحلاف الاول!}</div>`;
    Chat.append(Msg);
    Caesar.ArenaChallange.getArenaData().done(function() {
        $('#SArenaField').click();
    });
};

Caesar.WsLib.ServerAnnounce.ArenaChallangeRoundEnd = function(data) {
    var Msg = `<div class="battel-f-ann">تم انهاء جولة ميدان التحدى و فاز الملك   (<span class="red">  ${data['PlayerName']}  </span>)   !</div>`;
    Chat['append'](Msg);
};
Caesar.WsLib.ServerAnnounce.ArenaChallangeTeamRoundEnd = function(data) {
    var Msg = `<div class="battel-f-ann">تم انهاء جولة ميدان التحدى و فاز الفريق   (<span class="red">  ${data['TeamName']}  </span>)   !</div>`;
    Chat['append'](Msg);
};
Caesar.WsLib.ServerAnnounce.ArenaChallangeGuildRoundEnd = function(data) {
    var Msg = `<div class="battel-f-ann">تم انهاء جولة ميدان التحدى و فاز الحلف   (<span class="red">  ${escapeHtml(data['GuildName'])}  </span>)   !</div>`;
    Chat['append'](Msg);
};

Caesar.WsLib.ServerAnnounce.SeaCityOppend = function(data) {
    var Msg = `<div class="battel-f-ann"> تم فتح قلاع   <span class="red">الغذاء </span> و <span class="red">الاخشاب </span>و  <span class="red"> الحديد</span> و <span class="red">الصخور</span>  وسيتم اغلاقها بعد <span class="red">ساعة</span> !</div>`;
    Chat['append'](Msg);
};

Caesar.WsLib.ServerAnnounce.SeaCityClosed = function(data) {
    var Msg = `<div class="battel-f-ann"> تم غلق قلاع <span class="red">الغذاء </span> و <span class="red">الاخشاب</span> و <span class="red">الحديد</span> و <span class="red">الصخور</span> !</div>`;
    Chat['append'](Msg);
};

Caesar.WsLib.ServerAnnounce.SeaCityCoinOppend = function(data) {
    var Msg = '<div class="battel-f-ann"> تم فتح قلاع <span class="red">عملات السسترسس </span>  وسيتم اغلاقها بعد <span class="red">ساعة</span> !</div>';
    Chat['append'](Msg);
};

Caesar.WsLib.ServerAnnounce.SeaCityCoinClosed = function(data) {
    var Msg = '<div class="battel-f-ann"> تم غلق قلاع <span class="red">عملات السسترسس </span>!</div>';
    Chat['append'](Msg);
};

Caesar.WsLib.ServerAnnounce.SeaCityGoldOppend = function(data) {
    var Msg = '<div class="battel-f-ann"> تم فتح قلاع <span class="red"> الذهب </span>  وسيتم اغلاقها بعد <span class="red">ساعة</span> !</div>';
    Chat['append'](Msg);
};

Caesar.WsLib.ServerAnnounce.SeaCityGoldClosed = function(data) {
    var Msg = '<div class="battel-f-ann"> تم غلق قلاع <span class="red"> الذهب </span>!</div>';
    Chat['append'](Msg);
};

Caesar.WsLib.City = {};
Caesar.WsLib.Market = {};

Caesar.WsLib.City.Pop = {}

Caesar.WsLib.City.Pop.Update = function(data) {

    Caesar.City.getCityBase(data.idCity);

};

Caesar.WsLib.City.Pop.UpdateLoy = function(data) {

    Caesar.City.getCityBase(data.idCity);

};

Caesar.WsLib.City.TributaryUpdated = function(data) {
    var cityId = Number(data.idCity);
    if (Caesar.DPlayer.City[cityId])
        Caesar.City.getCityBase(cityId);

    if (isCitySovereigntyTabActive())
        loadCitySovereignty();
};


Caesar.WsLib.City.WorldCity = function(data) {



};

Caesar.WsLib.Market.Trans = {};
Caesar.WsLib.Market.Buy = {};


Caesar.WsLib.Market.Trans.Arrived = function() {

    if ($("#transport-res-inner-nav .nav-title").length)
        Market.transportedResourcesList($("#transport-res-inner-nav .nav-title").attr("data-in-out"));

    PLAYER_NOTIF.msg_diff = Number(PLAYER_NOTIF.msg_diff) + 1;
    Fixed.refreshPlayerNotif();
    alert_box.succesMessage("تم وصول الموارد");
};


Caesar.WsLib.Market.Buy.TransmitDone = function() {
    $("#market-inner-nav .selected").click();
    PLAYER_NOTIF.msg_diff = Number(PLAYER_NOTIF.msg_diff) + 1;
    Fixed.refreshPlayerNotif();
    alert_box.succesMessage("تم وصول الموارد");
};
Caesar.WsLib.Base = {};

Caesar.WsLib.Base.CityResourcesUpdated = function(data) {
    var idCity = Number(data && data.idCity);
    var resources = data && data.resources;
    if (!Number.isSafeInteger(idCity) || idCity <= 0 || !resources || typeof resources !== "object") {
        console.error("[WebSocket] Invalid city resource update", data);
        return;
    }

    var cityEntry = Caesar.DPlayer && Caesar.DPlayer.City
        ? Caesar.DPlayer.City[idCity]
        : null;
    var currentCityId = Number(Caesar.CurrentCity && Caesar.CurrentCity.City
        ? Caesar.CurrentCity.City.id_city
        : 0);
    var isCurrentCity = currentCityId === idCity;
    if (!cityEntry && isCurrentCity) cityEntry = Caesar.CurrentCity;
    if (!cityEntry || !cityEntry.City) return;

    var updateCityResources = function(city) {
        if (!city || !city.City) return;
        ["food", "wood", "stone", "metal", "coin"].forEach(function(resource) {
            var amount = Number(resources[resource]);
            if (Number.isFinite(amount) && amount >= 0) city.City[resource] = amount;
        });
    };
    updateCityResources(cityEntry);
    if (isCurrentCity && cityEntry !== Caesar.CurrentCity) {
        updateCityResources(Caesar.CurrentCity);
    }
    if (isCurrentCity) city_profile.refresh_resource_view();
};


WS_utile.Reqs = {};
WS_utile.CurReqId = 0;
WS_utile.Ack = function(Req) {

    var Cu = WS_utile.CurReqId;
    Req.data.ReqId = Cu;
    ws.send(JSON.stringify({
        'url': Req.url,
        'data': Req.data
    }));

    WS_utile.Reqs[Cu] = {
        callBack: Req.callBack
    };

    WS_utile.CurReqId++;
};


Caesar.WsLib.Base.Ack = function(data) {
    if (!WS_utile.Reqs[data.ReqId])
        return;
    if ($.isFunction(WS_utile.Reqs[data.ReqId].callBack))
        WS_utile.Reqs[data.ReqId].callBack(data.Res);
};


Caesar.WsLib.Base.CrossReq = function(data) {

    if ($.isFunction(Caesar.WsLib.Base.CrossReqFun[data.url]))
        Caesar.WsLib.Base.CrossReqFun[data.url](data.Res);
}

Caesar.WsLib.Base.CrossReqFun = {};

Caesar.WsLib.Base.MakeCrossReq = function(url, Parm, ResFun) {

    Caesar.WsLib.Base.CrossReqFun[url] = ResFun;
    ws.send(
        JSON.stringify({
            url: url,
            data: Parm
        })
    );

};


Caesar.WsLib.Base.worldCity = function(data) {
    var Unit;

    for (var iii in data.City) {

        Unit = WorldUnit.getWorldUnit(data.City[iii].x, data.City[iii].y);
        if (!Unit)
            continue;


        Unit.idGuild = data.City[iii].ig;
        Unit.CityLvl = data.City[iii].l;
        Unit.idCity = data.City[iii].ic;
        Unit.idPlayer = data.City[iii].ip;
        if (typeof data.City[iii].fe !== "undefined")
            Unit.CityFlagExpiresAt = Number(data.City[iii].fe) || 0;
        else if (Unit.CityFlag !== data.City[iii].f)
            Unit.CityFlagExpiresAt = 0;
        Unit.CityFlag = data.City[iii].f;
        Unit.CityFlagTag = String(data.City[iii].ft || "");
        Unit.ut = Number(data.City[iii].l) + WUT_CITY_LVL_0;
        Unit.l = data.City[iii].l;
        Unit.t = Number(data.City[iii].l) + 17;
    }

};

Caesar.WsLib.Base.worldCityColonized = function(data) {
    var Unit;
    for (var previousIndex in WORLD_COLONIZED_UNITS) {
        var previousUnitIndex = WORLD_COLONIZED_UNITS[previousIndex];
        var previousUnit = Caesar.worldAllUnits[previousUnitIndex];
        if (previousUnit) {
            previousUnit.CityColonized = false;
            previousUnit.CityColonizerFlag = null;
            previousUnit.ColonizerIdGuild = null;
            previousUnit.ColonizerIdPlayer = null;
        }
    }

    var colonizedUnits = [];
    for (var iii in data.City) {

        Unit = WorldUnit.getWorldUnit(data.City[iii].x, data.City[iii].y);
        if (!Unit)
            continue;
        Unit.CityColonizerFlag = data.City[iii].city_flag;
        Unit.CityColonized = true;
        Unit.ColonizerIdGuild = data.City[iii].id_guild;
        Unit.ColonizerIdPlayer = data.City[iii].id_player;
        colonizedUnits.push(Number(data.City[iii].x) * 500 + Number(data.City[iii].y));
    }
    WORLD_COLONIZED_UNITS = colonizedUnits;
    Caesar.World.Map.RefreshWorld();

};

var WORLD_COLONIZED_UNITS = [];
Caesar.WsLib.Base.refreshWorldCityColonization = function(data) {
    var unitIndex = Number(data.xCoord) * 500 + Number(data.yCoord);
    var previousIndex = WORLD_COLONIZED_UNITS.indexOf(unitIndex);
    if (data.colonized === true && previousIndex === -1) {
        WORLD_COLONIZED_UNITS.push(unitIndex);
    } else if (data.colonized !== true && previousIndex !== -1) {
        WORLD_COLONIZED_UNITS.splice(previousIndex, 1);
    }

    var Unit = WorldUnit.getWorldUnit(data.xCoord, data.yCoord);
    if (Unit) {
        Unit.CityColonized = data.colonized === true;
        Unit.CityColonizerFlag = data.colonized ? data.city_flag : null;
        Unit.ColonizerIdGuild = data.colonized ? data.id_guild : null;
        Unit.ColonizerIdPlayer = data.colonized ? data.id_player : null;
        WorldUnit.refreshUnitView(data.xCoord, data.yCoord);
    }

    var cityId = Number(data.idCity);
    var playerId = Number(Caesar.DPlayer && Caesar.DPlayer.Player && Caesar.DPlayer.Player.id_player);
    if (data.colonized === true && Number(data.id_player) === playerId
        && Number.isSafeInteger(cityId) && cityId > 0) {
        Caesar.City.getCityBase(cityId).done(function() {
            var isCurrent = Caesar.CurrentCity && Caesar.CurrentCity.City
                && Number(Caesar.CurrentCity.City.id_city) === cityId;
            if (isCurrent) {
                if (typeof city_profile !== "undefined") {
                    if (typeof city_profile.refresh_resource_view === "function") city_profile.refresh_resource_view();
                    if (typeof city_profile.refresh_wild_view === "function") city_profile.refresh_wild_view();
                }
                if (typeof Animation !== "undefined" && typeof Animation.cityProductionRate === "function") {
                    Animation.cityProductionRate();
                }
            }

            Caesar.City.getCityBarray(cityId).fail(function(jqXHR) {
                console.error("Failed to refresh colonized city wildernesses", jqXHR.status, jqXHR.statusText);
            }).done(function() {
                if (isCurrent
                    && $("#dialg_box.for_building .left-nav .selected").attr("head_title") === "production") {
                    $(".box_content").html(Palace.productionReport());
                    $("#scroll-production-report").niceScroll(SCROLL_BAR_PROP);
                }
            });
        }).fail(function(jqXHR) {
            console.error("Failed to refresh production after wilderness colonization", jqXHR.status, jqXHR.statusText);
        });
    }
};


Caesar.WsLib.Base.refreshWorldCitiesForPlayers = function(data) {
    var Unit;

    Unit = WorldUnit.getWorldUnit(data.xCoord, data.yCoord);
    if (!Unit)
        return;
    Unit.idGuild = data.idGuild;
    Unit.CityLvl = data.CityLvl;
    Unit.idCity = data.idCity;
    Unit.idPlayer = data.idPlayer;
    if (typeof data.CityFlagExpiresAt !== "undefined")
        Unit.CityFlagExpiresAt = Number(data.CityFlagExpiresAt) || 0;
    else if (Unit.CityFlag !== data.CityFlag)
        Unit.CityFlagExpiresAt = 0;
    Unit.CityFlag = data.CityFlag;
    Unit.CityFlagTag = String(data.CityFlagTag || "");
    Unit.ut = Number(data.CityLvl) + WUT_CITY_LVL_0;
    Unit.l = Number(data.CityLvl);
    Unit.t = Number(data.CityLvl) + 17;
    var worldMap = Caesar.World && Caesar.World.Map;
    var worldScene = Caesar.GE && Caesar.GE.WorldScene;
    if (!worldMap || !worldScene || !worldScene.cameras || !worldScene.cameras.main)
        return;
    if (Unit.entite && typeof Unit.entite.destroy === "function")
        Unit.entite.destroy();
    worldMap.DeletUnit(data.xCoord, data.yCoord);
    worldMap.Scroll(true);
    worldMap.RefreshWorld();

};

Caesar.WsLib.Base.refreshCityFlag = function(data) {
    var Unit = WorldUnit.getWorldUnit(data.x, data.y);
    if (!Unit)
        return;
    Unit.CityFlag = data.f;
    Unit.CityFlagExpiresAt = Number(data.fe) || 0;
    Unit.CityFlagTag = String(data.tag || "");
    Caesar.World.Map.RefreshWorld();
};


Caesar['WsLib']['Base']['WorldFireUnit'] = function(data) {
    for (var previousIndex in WORLD_NUIT_ON_FIRE) {
        var previousUnitIndex = WORLD_NUIT_ON_FIRE[previousIndex];
        var previousUnit = Caesar.worldAllUnits[previousUnitIndex];
        if (previousUnit) {
            previousUnit.s = 0;
            if (previousUnit.UnitFire) {
                for (var fireIndex in previousUnit.UnitFire) {
                    previousUnit.UnitFire[fireIndex].destroy();
                }
                previousUnit.UnitFire = [];
            }
            if (previousUnit.entite && previousUnit.entite.data)
                previousUnit.entite.data.set("HasFire", false);
        }
    }

    var activeFires = [];
    for (var ii in data['Units']) {
        var unitIndex = Number(ii);
        if (!Number.isInteger(unitIndex) || unitIndex < 0 || unitIndex >= 250000)
            continue;
        var xCoord = Math.floor(unitIndex / 500);
        var yCoord = unitIndex % 500;
        var unit = WorldUnit.getWorldUnit(xCoord, yCoord);
        if (!unit)
            continue;
        unit.s = 1;
        activeFires.push(unitIndex);
    }
    WORLD_NUIT_ON_FIRE = activeFires;
    Caesar['World']['Map']['Scroll'](false);
    Caesar['World']['Map']['RefreshWorld']();
};

Caesar.WsLib.Base.refreshPlayerFlag = function(data) {
    if (!data || !data.idPlayer)
        return;
    var pId = Number(data.idPlayer);
    var newFlag = String(data.city_flag || "");
    if (Caesar.DPlayer && Caesar.DPlayer.Player && Number(Caesar.DPlayer.Player.id_player) === pId) {
        Caesar.DPlayer.Player.city_flag = newFlag;
        if (typeof refreshEditablePlayerProfileFlag === "function") {
            refreshEditablePlayerProfileFlag();
        }
    }
    if (Caesar.worldAllUnits) {
        for (var key in Caesar.worldAllUnits) {
            var u = Caesar.worldAllUnits[key];
            if (!u) continue;
            if (Number(u.idPlayer) === pId) {
                u.city_flag = newFlag;
            }
            if (Number(u.ColonizerIdPlayer) === pId) {
                u.CityColonizerFlag = newFlag;
            }
        }
    }
    if (Caesar.World && Caesar.World.Map && typeof Caesar.World.Map.RefreshWorld === "function") {
        Caesar.World.Map.RefreshWorld();
    }
};

Caesar['WsLib']['Base']['DailyRest'] = function() {
    alert_box['systemChatMessage']('تمت إعادة التعيين اليومية.');
};
Caesar.WsLib.Base.PrizeSent = function() {
    PLAYER_NOTIF.msg_diff = Number(PLAYER_NOTIF.msg_diff) + 1;
    Fixed.refreshPlayerNotif();
    Player_profile.refreshMatrialBox();
    alert_box['systemChatMessage']('وصلتك جوائز في صندوقك، افحص البريد.');
};
Caesar.WsLib.World = {};
Caesar.WsLib.World.Fire = {};
Caesar.WsLib.World.Battel = {};

Caesar.WsLib.World.ResetLvl = function(data) {
    for (var ii in Caesar['worldAllUnits']) {
        if (Caesar['worldAllUnits'][ii]['ut'] === 0) continue;
        if (Caesar['worldAllUnits'][ii]['ut'] < WUT_MONAWRAT) continue;
        if (!data['UnitList']['includes'](Caesar['worldAllUnits'][ii]['ut'])) continue;
        Caesar['worldAllUnits'][ii]['l'] = 1;
    }
    alert_box['systemChatMessage']('تمت إعادة التعيين.');
}



Caesar.WsLib.World.Battel.Started = function(data) {
    var world_unit = WorldUnit.getWorldUnit(data.xCoord, data.yCoord);
    if (world_unit) {
        world_unit.s = 1;
        Animation.fireWorldUnit(data.xCoord, data.yCoord);
    }
    playBattleWarSound();

    Caesar.World.MapBattel.newBattel(data);

}

Caesar.WsLib.World.Battel.ParticipantsUpdated = function(data) {
    const battleId = Number(data.id_battel);
    const battleKey = Caesar.World.MapBattel.getBattleKey(data);
    const mapBattle = Caesar.World.MapBattel.BattelList[battleKey];
    if (mapBattle) {
        mapBattle.attackNum = Number(data.attackNum) || 0;
        mapBattle.defenceNum = Number(data.defenceNum) || 0;
    }

    const battles = Caesar.Battel.Battels || [];
    for (const key in battles) {
        if (Number(battles[key].id_battel) === battleId) {
            battles[key].attackNum = Number(data.attackNum) || 0;
            battles[key].defenceNum = Number(data.defenceNum) || 0;
        }
    }

    const openBattleId = Number(
        $("#JOIN_ATTACK_SIDE").attr("data-id-battel")
        || $("#JOIN_DEFENCE_SIDE").attr("data-id-battel")
    );
    if (openBattleId === battleId) {
        $(".attack-side .joined-num").html(Number(data.attackNum) || 0);
        $(".defense-side .joined-num").html(Number(data.defenceNum) || 0);
    }
}

Caesar.WsLib.World.Battel.Ended = function(data) {
    var world_unit = WorldUnit.getWorldUnit(data.xCoord, data.yCoord);
    if (world_unit && !data.stillActive) {
        world_unit.s = 0;
        WorldUnit.refreshUnitView(data.xCoord, data.yCoord);
    }
    Caesar.World.MapBattel.removeBattel(data);

}

Caesar.WsLib.World.Fire.On = function(data) {
    var world_unit = WorldUnit.getWorldUnit(data.xCoord, data.yCoord);
    world_unit.s = 1;
    Animation.fireWorldUnit(data.xCoord, data.yCoord);

}

Caesar.WsLib.World.Fire.Off = function(data) {
    var Unit = WorldUnit['getWorldUnit'](data['xCoord'], data['yCoord']);
    Unit['s'] = 0;
    WorldUnit.refreshUnitView(data.xCoord, data.yCoord);
}

Caesar.WsLib.World.RefereshWorldUnit = function(data) {
    var WorldUnits = data['WorldUnits'];
    for (var ii in WorldUnits) {
        var Unit = Caesar['worldAllUnits'][WorldUnits[ii]['x'] * 500 + WorldUnits[ii]['y']];
        Unit['t'] = WorldUnits[ii]['t'];
        Unit['ut'] = WorldUnits[ii]['ut'];
        Unit['l'] = WorldUnits[ii]['l'];
        WorldUnit.refreshUnitView(WorldUnits[ii]['x'], WorldUnits[ii]['y']);
    }
    Caesar.World.Map.getWorldCityColonized();
    Caesar.World.Map.getWorldCity();
}

Caesar.WsLib.World.MarqueeBanner = function(data) {
    if (!data || typeof data.text !== "string" || !data.text.trim()) return;
    var banner = $("#live-world-banner");
    if (!banner.length) {
        banner = $('<div id="live-world-banner" role="status"></div>').css({
            position: "fixed",
            top: "0",
            left: "0",
            right: "0",
            zIndex: 100000,
            padding: "10px 16px",
            textAlign: "center",
            fontWeight: "bold",
            background: "rgba(20, 15, 10, 0.94)",
            borderBottom: "2px solid #dfba6b"
        }).appendTo("body");
    }
    banner.stop(true, true)
        .text(data.text)
        .css("color", /^#[0-9a-f]{6}$/i.test(data.color || "") ? data.color : "#dfba6b")
        .show();
    window.clearTimeout(banner.data("dismissTimer"));
    banner.data("dismissTimer", window.setTimeout(function() {
        banner.fadeOut(300);
    }, 15000));
};

Caesar.WsLib.World.LiveConfigUpdated = function(data) {
    if (!data || typeof data !== "object") return;
    LIVE_RESET_INTERVALS = {
        camp: Number(data.camp_reset_interval_hours) || 12,
        gang: Number(data.gang_reset_interval_hours) || 6,
        squad: Number(data.squad_reset_interval_hours) || 4
    };
};

Caesar.WsLib.World.LiveEventsUpdated = function(events) {
    if (!Array.isArray(events)) return;
    var banner = $("#live-event-countdown");
    if (!banner.length) {
        banner = $('<div id="live-event-countdown" role="status"></div>').css({
            position: "fixed",
            top: "48px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 99999,
            padding: "6px 12px",
            textAlign: "center",
            color: "#fff",
            background: "rgba(20, 15, 10, 0.9)",
            border: "1px solid #dfba6b",
            borderRadius: "4px"
        }).appendTo("body");
    }

    window.clearInterval(window.liveEventCountdownTimer);
    var eventTypes = {
        luxury_drop_boost: "زيادة جوائز الرفاهية",
        global_drop_boost: "زيادة الجوائز",
        speed_boost: "زيادة سرعة المسير",
        truce: "هدنة"
    };
    var activeEvents = events.filter(function(event) {
        return event && typeof event.title === "string" && Number(event.time_end) > 0;
    });
    if (!activeEvents.length) {
        banner.empty().hide();
        return;
    }

    var updateCountdown = function() {
        var now = Math.floor(Date.now() / 1000);
        activeEvents = activeEvents.filter(function(event) {
            return Number(event.time_end) > now;
        });
        if (!activeEvents.length) {
            banner.empty().hide();
            window.clearInterval(window.liveEventCountdownTimer);
            return;
        }

        var lines = activeEvents.map(function(event) {
            var remaining = Number(event.time_end) - now;
            var hours = Math.floor(remaining / 3600);
            var minutes = Math.floor((remaining % 3600) / 60);
            var seconds = remaining % 60;
            var label = eventTypes[event.event_type] || "فعالية";
            return event.title + " - " + label + " - متبقي " +
                String(hours).padStart(2, "0") + ":" +
                String(minutes).padStart(2, "0") + ":" +
                String(seconds).padStart(2, "0");
        });
        banner.empty();
        lines.forEach(function(line, index) {
            if (index) banner.append("<br>");
            $("<span></span>").text(line).appendTo(banner);
        });
        banner.show();
    };
    updateCountdown();
    window.liveEventCountdownTimer = window.setInterval(updateCountdown, 1000);
};

Caesar.WsLib.World.LvlChangedByGM = function(data) {

    var Unit = WorldUnit.getWorldUnit(data.xCoord, data.yCoord);
    Unit.l = data.lvlTo;
    var msg = `<div class="msg-unit ann-red announce">
        تم تعديل مستوى ${WorldUnit.getUnitData(Unit.ut).Title} ${Extract.coordDirect(data.xCoord, data.yCoord)} حتى يصبح المستوى الحالى ${data.lvlTo}
    </div>`;
    Chat.append(msg);

};


Caesar.WsLib.World.UnitLockedByGM = function(data) {

    var Unit = WorldUnit.getWorldUnit(data.xCoord, data.yCoord);
    Unit.lo = 1;
    var msg = `<div class="msg-unit ann-red announce">
        تم إغلاق ${WorldUnit.getUnitData(Unit.ut).Title} ${Extract.coordDirect(data.xCoord, data.yCoord)} 
    </div>`;
    Chat.append(msg);

};

Caesar.WsLib.World.UnitUnlockedByGM = function(data) {

    var Unit = WorldUnit.getWorldUnit(data.xCoord, data.yCoord);
    Unit.lo = 0;
    var msg = `<div class="msg-unit ann-red announce">
        تم فتح ${WorldUnit.getUnitData(Unit.ut).Title} ${Extract.coordDirect(data.xCoord, data.yCoord)} 
    </div>`;
    Chat.append(msg);

};

Caesar.WsLib.World.UnitRoundFinishedByGM = function(data) {

    var Unit = WorldUnit.getWorldUnit(data.xCoord, data.yCoord);
    var msg = `<div class="msg-unit ann-red announce">
        تم إنهاء الجولة الحالية لـ ${WorldUnit.getUnitData(Unit.ut).Title} ${Extract.coordDirect(data.xCoord, data.yCoord)} 
    </div>`;
    Chat.append(msg);

};

Caesar.WsLib.World.UnitRoundStartedByGM = function(data) {

    var Unit = WorldUnit.getWorldUnit(data.xCoord, data.yCoord);
    var msg = `<div class="msg-unit ann-red announce">
        تم بدء الجولة الحالية لـ ${WorldUnit.getUnitData(Unit.ut).Title} ${Extract.coordDirect(data.xCoord, data.yCoord)} 
    </div>`;
    Chat.append(msg);

};

Caesar.WsLib.World.UnitTypeLvlChange = function(data) {
    var Titles = [];
    for (var iii in data.UnitType) {

        Titles.push(WorldUnit.getUnitData(data.UnitType[iii]).Title)
    }

    var msg = `<div class="msg-unit ann-red announce"> تم تعديل مستوى جميع (${Titles.join(" - ")}) حتى يصبح المستوى الحالى ${data.lvlTo} !</div>`;
    Chat.append(msg);

};


Caesar.WsLib.World.newBarrColonized = function(data) {

    const Unit = WorldUnit.getWorldUnit(data.xCoord, data.yCoord);
    const UnitData = WorldUnit.getUnitData(Unit.ut);
    alert_box.systemChatMessage(`تم إضافة ${UnitData.Title} مستوى ${Unit.l}  ${Extract.coordDirect(data.xCoord, data.yCoord)} إلى مستعمراتك فى المدينة ${Caesar.City.getCity(data.idCity).City.name} بنجاح !`)
    Caesar.City.getCityBarray(data.idCity);
    WorldUnit.refreshUnitView(data.xCoord, data.yCoord);
};


