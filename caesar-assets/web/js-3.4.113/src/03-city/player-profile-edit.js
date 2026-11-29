function showEditablePlayerProfile() {
    var player = Caesar.DPlayer && Caesar.DPlayer.Player;
    if (!player || !Number.isSafeInteger(Number(player.id_player)) || Number(player.id_player) <= 0) {
        return;
    }

    $(".player-profile-overlay").remove();
    var avatarIndex = Number(player.avatar);
    if (!Number.isInteger(avatarIndex) || !Caesar.BaseData.HeroAvatar[avatarIndex]) {
        avatarIndex = 1;
    }

    var guild = Caesar.DPlayer.GuildData && Caesar.DPlayer.GuildData.name
        ? Caesar.DPlayer.GuildData.name
        : "----";
    var profile = `<div id="over_lay" class="player-profile-overlay">
                        <div id="select_from">
                            <div class="head_bar">
                                <img src="images/style/head_bar.png" class="banner">
                                <div class="title">ملف الملك</div>
                                <img class="close close_use_menu" src="images/btns/close_b.png">
                            </div>
                            <p style="clear: both"></p>
                            <div id="rank-review" class="player-review">
                                <div class="upper">
                                    <div class="left pull-L">
                                        <div class="player-avatar">
                                            <div id="change-avatar-left" class="left-btn pull-L" style="margin-left: 5px;margin-top: 13px;"></div>
                                            <img src="${Caesar.BaseData.HeroAvatar[avatarIndex]}" id="A-A-P-image" data-index="${avatarIndex}">
                                            <div id="change-avatar-right" class="right-btn pull-R" style="margin-right: 5px;margin-top: 13px;"></div>
                                        </div>
                                        <div id="confirm-player-new-img">
                                            <img src="images/btns/done.png" class="img-sml" alt="حفظ الصورة">
                                        </div>
                                    </div>
                                    <div class="right pull-R">
                                        <div class="th ellipsis">${Translate.Title.TH.League[UserLag.language]}</div>
                                        <div class="trow bg-btn-blu" id="A-A-P-guild">----</div>
                                        <div class="th ellipsis">${Translate.Title.TH.NobleRank[UserLag.language]}</div>
                                        <div class="trow bg-btn-blu" id="A-A-P-promotion">----</div>
                                        <div class="th ellipsis">${Translate.Title.TH.Ranking[UserLag.language]}</div>
                                        <div class="trow bg-btn-blu" id="A-A-P-rank">----</div>
                                    </div>
                                    <p style="clear: both"></p>
                                    <h1 class="player-name">
                                        <span id="A-A-P-name"></span>
                                        <img src="images/btns/edit.png" class="img-sml" id="edit-player-name-btn" alt="تعديل الاسم">
                                        <span class="player-profile-name-form" hidden>
                                            <input type="text" class="input" id="playe-new-name" maxlength="10" autocomplete="off">
                                            <button type="button" class="full-btn full-btn-1x" id="save-player-name-btn">حفظ الاسم</button>
                                        </span>
                                    </h1>
                                </div>
                                <div class="down">
                                    <div class="th ellipsis">${Translate.Title.TH.Info[UserLag.language]}</div>
                                    <div class="li" style="margin-top: 15px;">
                                        <div class="li-d pull-L bg-btn-blu">
                                            <div class="image pull-L">
                                                <img src="images/icons/prestige.png" alt="">
                                            </div>
                                            <div class="title pull-R" id="A-A-P-prestige">----</div>
                                        </div>
                                        <div class="li-d pull-R bg-btn-blu">
                                            <div class="image pull-L">
                                                <img src="images/icons/honor.png" alt="">
                                            </div>
                                            <div class="title pull-R" id="A-A-P-honor">----</div>
                                        </div>
                                    </div>
                                    <div class="li player-profile-flag-row">
                                        <div class="li-d pull-L bg-btn-blu">
                                            <img id="player-profile-flag-image" alt="" hidden>
                                            <span id="player-profile-flag-tag"></span>
                                        </div>
                                        <button type="button" class="full-btn full-btn-3x" id="profile-change-flag">تغيير العلم</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>`;
    $("body").append(profile);

    $("#A-A-P-name").text(player.name || "");
    $("#A-A-P-guild").text(guild);
    $("#A-A-P-prestige").text(getArabicNumbers(Number(player.prestige) || 0));
    $("#A-A-P-honor").text(getArabicNumbers(Number(player.honor) || 0));
    $("#A-A-P-rank").text(getArabicNumbers(Number(player.rank) || 0));
    $("#A-A-P-promotion").text(getPromotionTitle(player.porm));
    $("#playe-new-name").val(player.name || "");
    refreshEditablePlayerProfileFlag();
}

