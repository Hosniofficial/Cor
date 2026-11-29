/*____________________________________________________________________________*/
$(document).on("click", "#show_enemy", function() {
    $("#guild_enemy").show();
    $("#guild_allaies").hide();
    $("#show_enemy").addClass("selected");
    $("#show_allay").removeClass("selected");
});

$(document).on("click", "#show_allay", function() {
    $("#guild_enemy").hide();
    $("#guild_allaies").show();
    $("#show_allay").addClass("selected");
    $("#show_enemy").removeClass("selected");
});



/*                              تطوير الحلف  بالشعارات*/

$(document).on("click", "#up_with_mat", function() {
    BoxOfMatrialToUse(
        ["union_slogan", "union_declar", "union_era"],
        "upgrade_guild",
        1
    );
});


$(document).on("click", ".use_to_up_guild", function() {
    var matrial_name = $(this).attr("matrial_name");
    var use_for = $(this).attr("use_for");
    var amount = $(this).attr("amount");
    var title = `تأكيد استعمال ${getArabicNumbers(amount)} ${Caesar.BaseData.Items[matrial_name].name} من  صندوق المواد الخاص`;
    var content = alert_box.confirmUse_single(use_for, matrial_name, title);
    var alert = alert_box.alert(Translate.Button.Building.Confirm[UserLag.language], content);

    $("body").append(alert);
});






// when player click his guild_name

$("#player_guild").click(function() {
    $(".menu-list").each(function() {
        if ($(this).data("show") === "union") {
            $(this).trigger("click");
        }
    });
});




/*   show guild leading list  */
$(document).on("click", "#guild_lead", function() {

    $(this).next(".drop-list").slideToggle();

});





/*   CHANGE GUILD WORD   */
$(document).on("click", "#chang-g-word", function() {

    var current_guild = `<div id="over_lay">
                            <div id="select_from" class="edit-guild-word-modal">
                                <div class="head_bar">
                                    <img src="images/style/head_bar.png" class="banner">
                                    <div class="title">المقدمة</div>
                                    <img class="close close_use_menu" src="images/btns/close_b.png">
                                </div>
                                <p style="clear: both"></p>
                                <div id="rank-review">
                                    <div class="upper">
                                        <div class="upper" style="height: 185px;">
                                            <div class="table flex">
                                                <div class="left">
                                                    <img src="images/style/bottom-${Caesar.Guild.GuildData.slog_btm}.png" style="position: absolute">
                                                    <img src="images/style/central-${Caesar.Guild.GuildData.slog_cnt}.png" style="position: absolute">
                                                    <img src="images/style/top-${Caesar.Guild.GuildData.slog_top}.png" style="position: absolute">
                                                </div>
                                                <div class="right">
                                                    <div class="t-r">
                                                        <label>${Caesar.Guild.GuildData.p_name}</label>
                                                        <label>: المدير</label>
                                                    </div>
                                                    <div class="t-r">
                                                        <label>${getArabicNumbers(Caesar.Guild.GuildData.rank_g)}</label>
                                                        <label>: تصنيف</label>
                                                    </div>
                                                    <div class="t-r">
                                                        <label>${getArabicNumbers(Caesar.Guild.GuildData.mem_num)}</label>
                                                        <label>: الاعضاء</label>
                                                    </div>
                                                    <div class="t-r">
                                                        <label>${getArabicNumbers(Caesar.Guild.GuildData.lvl)}</label>
                                                        <label>: مستوى</label>
                                                    </div>
                                                    <div class="t-r">
                                                        <label>${getArabicNumbers(Caesar.Guild.GuildData.prestige)}</label>
                                                        <label>: برستيج</label>
                                                    </div>
                                                    <div class="t-r">
                                                        <label>${getArabicNumbers(Caesar.Guild.GuildData.honor)}</label>
                                                        <label>: شرف</label>
                                                    </div>
                                                </div>
                                            </div>
                                            <table>
                                                <tbody>

                                                    <tr>
                                                        <td colspan="3" style="text-align: center; line-height: 34px;">
                                                            <h1 style="background-image: url(&quot;images/background/profile_name.png&quot;);
                                                                background-size: 75% 100%;
                                                                background-repeat: no-repeat;
                                                                background-position: center;"> ${escapeHtml(Caesar.Guild.GuildData.name)}</h1>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                    <div class="down">
                                        <div class="th ellipsis">${Translate.Title.TH.Intro[UserLag.language]}</div>
                                        <p>
                                            <textarea class="input">${escapeHtml(Caesar.Guild.GuildData.word)}</textarea>
                                            <button class="full-btn full-btn-2x " id="save-g-intro" > تعديل</button>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>`;


    $("body").append(current_guild);


});