function refreshEditablePlayerProfileFlag() {
    var pFlag = Caesar.DPlayer && Caesar.DPlayer.Player && Caesar.DPlayer.Player.city_flag;
    var flagText = (pFlag && pFlag !== "0") ? pFlag : "لا يوجد";
    $("#player-profile-flag-image")
        .attr("src", "images/items/item025.jpg")
        .prop("hidden", false);
    $("#player-profile-flag-tag").text(flagText);
}

$(document).on("click", "#edit-player-name-btn", function() {
    $(".player-profile-name-form").prop("hidden", false);
    $("#playe-new-name").trigger("focus").select();
});

$(document).on("click", "#save-player-name-btn", function() {
    var newName = String($("#playe-new-name").val() || "").trim();
    if (newName.length < 3 || newName.length > 10) {
        alert_box.confirmMessage(newName.length < 3 ? "اسم الملك صغير" : "اسم الملك كبير");
        return;
    }
    if (newName === String(Caesar.DPlayer.Player.name || "")) {
        alert_box.confirmMessage("يجب أن يكون الاسم الجديد مختلفًا");
        return;
    }

    var itemKey = "change_name";
    var itemCount = Matrial.getPlayerAmount(itemKey);
    var itemData = Caesar.BaseData && Caesar.BaseData.Items && Caesar.BaseData.Items[itemKey];
    var itemName = (itemData && itemData.name) || "تغيير اسم الملك";

    if (itemCount <= 0) {
        alert_box.failMessage("لا تمتلك غرض " + itemName + " في صندوق المواد");
        return;
    }

    var confirmMsg = `تأكيد تغيير اسم الملك إلى (${newName}) واستعمال 1 من ${itemName} من صندوق المواد الخاص؟`;
    alert_box.confirmDialog(confirmMsg, function() {
        var button = $("#save-player-name-btn").prop("disabled", true);
        $.ajax({
            url: `${API_URL}/api/APlayer/changePlayerName`,
            type: "POST",
            data: {
                NewName: newName,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            }
        }).done(function(data) {
            button.prop("disabled", false);
            if (!Caesar.LBase.isJson(data)) {
                Caesar.LBase.Error(data);
                return;
            }
            var response = typeof data === "string" ? JSON.parse(data) : data;
            if (response.state === "ok") {
                Caesar.DPlayer.Player.name = response.name;
                $("#A-A-P-name").text(response.name);
                $(".avatar-name h1").text(response.name);
                $(".player-profile-name-form").prop("hidden", true);
                Matrial.takeFrom(itemKey, 1);
                if (typeof Player_profile !== "undefined" && typeof Player_profile.refreshMatrialBox === "function") {
                    Player_profile.refreshMatrialBox();
                }
                alert_box.succesMessage("تم تغيير الاسم واستخدام غرض " + itemName);
            } else if (response.state === "error_no_item") {
                alert_box.failMessage("لا تمتلك غرض " + itemName);
            } else if (response.state === "error_2") {
                alert_box.failMessage("يوجد لاعب يحمل نفس الاسم");
            } else if (response.state === "error_same_name") {
                alert_box.confirmMessage("يجب أن يكون الاسم الجديد مختلفًا");
            } else {
                alert_box.failMessage("تعذر تغيير اسم الملك");
            }
        }).fail(function(jqXHR, textStatus, errorThrown) {
            button.prop("disabled", false);
            console.error("Failed to change player name", jqXHR.status, jqXHR.statusText, textStatus, errorThrown);
            alert_box.failMessage("تعذر الاتصال بالخادم لتغيير الاسم");
        });
    });
});