/*      MDIFY   THE INTODUCTION FOR  GUILD    */
$(document).on("click", "#save-g-intro", function() {

    var self_ = $(this);
    var new_intro = $(this).prev("textarea").val();

    if (new_intro.length === 0) {
        alert_box.failMessage("مقدمة غير مسموح بها ");
        return;

    }
    if (Number(Caesar.DPlayer.GuildData.rank) < 6) {
        alert_box.failMessage("غير مسموح بتغير المقدمة  الا بواسطة المدير");
        return;
    }
    if (new_intro === Caesar.Guild.GuildData.word) {
        alert_box.confirmMessage("لم يتم تغير المقدمة");
        return;
    }

    $.ajax({

        url: `${API_URL}/api/AGuild/modifyGuildWord`,

        data: {
            newWord: new_intro,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {

                Caesar.Guild.GuildData = JsonObject.GuildData.GuildData;
                Caesar.Guild.Allay = JsonObject.GuildData.Allay;
                Caesar.Guild.LeaderName = JsonObject.GuildData.leaderName;
                Caesar.Guild.prizeShare = JsonObject.GuildData.prizeShare;
                self_.parents("p").html(new_intro);
                Caesar.Guild.GuildData.word = new_intro;
                alert_box.succesMessage("تم تعديل المقدمة بنجاح");
            } else if (JsonObject.state == "error_0") {
                alert_box.failMessage("لست عضواً بهذا الحلف");
            } else if (JsonObject.state == "error_1") {
                alert_box.failMessage("لا يمكن تعديل المقدمة إلا بواسطة قائد الحلف");
            } else if (JsonObject.state == "error_2") {
                alert_box.failMessage("لا يمكن أن تكون المقدمة أكثر من 512 حرف");
            }
        }

    });

});

$(document).on("click", "#change-g-F_E-list", function() {

    var content = alert_box.alert_content_Guild_FE_list();
    var box = `   <div id="over_lay_alert">   
                            <div id="guild-alert-box">    
                                <div id="alert_head">          
                                    <div>               
                                        <img src="images/panner/king_name.png">       
                                    </div>       
                                    <div id="alert-title">الاصدقاء و الاعداء        
                                    </div>           
                                    <img src="images/btns/close_b.png" class="img-sml close-alert">  
                                </div>  
                                   ${content}
                            </div>
                        </div>`;
    $("body").append(box);

});

$(document).on("keyup", "#GuildEneFriInput", function() {

    var search_val = $(this).val();

    if (search_val === "") {

        $("#g-search_result ul").html("");
        $("#g-search_result").hide();
        return;
    }


    $.ajax({

        url: "api/guild.php",
        data: {

            GET_GUILD_AUTO_COMPLETE: true,
            search_value: search_val,
            id_player: ID_PLAYER,
            id_guild: Caesar.DPlayer.Player.id_guild,
            token: TOKEN

        },
        type: 'GET',

        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            var json_data = JSON.parse(data);

            var list = "";

            for (var iii = 0; iii < json_data.length; iii++) {

                list += `   <li class="SearchGuildUnitRes" data-id-guild="${json_data[iii].id_guild}" data-g-name = "${escapeHtml(json_data[iii].name)}">
                                <div class="pull-L image">
                                    <img src="images/style/bottom-${json_data[iii].slog_btm}.png">
                                    <img src="images/style/central-${json_data[iii].slog_cnt}.png">
                                    <img src="images/style/top-${json_data[iii].slog_top}.png" >
                                </div>
                                <h1 class="pull-L">${escapeHtml(json_data[iii].name)}</h1>
                                <h2 class="pull-L">(${getArabicNumbers(json_data[iii].lvl)})</h2>
                            </li>`;

            }

            if (json_data.length) {

                $("#g-search_result").show();
                $("#g-search_result ul").html(list);

            } else {

                $("#g-search_result").hide();
                $("#g-search_result ul").html("");

            }
        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });
});


$(document).on("click", "#g-search_result .SearchGuildUnitRes", function() {

    var id_guild = parseInt($(this).attr("data-id-guild"));
    var guild_name = $(this).attr("data-g-name");

    $(".F_E-list .row-1 input").val(guild_name);
    $(".F_E-list .row-1 input").attr("data-id-guild", id_guild);
    $(".F_E-list .row-1 input").attr("data-g-name", guild_name);


    $("#g-search_result").hide();
    $("#g-search_result ul").html("");

});


$(document)['on']('click', '#submit-guild-relation', function() {
    var GuildRel = $('.F_E-list input[name=guild_relation]:checked')['val']();
    var idGuild = parseInt($('.F_E-list .row-1 input')['attr']('data-id-guild'));
    if (!idGuild) {
        alert_box.confirmMessage('عليك اختيار الحلف اولا');
        return;
    } else if (!GuildRel['length']) {
        alert_box.confirmMessage('اختار العلاقة بين الحلفين');
        return;
    }
    $.ajax({
        'url': API_URL + '/api/AGuild/changeGuildRelation',
        'data': {
            'idGuild': idGuild,
            'relation': GuildRel,
            'token': Caesar.Config.AuthToken,
            'server': Caesar.Config.idServer
        },
        'type': 'POST',
        'success': function(data, textStatus, jqXHR) {
            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);
            var JsonData = JSON.parse(data);
            if (JsonData.state == 'ok') {
                $('.close-alert').click();
                alert_box.succesMessage('تم اضافة العلاقة بين الحلفين بنجاح');
                Guild.getGuildData().done(function() {
                    if ($('.left-nav .selected')['attr']('head_title') === 'guild_data') {
                        $('.left-nav .selected').click();
                        Caesar.World.Map.RefreshWorld();
                    }
                });
            } else if (JsonData['state'] == 'error_0')
                alert_box['failMessage']('لست عضو فى الحلف');
            else if (JsonData['state'] == 'error_1')
                alert_box['failMessage']('رتبتك في الحلف لا تسمح');
            else if (JsonData['state'] == 'error_2')
                alert_box['failMessage']('نوع العلاقة غير صالحة')
            else
                Caesar.LBase.Error(data);

        },
        'error': function(jqXHR, textStatus, errorThrown) {}
    });
});


/*
 * 
 *        GUILD INVITE PLAYER 
 */

$(document).on("click", "#invite-g", function() {

    var content = alert_box.alert_content_Guild_Invite();
    var box = `   <div id="over_lay_alert">   
                            <div id="guild-alert-box">    
                                <div id="alert_head">          
                                    <div>               
                                        <img src="images/panner/king_name.png">       
                                    </div>       
                                    <div id="alert-title">دعوة الملك
                                    </div>           
                                    <img src="images/btns/close_b.png" class="img-sml close-alert">  
                                </div>  
                                   ${content}
                            </div>
                        </div>`;
    $("body").append(box);

});


$(document).on("keyup", "#search_by_name_forGuild", function() {

    var segmant = $(this).val();

    if ($.trim(segmant) !== "") {

        searchByName(segmant, true);

    } else {
        $("#search_result ul").empty();
        $("#search_result ").hide();
    }


});