/*
 * change player Avatar
 */

$(document).on("click", "#change-avatar-left", function() {

    var image_index = parseInt($("#A-A-P-image").attr("data-index"));

    if (Caesar.BaseData.HeroAvatar[image_index - 1]) {

        $("#A-A-P-image").attr("src", Caesar.BaseData.HeroAvatar[--image_index]);
        $("#A-A-P-image").attr("data-index", image_index);

    } else {

        $("#A-A-P-image").attr("src", Caesar.BaseData.HeroAvatar[Caesar.BaseData.HeroAvatar.length - 1]);
        $("#A-A-P-image").attr("data-index", Caesar.BaseData.HeroAvatar.length - 1);

    }

});


$(document).on("click", "#change-avatar-right", function() {

    var image_index = parseInt($("#A-A-P-image").attr("data-index"));

    if (Caesar.BaseData.HeroAvatar[image_index + 1]) {

        $("#A-A-P-image").attr("src", Caesar.BaseData.HeroAvatar[++image_index]);
        $("#A-A-P-image").attr("data-index", image_index);

    } else {

        $("#A-A-P-image").attr("src", Caesar.BaseData.HeroAvatar[0]);
        $("#A-A-P-image").attr("data-index", 0);

    }

});


/*   save new avatar  */

$(document).on("click", "#confirm-player-new-img", function() {
    var image_index = parseInt($("#A-A-P-image").attr("data-index"));
    if (image_index === parseInt(Caesar.DPlayer.Player.avatar)) {
        alert_box.confirmMessage("لتغير الصورة الشخصية عليك اختيار صورة اخرى");
        return;
    }

    var button = $(this).prop("disabled", true);
    $.ajax({
        url: `${API_URL}/api/APlayer/changePlayerAvatar`,
        type: "POST",
        data: {
            image_index: image_index,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        }
    }).done(function(data) {
        button.prop("disabled", false);
        if (!Caesar.LBase.isJson(data)) {
            Caesar.LBase.Error(data);
            return;
        }
        var response = typeof data === "string" ? JSON.parse(data) : data;
        if (response.state !== "ok") {
            alert_box.failMessage("تعذر تغيير الصورة الشخصية");
            return;
        }
        Caesar.DPlayer.Player.avatar = response.avatar;
        Player_profile.refresh_view();
        alert_box.succesMessage("تم تغيير الصورة الشخصية");
    }).fail(function(jqXHR, textStatus, errorThrown) {
        button.prop("disabled", false);
        console.error("Failed to change player avatar", jqXHR.status, jqXHR.statusText, textStatus, errorThrown);
        alert_box.failMessage("تعذر الاتصال بالخادم لتغيير الصورة");
    });
});

function promptChangePlayerFlag() {
    Player_profile.refreshMatrialBox().done(function() {
        var flagAmount = Matrial.getPlayerAmount("flag");
        if (flagAmount <= 0) {
            alert_box.confirmDialog(
                "لا تمتلك غرض (العلم) لتغيير علمك. هل تريد شراءه مقابل 20 من الذهب؟",
                function() {
                    if (Number(Caesar.DPlayer.Player.gold) < 20) {
                        alert_box.failMessage("لا تمتلك الذهب الكافي لشراء العلم");
                        return;
                    }
                    buyMatrial("flag").done(function() {
                        promptChangePlayerFlag();
                    });
                }
            );
            return;
        }

        var currentFlag = Caesar.DPlayer.Player.city_flag && Caesar.DPlayer.Player.city_flag !== '0'
            ? Caesar.DPlayer.Player.city_flag : "";
        alert_box.confirmWithInput(
            "اكتب اختصارًا من 3 أحرف ليظهر أعلى راية جميع مدنك والمدن المستعمرة:",
            '<input id="player-flag-tag-input" class="input" type="text" maxlength="3" autocomplete="off" value="' + currentFlag + '">',
            function() {
                var flagTag = String($("#player-flag-tag-input").val() || "").trim();
                if (!/^\p{L}{3}$/u.test(flagTag)) {
                    alert_box.failMessage("يجب أن يتكون العلم من 3 أحرف بالضبط");
                    return;
                }
                flagTag = flagTag.toLocaleUpperCase();

                $.ajax({
                    url: `${API_URL}/api/APlayer/changePlayerFlag`,
                    type: "POST",
                    data: {
                        flag: flagTag,
                        token: Caesar.Config.AuthToken,
                        server: Caesar.Config.idServer
                    }
                }).done(function(data) {
                    if (Caesar.LBase.isJson(data)) {
                        var response = JSON.parse(data);
                        if (response.state === "ok") {
                            Matrial.takeFrom("flag", 1);
                            Caesar.DPlayer.Player.city_flag = response.city_flag;
                            refreshEditablePlayerProfileFlag();
                            alert_box.succesMessage("تم تغيير علم الملك بنجاح");
                            if (typeof ws !== "undefined" && ws && ws.readyState === 1) {
                                ws.send(JSON.stringify({
                                    url: "Player/changePlayerFlag",
                                    data: { city_flag: response.city_flag }
                                }));
                            }
                            Caesar.World.Map.RefreshWorld();
                        } else if (response.state === "error_no_item") {
                            alert_box.failMessage("لا تمتلك غرض (العلم)");
                        } else if (response.state === "error_flag_length") {
                            alert_box.failMessage("يجب أن يتكون العلم من 3 أحرف");
                        } else {
                            alert_box.failMessage("تعذر تغيير العلم");
                        }
                    }
                }).fail(function() {
                    alert_box.failMessage("تعذر الاتصال بالخادم لتغيير العلم");
                });
            }
        );
    }).fail(function() {
        alert_box.failMessage("تعذر فحص صندوق المواد");
    });
}

$(document).on("click", "#profile-change-flag", function() {
    promptChangePlayerFlag();
});

$(document).on("click", ".player-flag-choice", function() {
    var item = String($(this).attr("data-item") || "");
    $(".player-profile-flag-picker").remove();
    $(".player-profile-overlay").show();
    Caesar.Item.useItemFunc();
    if (Caesar.BaseData.Items[item] && $.isFunction(Caesar.BaseData.Items[item].UseFunc)) {
        useMatrialBox(item);
        return;
    }
    alert_box.failMessage("تعذر استخدام هذا العلم");
});

$(document).on("click", ".player-profile-flag-picker .close_select_menu", function() {
    $(".player-profile-overlay").show();
});


/*
 * 
 * city profile add btns
 * 
 */
$(document).on("click", "#increase-city-loy", function() {

    var matrial = ["a_play"];
    BoxOfMatrialToUse(matrial, "increase-city-util");


});


$(document).on("click", "#increase-city-pop", function() {

    var matrial = ["prot_pop"];
    BoxOfMatrialToUse(matrial, "increase-city-util");

});


$(document).on("click", "#increase-city-coin", function() {

    var matrial = ["coin_1", "coin_7"];
    BoxOfMatrialToUse(matrial, "increase-city-util");

});


$(document).on("click", "#increase-city-food", function() {

    var matrial = ["wheat_1", "wheat_7"];
    BoxOfMatrialToUse(matrial, "increase-city-util");

});


$(document).on("click", "#increase-city-stone", function() {

    var matrial = ["stone_1", "stone_7"];
    BoxOfMatrialToUse(matrial, "increase-city-util");

});


$(document).on("click", "#increase-city-wood", function() {

    var matrial = ["wood_1", "wood_7"];
    BoxOfMatrialToUse(matrial, "increase-city-util");

});