$(document).on("click", "#submit-guild-invite", function() {

    var id_player = parseInt($("#search_by_name_forGuild").attr("id_player"));

    if (!id_player) {

        alert_box.confirmMessage("يجب عليك اختيار ملك");
        return;

    }


    $.ajax({

        url: `https://${WS_HOST}:${WS_PORT}/api/AGuildInvReq/sendGuildJoinInv`,
        data: {
            idPlayerToInvite: id_player,
            token: Caesar.Config.AuthToken
        },
        type: 'POST',
        beforeSend: function(xhr) {},
        success: function(data, textStatus, jqXHR) {
            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            if (JsonObject.state == "ok") {
                $(".close-alert").click();
                if ($("#guild-g_relation").length > 0) {
                    showInVitedMembers();
                }
                alert_box.succesMessage('تم إرسال الدعوة بنجاح');
                Guild.getGuildData();
            } else if (JsonObject.state == "error_0")
                alert_box.failMessage("اللاعب منضم فى حلف بالفعل");
            else if (JsonObject.state == "error_1")
                alert_box.failMessage("لست عضو فى أى حلف");
            else if (JsonObject.state == "error_3")
                alert_box.failMessage("رتبتك فى الحلف لا تسمح");


        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

});


/*  change  guild  slogan*/
$(document).on("click", "#change-g-slog", function() {


    if (!Caesar.Guild.GuildData) {
        alert_box.confirmMessage("لا يمكن عرض هذا العنصر");
        return;
    }

    $("#alert_container").remove();

    var new_slogan_co = `<div id="alert_container" class="bg-general" style=" position:fixed; width: 560px; 
                                z-index:1000;left: 50%;margin-left: -280px; top: 150px; height: auto;
                                "> 
                            <div id="alert_head">    
                                <div>        
                                    <img src="images/panner/king_name.png">    
                                </div>       
                                <div id="alert-title">
                                    تعديل شعار
                                </div>            
                                <img src="images/btns/close_b.png" class="img-sml close-alert_container">
                            </div>
                            <div id="alert_box" class="guild_creat">        
                                <div class="row-one">
                                    <div class="pull-L left">
                                        <div class="guild_slogan">
                                            <img src="images/style/bottom-${Caesar.Guild.GuildData.slog_btm}.png" data-place="bottom" data-cur_image="1">
                                            <img src="images/style/central-${Caesar.Guild.GuildData.slog_cnt}.png" data-place="middle" data-cur_image="1">
                                            <img src="images/style/top-${Caesar.Guild.GuildData.slog_top}.png" data-place="top" data-cur_image="1">

                                        </div>
                                    </div>
                                    <div class="pull-R right">
                                        <div class="nav_icon">
                                            <div class="pull-L loop-guild-slogan left-btn" data-direction="left" data-place="top"></div>
                                            <h1>${getArabicNumbers(Caesar.Guild.GuildData.slog_top)}/21</h1>
                                            <div class="pull-R loop-guild-slogan right-btn" data-direction="right" data-place="top"></div>
                                        </div>
                                        <div class="nav_icon">
                                            <div class="pull-L loop-guild-slogan left-btn" data-direction="left" data-place="middle"></div>
                                            <h1>${getArabicNumbers(Caesar.Guild.GuildData.slog_cnt)}/4</h1>
                                            <div class="pull-R loop-guild-slogan right-btn" data-direction="right" data-place="middle"></div>

                                        </div>
                                        <div class="nav_icon">
                                            <div class="pull-L loop-guild-slogan left-btn" data-direction="left" data-place="bottom"></div>
                                            <h1>${getArabicNumbers(Caesar.Guild.GuildData.slog_top)}/5</h1>
                                            <div class="pull-R loop-guild-slogan right-btn" data-direction="right" data-place="bottom"></div>

                                        </div>
                                    </div>
                                </div>  
                                <div class="row-two bg-btn-blu" style="background-size: 105% 123%;
                                                    background-position: center;
                                                    background-repeat: no-repeat;
                                                    background-position-y: 0px;">
                                <input class="input" data-pastable="true" value="${escapeHtml(Caesar.Guild.GuildData.name)}" id="newGuildNameInput">
                                </div>
                                <div class="row-three">        
                                    <div class="confim-btn">            
                                        <button  class="full-btn full-btn-2x  enter" id="updateGuildSlog"> تعديل الشعار</button>    

                                    </div>    
                                </div>
                            </div>    
                        </div>`;
    $("body").append(new_slogan_co);

});


/*
 * send join reqest for guild
 */
$(document).on("click", "#send-guild-req button", function() {

    var id_guild = parseInt($(this).attr("data-id-guild"));

    $.ajax({

        url: `https://${WS_HOST}:${WS_PORT}/api/AGuildInvReq/sendGuildRequest`,
        data: {
            idGuild: id_guild,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {

                alert_box.succesMessage("تم ارسال الدعوة الى المسؤلين للانضمام للحلف");
                $(".close_use_menu").click();
            } else if (JsonObject.state == "error_0")
                alert_box.failMessage("لست منضم فى أى حلف");



        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

});


/*
 *  player cansel his own invetation  
 * 
 */

function canselGuildInvetation(id_player, id_guild) {

    $.ajax({

        url: `https://${WS_HOST}:${WS_PORT}/api/AGuildInvReq/rejectGuildInv`,
        data: {
            idGuild: id_guild,
            token: Caesar.Config.AuthToken
        },
        type: 'POST',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {
            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {

                alert_box.succesMessage("تم الغاء  دعوة الانضمام بنجاح");
                $(".close_use_menu").click();
                Guild.getGuildData();
            }


        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

}


/*
 *  player cansel his own invetation  
 * 
 */

function canselGuildJoinRequest(id_player, id_guild) {

    $.ajax({

        url: `https://${WS_HOST}:${WS_PORT}/api/AGuildInvReq/cancelGuildRequest`,
        data: {
            idGuild: id_guild,
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken
        },
        type: 'POST',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {
            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {

                alert_box.succesMessage("تم الغاء طلب الانضمام بنجاح");
            }


        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

}


$(document).on("click", "#cansel-guild_inv", function() {

    var id_guild = parseInt($(this).attr("data-id-guild"));
    var id_player = parseInt(Caesar.DPlayer.Player.id_player);

    canselGuildInvetation(id_player, id_guild);
    $(this).parents(".tr").html("");

});


$(document).on("click", "#cansel-guild_req", function() {

    var id_guild = parseInt($(this).attr("data-id-guild"));
    var id_player = parseInt(Caesar.DPlayer.Player.id_player);

    canselGuildJoinRequest(id_player, id_guild);
    $(this).parents(".tr").html("");
    $(".close_use_menu").click();
});



/*
 * 
 * accept guild invetation
 * 
 */
$(document).on("click", ".accept-guild-inv", function() {

    var id_guild = parseInt($(this).attr("data-id-guild"));

    $.ajax({

        url: `https://${WS_HOST}:${WS_PORT}/api/AGuildInvReq/acceptGuildInv`,
        data: {
            idGuild: id_guild,
            token: Caesar.Config.AuthToken
        },
        type: 'POST',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {

                Player_profile.getPlayerGuildData();

                Guild.getGuildData();
                $("#select_from").remove();
                alert_box.succesMessage("تم انضمامك للحلف واصبحت عضو فيه");
                Player_profile.refresh_player_data();
            }
        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

});

/*________________________________ACTIONS MADE PY GUILD ADMINS ____________________*/


$(document).on("click", "#isolate-guild-member", function() {

    var rank_member = parseInt($(this).parents(".tr").attr("data-member-rank"));
    var id_member = parseInt($(this).parents(".tr").attr("data-id-member"));

    if (rank_member < parseInt(Caesar.DPlayer.GuildData.rank)) {

        $.ajax({

            url: `${API_URL}/api/AGuildMember/removeFromPosition`,
            data: {

                idMember: id_member,
                offset: 0,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer

            },
            type: 'POST',
            beforeSend: function(xhr) {},
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);

                if (JsonObject.state === "ok") {

                    if ($("#guild-g_relation").length > 0) {
                        var offset = Number($("#AFTER-AJAX-allMember .tr:first-child").attr("data-offset")) || 0;
                        Guild.getGuildMemeber(offset);

                    }
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });


    } else {

        alert_box.confirmMessage("لا يمكنك عزل هذا العضو حيث ان رتبته اعلى منك");
        return;

    }

});


/*                  ترقية عضو داخل الحلف*/
$(document).on("click", "#promote-guild-member", function() {


    $(".promote-guild-member").remove();
    var adder = `<ul class="drop-down-li promote-guild-member" style="display: block;">

                        ${Caesar.DPlayer.GuildData.rank > 5 ? `<div data-promrote-to="5"> نائب مدير</div>` : ""}
                        <div data-promrote-to="4">وزير</div>
                        <div data-promrote-to="3">مستشار</div>
                        <div data-promrote-to="2">عضو كبير</div>
                        <div data-promrote-to="1">عضو رسمى</div>
                </ul>`;

    $(adder).insertAfter($(this));

});

$(document).on("click", ".promote-guild-member div", function() {

    var id_member = parseInt($(this).parents(".drop-down-li").parents(".tr").attr("data-id-member")) || 0;
    var promotion = $(this).attr("data-promrote-to");

    if (parseInt(ID_PLAYER) === parseInt(id_member)) {

        alert_box.confirmMessage("لا يمكنك ترقية نفسك.");
        return;

    } else if (parseInt(Caesar.DPlayer.GuildData.rank < 5)) {

        alert_box.confirmMessage("انت فى منصب  لا يسمح لك بترقية الاخرين");
        return;

    } else {

        $.ajax({

            url: `${API_URL}/api/AGuildMember/promotMember`,
            data: {
                idMember: id_member,
                offset: 0,
                newRank: promotion,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer

            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {


                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);

                if (JsonObject.state === "ok") {

                    if ($("#guild-g_relation").length > 0) {

                        var offset = Number($("#AFTER-AJAX-allMember .tr:first-child").attr("data-offset")) || 0;
                        Guild.getGuildMemeber(offset);

                    }

                } else if (JsonObject.state === "error_6") {

                    alert_box.confirmMessage(`العدد الحالي من (${guild_ranks[promotion].ar_title}) مكتمل؛ لترقية هذا العضو عليك عزل عضو آخر من نفس الرتبة أولًا.`);

                } else if (JsonObject.state === "error_3") {

                    alert_box.confirmMessage("لا تملك الصلاحية المناسبة لترقية هذا العضو.");

                } else {

                    Caesar.LBase.Error(data)

                }

            },
            beforeSend: function(xhr) {

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });

    }



});


/*                             تبادل المناصب                                 */
$(document).on("click", "#trade-guild-position", function() {

    var rank_member = parseInt($(this).parents(".tr").attr("data-member-rank"));
    var id_member = parseInt($(this).parents(".tr").attr("data-id-member"));

    var executeTrade = function() {
        if (rank_member >= parseInt(Caesar.DPlayer.GuildData.rank)) {
            alert_box.confirmMessage("لا يمكنك تبادل مناصب اعلى او فى نفس مستوى منصبك");
            return;
        }
        if (id_member === parseInt(Caesar.DPlayer.Player.id_player)) {
            alert_box.confirmMessage("لا يمكنك تبادل مناصب مع نفسك");
            return;
        }

        $.ajax({
            url: `${API_URL}/api/AGuildMember/tradePosition`,
            data: {
                idMember: id_member,
                offset: 0,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {
                    var offset = Number($("#AFTER-AJAX-allMember .tr:first-child").attr("data-offset")) || 0;
                    Guild.getGuildMemeber(offset);
                } else if (JsonObject.state === "error_3") {
                    alert_box.confirmMessage("لا يمكنك تبادل مناصب اعلى او فى نفس مستوى منصبك");
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {
                alert_box.failMessage("تعذر تبادل منصب العضو");
            }
        });
    };

    if (parseInt(Caesar.DPlayer.GuildData.rank) === Guild.RANK_DATA.LEADER) {
        alert_box.confirmDialog("تأكيد نقل منصب المدير إلى عضو آخر بالحلف", executeTrade);
        return;
    }

    executeTrade();

});
$(document).on("click", ".mem-prize-percent", function() {

    var rank_member = parseInt($(this).parents(".tr").attr("data-member-rank"));
    var id_member = parseInt($(this).parents(".tr").attr("data-id-member"));
    var prize_share = parseInt($(this).parents(".tr").attr("data-prize-share"));

    if (Number(Caesar.DPlayer.GuildData.rank) < Guild.RANK_DATA.LEADER) {

        alert_box.confirmMessage("لا يمكن الا للمدير بتعديل نسب الجوائز للاعب")

    }

    var content = `
                تأكيد تعديل نسبة الجوائز للاعب </br>
                <input id="modfie-prize-share-input" type="text" class="only_num input" value="${prize_share}" 
                    max="${Math.max(100 - Number(Caesar.Guild.GuildData.total_prize_share) + prize_share, 0)}" 
                    min="0" step="1"/>`;

    alert_box.confirmDialog(content, function() {

        var newVal = Number($("#modfie-prize-share-input").val());
        if (newVal > Math.max(100 - Number(Caesar.Guild.GuildData.total_prize_share) + prize_share, 0) ||
            newVal < 0) {
            alert_box.failMessage("نسبة الجوائز غير مسموح بها");
            return;
        }
        $.ajax({
            url: `${API_URL}/api/AGuildMember/modifyPrizeShare`,
            data: {
                idMember: id_member,
                offset: 0,
                newPrizeShare: newVal,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {

                    var jsonData = JSON.parse(data);

                    if (jsonData.state === "ok") {

                        var offset = Number($("#AFTER-AJAX-allMember .tr:first-child").attr("data-offset")) || 0;
                        Guild.getGuildMemeber(offset);

                    } else if (jsonData.state === "error_1") {
                        alert_box.failMessage("هذا اللاعب غير موجود بالحلف الحالى");
                    } else if (jsonData.state === "error_4") {
                        alert_box.failMessage("النسبة الجديدة غير مسموح بها");
                    } else if (jsonData.state === "error_5") {
                        alert_box.failMessage("لا توجد نسب كافية لهذا اللاعب");
                    }


                } else {
                    Caesar.LBase.Error(data);
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

    });




});

/*                     طرد لاعب  */
$(document).on("click", "#fire-guild-mamber", function() {

    var id_member = parseInt($(this).parents(".tr").attr("data-id-member"));
    var rank_member = parseInt($(this).parents(".tr").attr("data-member-rank"));

    if (!id_member) {

        return;

    }

    alert_box.confirmDialog("تأكيد طرد اللاعب", function() {

        if (rank_member === 0) {

            $.ajax({

                url: `${API_URL}/api/AGuildMember/fireMember`,
                data: {
                    idMember: id_member,
                    offset: 0,
                    token: Caesar.Config.AuthToken,
                    server: Caesar.Config.idServer
                },
                type: 'POST',
                success: function(data, textStatus, jqXHR) {

                    if (!Caesar.LBase.isJson(data))
                        return Caesar.LBase.Error(data);

                    var JsonObject = JSON.parse(data);

                    if (JsonObject.state === "ok") {

                        var offset = Number($("#AFTER-AJAX-allMember .tr:first-child").attr("data-offset")) || 0;
                        Guild.getGuildMemeber(offset);
                        alert_box.succesMessage("تم حذف العضو بنجاح");

                    } else if (data === "error_0") {

                        alert_box.confirmMessage("انت لست فى منصب يسمح لك ذالك");

                    }

                },
                error: function(jqXHR, textStatus, errorThrown) {

                }

            });


        } else {

            alert_box.confirmMessage("لا يمكنك طرد عضو موجود بمنصب");

        }


    });

});


/*                                                 خروج من الحلف*/
$(document).on("click", '#get-out-guild , #leave-g', function() {


    if (parseInt(Caesar.DPlayer.GuildData.rank) > 0) {

        alert_box.confirmMessage("لا يمكنك الخروج من الحلف عليك التخلى عن منصبك اولا ");
        return;

    }

    alert_box.confirmDialog("تأكيد الخروج من الحلف", function() {

        $.ajax({

            url: `${API_URL}/api/AGuild/quitFromGuild`,
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);

                if (JsonObject.state === "ok") {

                    Caesar.Guild.GuildData = null;
                    Caesar.DPlayer.GuildData = null;
                    if (Caesar.DPlayer.Player) {
                        Caesar.DPlayer.Player.guild = "";
                        Caesar.DPlayer.Player.id_guild = null;
                    }
                    $("#player_guild span").text("");
                    $("#player_guild").attr("id_guild", "");
                    $(".close_dialog").click();
                    Player_profile.refresh_view();
                    Player_profile.getPlayerGuildData();
                    Player_profile.getPlayerBaseData();
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });

    });

});

$(document).on("click", "#stepdown-guild-mamber , #resignation-g", function() {

    if (parseInt(Caesar.DPlayer.GuildData.rank) === Guild.RANK_DATA.LEADER) {

        alert_box.confirmMessage("عليك التنازل  لاحد اعضاء الحلف بمنصب المدير");
        return;

    }

    alert_box.confirmDialog("تأكيد الاستقالة من المنصب (ستصبح عضوًا عاديًا داخل الحلف)", function() {

        $.ajax({

            url: `${API_URL}/api/AGuild/resignFromPosition`,
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);

                if (JsonObject.state === "ok") {

                    Player_profile.getPlayerGuildData();
                    var offset = Number($("#AFTER-AJAX-allMember .tr:first-child").attr("data-offset")) || 0;
                    Guild.getGuildMemeber(offset);

                }
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });

    });

});


/*                                   distroy guild                             */
$(document).on("click", "#destroy-g", function() {

    if (Number(Caesar.DPlayer.GuildData.rank) !== Guild.RANK_DATA.LEADER) {

        alert_box.confirmMessage("يجب أن تكون مدير الحلف لتتمكن من تفكيكه");
        return;

    }

    alert_box.confirmDialog("تأكيد تفكيك الحلف! إذا أكدت التفكيك فسيُطرد جميع الأعضاء ولن تتمكن من استعادة الحلف ثانيةً.", function() {

        $.ajax({

            url: `${API_URL}/api/AGuild/disbandGuild`,
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);

                if (JsonObject.state === "ok") {

                    Caesar.Guild.GuildData = null;
                    Caesar.DPlayer.GuildData = null;
                    if (Caesar.DPlayer.Player) {
                        Caesar.DPlayer.Player.guild = "";
                        Caesar.DPlayer.Player.id_guild = null;
                    }
                    $("#player_guild span").text("");
                    $("#player_guild").attr("id_guild", "");
                    Player_profile.refresh_view();
                    Player_profile.getPlayerGuildData();
                    alert_box.succesMessage("تم تفكيك الحلف بنجاح");
                    $(".close_dialog").click();

                } else {
                    Caesar.LBase.Error(data);
                }


            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });

    });

});



/*  upgrade guild page*/

$(document).on("click", "#upgrade_guild", function() {

    if (Caesar.DPlayer.GuildData.rank < Guild.RANK_DATA.MENSTER) {

        alert_box.confirmMessage("رتبتك لا تسمح لك بتطوير الحلف");
        return;

    }

    $.ajax({

        url: `${API_URL}/api/AGuild/upgradeUsingRes`,
        data: {
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {


            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {
                alert_box.succesMessage("تم تطوير الحلف");
                Guild.getGuildData();
                $(".left-nav .selected").click();
            } else if (JsonObject.state === "error_max_level") {
                alert_box.confirmMessage("وصل الحلف إلى أقصى مستوى");
            } else if (JsonObject.state === "error_not_enough_resources") {
                alert_box.confirmMessage("موارد الحلف غير كافية للتطوير");
            } else {
                Caesar.LBase.Error(data);
            }

        },
        error: function(jqXHR, textStatus, errorThrown) {
            Caesar.LBase.Error(jqXHR.responseText || errorThrown || textStatus);
        }

    });

});

$(document).on("click", "#navigate-member-guild-list .move_g_page", function() {

    var move_direction = $(this).attr("data-move");
    var last_offset = $("#guild-g_relation .left-content .tr:last-child").attr("data-offset");
    var first_offset = $("#guild-g_relation .left-content .tr:first-child").attr("data-offset");
    if (move_direction === "right") {
        if (Number(last_offset) === Number(Caesar.Guild.GuildData.mem_num) - 1 || !last_offset) {
            return;
        } else {
            Guild.getGuildMemeber(Number(last_offset) + 1);
        }
    } else if (move_direction === "left") {
        if (Number(first_offset) === 0) {
            return;
        } else {
            Guild.getGuildMemeber(Number(first_offset) - 10);
        }
    } else if (move_direction === 'most-right') {
        Guild.getGuildMemeber(Math.floor(Caesar.Guild.GuildData.mem_num - Caesar.Guild.GuildData.mem_num % 10));
    } else {
        Guild.getGuildMemeber(0);
    }

});

//<img class="close close_use_menu" id="closeGuildSelFrom" src="images/btns/close_b.png" onclick="">
$(document).on("click", "#closeGuildSelFrom", function() {
    $('#select_from').remove();
});
//<button id="conf_creat_guild" class="full-btn full-btn-2x  enter" onclick="Guild.create()" >تاكيد وانشاء</button> 
$(document).on("click", "#conf_creat_guild", function() {
    Guild.create();
});

//<button  class="full-btn full-btn-2x  enter" id="updateGuildSlog" onclick="BoxOfMatrialToUse(['family_slogan'], 'change_g_slog')"> تعديل الشعار</button>
$(document).on("click", "#updateGuildSlog", function() {
    BoxOfMatrialToUse(['family_slogan'], 'change_g_slog');
});