$(document).on("click", "#increase-city-metal", function() {

    var matrial = ["metal_1", "metal_7"];
    BoxOfMatrialToUse(matrial, "increase-city-util");

});



/**______________________________WORLD chat ________________________________________*/





$(document).on("click", "#chat-to", function() {


    var chat_to = $(this).attr("data-chat-to");

    if (chat_to === "world") {

        $(this).attr("data-chat-to", "guild");
        $(this).html(`<img src="images/icons/guild.png"/>
                        <label>${Translate.Button.Chat.League[UserLag.language]}</label>`);
    } else {

        $(this).attr("data-chat-to", "world");
        $(this).html(`<img src="images/icons/chat/world.png"/><label>${Translate.Button.Chat.World[UserLag.language]}</label>`);

    }

});



$(document).on("click", ".msg-from .name", function() {

    //showPlayerProfile($(this).parents(".msg-unit").attr("data-id-player"));
    var id_player = $(this).parent(".msg-from").parent(".msg-unit").attr('data-id-player');
    var name = $(this).parent(".msg-from").parent(".msg-unit").attr('data-name');
    var avatar = $(this).parent(".msg-from").parent(".msg-unit").attr('data-avatar');
    var user_group = $(this).parent(".msg-from").parent(".msg-unit").attr('data-user-group');
    var id_msg = $(this).parent(".msg-from").parent(".msg-unit").attr('data-id-msg');

    var pann_div = ``;
    if (Caesar.DPlayer.Player.user_group > 0) {

        pann_div = `<div id="clear-world-chat-msg"> ازالة الرسالة</div>
                    <div id="chat-forbide">كتم شات</div>`;

    }

    var list = `<div class="drop-down-li  "  data-id-player="${id_player}" data-name="${name}" data-avatar="${avatar}" data-id-msg="${id_msg}">
                    <button></button>
                    <lable class="user-group-${user_group}">${name}</lable>
                    <div class="private-chat">انشاء دردشة خاصة</div>
                    <div class="show-player-from-chat">الملف الشخصى للملك</div>
                    <div>اضافة صديق</div>
                    ${pann_div}
                </div>`;

    $("#drop-down-list-wrapper").html(list);
});


$(document).on("click", "#chat-icons ul li", function() {

    $("#chat-icons ul li").removeClass("active");
    $(this).addClass("active");
    var data_show = $(this).attr("data-show");
    if (data_show === "anounce") {

        $("#msg-area .guild_msg").hide();
        $("#msg-area .world_chat").hide();

    } else if (data_show === "world") {

        $("#msg-area .guild_msg").show();
        $("#msg-area .world_chat").show();
        $("#msg-area .announce").show();


    } else if (data_show === "guild") {

        $("#msg-area .world_chat").hide();
        $("#msg-area .announce").hide();

    } else if (data_show === "private") {



    }

});

$(document).on("click", "#expand-chat .expand", function() {

    var width = $("#chat-area").attr("data-width");

    if (width === "x") {

        $("#chat-area").css({
            height: 350
        });
        $("#chat-area").attr("data-width", "xx");

    } else if (width === "xx") {

        $("#chat-area").css({
            height: 580
        });
        $("#chat-area").attr("data-width", "xxx");
    } else {

        $("#chat-area").css({
            height: ""
        });
        $("#chat-area").attr("data-width", "x");

    }

    $("#msg-area").getNiceScroll(0).resize();

});


$(document).on("click", ".show-player-from-chat", function() {

    showPlayerProfile($(this).parents(".drop-down-li").attr("data-id-player"));

});


$(document).on("click", ".private-chat", function() {

    var id_player = $(this).parents(".drop-down-li").attr("data-id-player");
    var avatar = $(this).parents(".drop-down-li").attr("data-avatar");
    var name = $(this).parents(".drop-down-li").attr("data-name");
    creatChatRoom(id_player, name, avatar);

});


