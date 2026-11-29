var Guild = {

    dialogBox: function(title, nav_bar, content) {

        var nav_list = "";
        nav_bar.forEach(function(one, index) {
            nav_list += ` <li head_title = "${one["title"]}" class="${index === 0 ? "selected" : ""}" >
                               ${one[("title_" + UserLag.language)]}
                           </li>`;
        });

        var nav_bar_list = ` `;


        return `
            <div id='dialg_box' class='guild guild_dialog_box centered-left-nav left-nav-up'>
                <div class="head_bar">
                    <img src="images/style/head_bar.png">
                    <div class="title">${title}</div>
                </div>
                ${nav_bar_list}
                <div class="nav_bar">
                    <div class="left-nav">
                         <ul>${nav_list}</ul>
                    </div>
                    <div class="right-nav">
                        <div class="nav_icon">
                            <img class="close_dialog" src="images/btns/close_b.png">
                            <div class="guild_lead_wrapper" style="position: relative; display: inline-block;">
                                <div class="full-btn full-btn-1x ellipsis" id="guild_lead">
                                    ${Translate.Button.MenuList.LeagueManagement[UserLag.language]}
                                </div>
                                <div class="drop-list">
                                    <ul>
                                        ${Number(Caesar.DPlayer.GuildData.rank) >= Guild.RANK_DATA.DEPUTY ? `<li id="chang-g-word"> تعديل المقدمة</li>` : ""}
                                        ${Number(Caesar.DPlayer.GuildData.rank) >= Guild.RANK_DATA.DEPUTY ? `<li id="change-g-F_E-list">الاصدقاء والاعداء</li>` : ""}
                                        ${Number(Caesar.DPlayer.GuildData.rank) >= Guild.RANK_DATA.SUPERVISOR ? ` <li id="invite-g">دعوة ملك</li>` : ""}
                                        ${Number(Caesar.DPlayer.GuildData.rank) >= Guild.RANK_DATA.SUPERVISOR ? ` <li id="send-g-msg"> ارسال رسالة</li>` : ""}
                                        ${Number(Caesar.DPlayer.GuildData.rank) >= Guild.RANK_DATA.MENSTER ? ` <li id="change-g-slog"> تغير الشعار</li>` : ""}
                                        ${Number(Caesar.DPlayer.GuildData.rank) >= Guild.RANK_DATA.SENIOR_MEM ? ` <li id="resignation-g"> استقالة</li>` : ""}
                                        <li id="leave-g">
                                            الخروج
                                        </li>
                                        ${Number(Caesar.DPlayer.GuildData.rank) === Guild.RANK_DATA.LEADER ? ` <li id="destroy-g">تفكيك</li>` : ""}

                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                ${content}
            </div>`;
    },

    guild_click: function() {
        Guild.getGuildData();
        if (!Caesar.DPlayer.GuildData || !Caesar.DPlayer.GuildData.id_guild) {

            var box = ` <div id="select_from">
                            <div class="head_bar">
                                <img src="images/style/head_bar.png" class="banner">
                                <div class="title">${Translate.Button.General.Use[UserLag.language]}</div>
                                <img class="close close_use_menu" id="closeGuildSelFrom" src="images/btns/close_b.png">
                            </div>
                            <p style="clear: both"></p>
                            <div class="container">
                                <div id="two_buttons">
                                    <button class="full-btn full-btn-3x pull-R" id="show_avail_guild"> اعرض الحلف المتاح</button>
                                    <button class="full-btn full-btn-3x pull-L" id="creat_guild"> انشاء حلف </button>
                                </div>
                                <div id="sent_to">
                                    <div class="th">
                                        <div class="td_2 ellipsis">${Translate.Title.TH.PendingLeagueApplication[UserLag.language]}</div>
                                        <div class="td_1 ellipsis">${Translate.Button.General.Action[UserLag.language]}</div>
                                    </div>
                                    <div class="tr" id="A-A-guild_req-list">
                                        <div class="td_1 ellipsis"></div>
                                        <div class="td_2 ellipsis"></div>
                                    </div>
                                </div>
                                <div id="sent_from">
                                    <div class="th">
                                        <div class="td_2 ellipsis">${Translate.Title.TH.PendingLeagueInvitation[UserLag.language]}</div>
                                        <div class="td_1 ellipsis">${Translate.Button.General.Action[UserLag.language]}</div>

                                    </div>
                                    
                                    <div id="A-A-guild_inv-list">
                                        <div class="tr" rank="2">
                                            <div class="td_1 ellipsis"></div>
                                            <div class="td_2 ellipsis"></div>
                                        </div>
                                        <div class="tr" rank="2">
                                            <div class="td_1 ellipsis"></div>
                                            <div class="td_2 ellipsis"></div>
                                        </div>
                                        <div class="tr" rank="2">
                                            <div class="td_1 ellipsis"></div>
                                            <div class="td_2 ellipsis"></div>
                                        </div>
                                        <div class="tr" rank="2">
                                            <div class="td_1 ellipsis"></div>
                                            <div class="td_2 ellipsis"></div>
                                        </div>
                                        <div class="tr" rank="2">
                                            <div class="td_1 ellipsis"></div>
                                            <div class="td_2 ellipsis"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>`;
            this.unJoinedPlayer();
            $("body").append(box);

        } else {


            var content = Guild.content_forGuild_data();
            var dialog_box = Guild.dialogBox(Translate.Button.Chat.League[UserLag.language], NavBar.League, content);

            dialogBoxShow(dialog_box);


        }

    },

    unJoinedPlayer: function() {

        $.ajax({

            url: "api/guild.php",
            data: {

                GET_UNJOINED_PLAYER_DATA: true,
                id_player: ID_PLAYER,
                token: TOKEN

            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            error: function(jqXHR, textStatus, errorThrown) {

                console.error(errorThrown);

            },
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {
                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                } else {
                    Caesar.LBase.Error(data);
                    return;
                }



                if (json_data.guild_req.length > 0) {

                    var guild = `<div class="td_1" style="width: 70%;">${escapeHtml(json_data.guild_req[0].name)}</div>
                                <div class="td_2" style="width: 30%;">
                                    <button  class="full-btn full-btn-1x ellipsis" style="width: 80%; margin: auto" id="cansel-guild_req" data-id-guild="${json_data.guild_req[0].id_guild}">${Translate.Button.General.Cancel[UserLag.language]}</button>
                                </div>`;
                    $("#A-A-guild_req-list").html(guild);


                }
                if (json_data.guild_inv.length > 0) {

                    var guilds = "";
                    for (var iii = 0; iii < 5; iii++) {

                        if (json_data.guild_inv[iii]) {
                            guilds += `  <div class="tr" data-id_guild="${json_data.guild_inv[iii].id_guild}">
                                            <div class="td_1" style="width: 50%;">${escapeHtml(json_data.guild_inv[iii].name)}</div>
                                            <div class="td_2" style="width: 48%; margin-right: 2%">
                                                <button  class="full-btn full-btn-1x pull-R ellipsis" style="width: 30%;" id="cansel-guild_inv" data-id-guild="${json_data.guild_inv[iii].id_guild}">الغاء</button>
                                                <button  class="full-btn full-btn-1x ellipsis" style="width: 30%; display: inline-block; " class="accept-guild-inv" data-id-guild="${json_data.guild_inv[iii].id_guild}" >قبول</button>
                                                <button  class="full-btn full-btn-1x pull-R show-guild-prev ellipsis" style="width: 30%; margin-right:3%" >${Translate.Button.MenuList.View[UserLag.language]}</button>
                                            </div>
                                        </div>`;
                        } else {


                            guilds += `<div class="tr">
                                            <div class="td_1"></div>
                                            <div class="td_2"></div>
                                        </div>`;

                        }

                    }

                    $("#A-A-guild_inv-list").html(guilds);

                }
            }

        });

    },

    create: function() {

        if ($("#guild-name").val() === "") {
            alert_box.confirmMessage(" لا يمكن ان يكون اسم الحلف خالى");
            return;
        } else if (player.guild_data !== false) {
            return;
        } else if ($("#guild-name").val().length < 5) {

            alert_box.confirmMessage("اسم الحلف اقل من 5 حروف");
            return;

        } else if ($("#guild-name").val().length > 20) {

            alert_box.confirmMessage("يجب ان لا يتعدى اسم الحلف عن 20 حرف");
            return;

        } else {
            var idCity = Caesar.CurrentCity.City.id_city;
            $.ajax({
                url: `${API_URL}/api/AGuild/create`,
                data: {
                    guildName: $("#guild-name").val(),
                    slogBottom: $(".guild_slogan img:first").attr("data-cur_image"),
                    slogTop: $(".guild_slogan img:last").attr("data-cur_image"),
                    slogMiddle: $(".guild_slogan img:nth-child(2)").attr("data-cur_image"),
                    idCity: idCity,
                    token: Caesar.Config.AuthToken,
                    server: Caesar.Config.idServer
                },
                type: 'POST',
                success: function(data, textStatus, jqXHR) {

                    if (!Caesar.LBase.isJson(data))
                        return Caesar.LBase.Error(data);

                    var JsonObject = JSON.parse(data);

                    if (JsonObject.state === "ok") {

                        $(".close-alert_container").trigger("click");
                        var newGuildName = JsonObject.GuildData && JsonObject.GuildData.GuildData ? JsonObject.GuildData.GuildData.name : $("#guild-name").val();
                        if (Caesar.DPlayer.Player) {
                            Caesar.DPlayer.Player.guild = newGuildName;
                            if (JsonObject.GuildData && JsonObject.GuildData.GuildData) {
                                Caesar.DPlayer.Player.id_guild = JsonObject.GuildData.GuildData.id_guild;
                            }
                        }
                        if (Caesar.DPlayer.GuildData) {
                            Caesar.DPlayer.GuildData.name = newGuildName;
                        }
                        $("#player_guild span").text(newGuildName);
                        Player_profile.refresh_view();

                        Player_profile.getPlayerGuildData();
                        Guild.getGuildData();
                        Player_profile.refresh_player_data();
                        alert_box.succesMessage(`تم انشاء حلف ${escapeHtml(JsonObject.GuildData.GuildData.name)} بنجاح`);

                    } else if (JsonObject.state == "error_0")
                        return alert_box.confirmMessage("لا يوجد اسم للحلف");
                    else if (JsonObject.state == "error_1")
                        return alert_box.confirmMessage("يوجد حلف يحمل نفس الأسم");
                    else if (JsonObject.state == "error_2")
                        return alert_box.confirmMessage("أنت بالفعل عضو في حلف آخر");
                    else if (JsonObject.state == "error_3")
                        return alert_box.confirmMessage("لا يوجد لديك موارد كافية لإنشاء حلف");
                    else if (JsonObject.state == "error_4")
                        return alert_box.confirmMessage("حدث خطأ أثناء إنشاء الحلف");
                    else {

                        Caesar.LBase.Error(data);

                    }

                },
                error: function(jqXHR, textStatus, errorThrown) {

                }
            });

        }

    },
    getGuildData: function() {



        return $.ajax({
            url: `${API_URL}/api/AGuild/getGuildData`,
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'GET',
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);

                if (JsonObject.state == "ok") {
                    Caesar.Guild.GuildData = JsonObject.Guild.GuildData;
                    Caesar.Guild.LeaderName = JsonObject.Guild.leaderName;
                    Caesar.Guild.Allay = JsonObject.Guild.Allay;
                    Caesar.Guild.prizeShare = JsonObject.Guild.prizeShare;

                    if (!Caesar.DPlayer.GuildData) {
                        Caesar.DPlayer.GuildData = {};
                    }
                    if (JsonObject.Guild && JsonObject.Guild.GuildData) {
                        Caesar.DPlayer.GuildData.name = JsonObject.Guild.GuildData.name;
                        Caesar.DPlayer.GuildData.id_guild = JsonObject.Guild.GuildData.id_guild;
                        if (Caesar.DPlayer.Player) {
                            Caesar.DPlayer.Player.guild = JsonObject.Guild.GuildData.name;
                            Caesar.DPlayer.Player.id_guild = JsonObject.Guild.GuildData.id_guild;
                        }
                    }
                    Player_profile.refresh_view();
                } else if (JsonObject.state === "noGuild") {
                    Caesar.Guild.GuildData = null;
                    Caesar.DPlayer.GuildData = null;
                    if (Caesar.DPlayer.Player) {
                        Caesar.DPlayer.Player.guild = "";
                        Caesar.DPlayer.Player.id_guild = null;
                    }
                    $("#player_guild span").text("");
                    $("#player_guild").attr("id_guild", "");
                    Player_profile.refresh_view();
                }


            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });
    },
    content_forGuild_data: function() {


        this.getGuildData();

        var all_allaies = "";
        var allaies_count = 0;

        for (var iii = 0; iii < Caesar.Guild.Allay.length; iii++) {



            if (Number(Caesar.Guild.Allay[iii]["state"]) === 2) {
                all_allaies += `<div class="tr" data-id_guild="${Caesar.Guild.Allay[iii]["id_guild"]}">
                                <div class="td friend">${Caesar.Guild.Allay[iii]["name"]}</div>
                                <div class="td">
                                    <button class="full-btn full-btn-1x show-guild-prev ellipsis">${Translate.Button.MenuList.View[UserLag.language]} </button>
                                 </div>
                            </div>`;
                allaies_count++;
            }
        }

        for (var iii = 0; iii < 13 - allaies_count; iii++) {
            all_allaies += `<div class="tr">
                                    <div class="td"></div>
                                    <div class="td"></div>
                                </div>`;
        }


        var all_enemy = "";
        var enemy_count = 0;

        for (var iii = 0; iii < Caesar.Guild.Allay.length; iii++) {



            if (Number(Caesar.Guild.Allay[iii]["state"]) === 1) {
                all_enemy += `<div class="tr" data-id_guild="${Caesar.Guild.Allay[iii]["id_guild"]}">
                                <div class="td enemy">${Caesar.Guild.Allay[iii]["name"]}</div>
                                <div class="td">
                                    <button class="full-btn full-btn-1x show-guild-prev ellipsis">${Translate.Button.MenuList.View[UserLag.language]} </button>
                                 </div>
                            </div>`;
                enemy_count++;
            }
        }
        for (var iii = 0; iii < 13 - enemy_count; iii++) {
            all_enemy += `<div class="tr">
                                </div>`;
        }


        var content = ` <div class="box_content for_guild" id="guild-guild_data">
                            <div class="left-content">
                                <div class="upper">
                                    <div class="table">
                                        <div class="t-row guild-emblem-wrap">
                                            <div class="t-d">
                                                <img src="images/style/bottom-${Caesar.Guild.GuildData.slog_btm}.png" style="position: absolute">
                                                <img src="images/style/central-${Caesar.Guild.GuildData.slog_cnt}.png" style=" position: absolute">
                                                <img src="images/style/top-${Caesar.Guild.GuildData.slog_top}.png" style="position: absolute">
                                            </div>
                                        </div>
                                        <div class="t-row guild-stats-wrap">
                                            <div class="t-r">
                                                <div class="t-d"> :مدير</div>
                                                <div class="t-d">${Caesar.Guild.LeaderName}</div>
                                            </div>
                                            <div class="t-r">
                                                <div class="t-d"> : الاعضاء</div>
                                                <div class="t-d">${Caesar.Guild.GuildData.mem_num}</div>
                                            </div>
                                            <div class="t-r">
                                                <div class="t-d"> : مستوى</div>
                                                <div class="t-d">${Caesar.Guild.GuildData.lvl}</div>
                                            </div>
                                            <div class="t-r">
                                                <div class="t-d"> : برستيج</div>
                                                <div class="t-d">${Caesar.Guild.GuildData.prestige}</div>
                                            </div>
                                            <div class="t-r">
                                                <div class="t-d"> : شرف</div>
                                                <div class="t-d">${Caesar.Guild.GuildData.honor}</div>
                                            </div>
                                        </div>
                                        <p style="clear: both"></p>
                                        <div class="t-row guild-name-wrap">
                                            <h1>
                                                ${escapeHtml(Caesar.Guild.GuildData.name)}
                                            </h1>
                                        </div>
                                    </div>
                                </div>
                                <div class="down">
                                    <div class="th ellipsis"><div class="td_1 ellipsis">${Translate.Title.TH.Intro[UserLag.language]}</div></div>
                                    <p>
                                       ${escapeHtml(Caesar.Guild.GuildData.word || "لا توجد مقدمة")}
                                    </p>
                                </div>
                            </div>
                            <div class="right-content">
                                <div id="leftofright" class="pull-L">
                                    <div id="guild_domain">
                                        <img src="images/world/smallMap.jpg"/>
                                    </div>
                                </div>
                                <div id="rightofright" class="pull-R">

                                        <div class="th">
                                            <div class="td ellipsis" id="show_allay">${Translate.Title.TH.Friendly[UserLag.language]}</div>
                                            <div class="td ellipsis" id="show_enemy">${Translate.Title.TH.Hostile[UserLag.language]}</div>
                                        </div>
                                        <div id="guild_allaies">${all_allaies}</div>
                                        <div id="guild_enemy" style="display: none">${all_enemy}</div>
                                  
                                </div>
                            </div>
                        </div>`;

        return content;
    },

    getGuildMemeber: function(offset) {

        if (!offset) {
            offset = 0;
        }
        $.ajax({
            url: "api/guild.php",
            data: {
                get_guild_member: true,
                id_guild: player.guild_data.id_guild,
                id_player: ID_PLAYER,
                offset: offset,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {
                    var guild_data = JSON.parse(data);
                } else {
                    Caesar.LBase.Error(data);
                    return;
                }
                if (guild_data.length < 1) {
                    return;
                }
                var all_member = "";
                for (var iii = 0; iii < guild_data.length; iii++) {


                    all_member += ` <div class="tr" data-offset="${offset + iii}" 
                                        data-id-member="${guild_data[iii].id_player}" 
                                        data-member-rank="${guild_data[iii].rank}"
                                        data-prize-share="${guild_data[iii].prize_share}">
                    
                                        <div class="td_1 ellipsis" style="width : 17%">${escapeHtml(guild_data[iii].name)}</div>
                                        <div class="td_2 ellipsis" style="width : 12%">${guild_ranks[guild_data[iii].rank].ar_title}</div>
                                        <div class="td_3 ellipsis" style="width : 14%">${guild_data[iii].prize_share}%</div>
                                        <div class="td_4 ellipsis" style="width : 13%">${Caesar.BaseData.Promotion[guild_data[iii].porm].Title}</div>
                                        <div class="td_5 ellipsis" style="width : 16%"> ${getArabicNumbers(guild_data[iii].prestige)}</div>

                                        <div class="td_6 ellipsis" style="width : 12%">${Number(guild_data[iii].online) === 1 ? "<span style='color:#34740e'>متصل الان</span>" : lastSeen(guild_data[iii].last_seen)}</div>
                                        <div class="td_7 ellipsis" style="width : 16%">
                                            <button class="full-btn full-btn-1x pull-L show-player-profile ellipsis" data-id-player=${guild_data[iii].id_player}>${Translate.Button.MenuList.View[UserLag.language]} </button>
                                            <button class="full-btn full-btn-1x pull-R guild-mem-action-for_admins ellipsis" ${parseInt(Caesar.DPlayer.GuildData.rank) < 2 ? "disabled" : ""}>${Translate.Button.General.Action[UserLag.language]}</button>
                                            <div class="drop-down-li">
                    
                                                ${parseInt(Caesar.DPlayer.GuildData.rank) > parseInt(guild_data[iii].rank) && parseInt(guild_data[iii].rank) > 0 ? `<div id="isolate-guild-member">عزل من المنصب</div>` : ""}
                                                
                                                ${parseInt(Caesar.DPlayer.GuildData.rank) >= 5 &&
                            parseInt(guild_data[iii].rank) < 6 &&
                            parseInt(ID_PLAYER) !== parseInt(guild_data[iii].id_player) ?
                            `<div id="promote-guild-member">ترقية    &nbsp;&nbsp;&#8618;</div>` : ""}
                                                
                                                ${parseInt(Caesar.DPlayer.GuildData.rank) > parseInt(guild_data[iii].rank) ? `<div id="trade-guild-position">تبادل المناصب</div>` : ""}
                                                ${parseInt(Caesar.DPlayer.GuildData.rank) >= Number(Guild.RANK_DATA.LEADER) ? `<div class="mem-prize-percent">نسبة الجوائز</div>` : ""}
                                                ${parseInt(Caesar.DPlayer.GuildData.rank) >= 4 && parseInt(guild_data[iii].rank) === 0 ? ` <div id="fire-guild-mamber">${Translate.Button.Hero.Dismiss[UserLag.language]}</div>` : ""}
                                                ${parseInt(Caesar.DPlayer.GuildData.rank) >= 1 && parseInt(guild_data[iii].id_player) === parseInt(ID_PLAYER) && parseInt(Caesar.DPlayer.GuildData.rank) !== 6 ? ` <div id="stepdown-guild-mamber">تنحى من المنصب</div>` : ""}
                                                ${parseInt(guild_data[iii].id_player) === parseInt(ID_PLAYER) ? ` <div id="get-out-guild">خروج</div>` : ""}
                                                
                                                
                                            </div>
                                        </div>
                                    </div>`;
                }

                for (var iii = 0; iii < 10 - guild_data.length; iii++) {
                    all_member += ` <div class="tr" >

                                    </div>`;
                }

                $("#AFTER-AJAX-allMember").html(all_member);

                /*show invited list*/


            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });
    },
    content_forRelation: function() {

        var guild_data;
        var content = ` <div class="box_content for_guild" id="guild-g_relation">
                            <div class="left-content">
                                <div class="upper" id="join-req-list">
                                    <div class="th"><div class="td_1 ellipsis">${Translate.Title.TH.PendingApplicationApproval[UserLag.language]}</div></div>
                                    <div  class="search_res" style="display: block;">
                                        <ul id="AFTER-AJAX-join-req-mem">

                                        </ul>
                                    </div>
                                </div>
                                <div class="down" id="invited-list">
                                    <div class="th">
                                        <div class="td_1 ellipsis">${Translate.Title.TH.Invite[UserLag.language]}</div>
                                    </div>
                                    <div  class="search_res" style="display: block;">
                                        <ul id="AFTER-AJAX-invited-mem"> 

                                        </ul>
                                    </div>

                                </div>
                            </div>
                            <div class="right-content">
                                <div class="left-content full">  

                                    <div class="th">
                                        <div class="td_1 ellipsis" style="width : 17%">${Translate.Title.TH.Member[UserLag.language]}</div>
                                        <div class="td_2 ellipsis" style="width : 12%">${Translate.Title.TH.Post[UserLag.language]}</div>
                                        <div class="td_2 ellipsis" style="width : 14%">${Translate.Title.TH.PrizeShare[UserLag.language]}</div>
                                        <div class="td_3 ellipsis" style="width : 13%">${Translate.Title.TH.Ranking[UserLag.language]}</div>
                                        <div class="td_5 ellipsis" style="width : 16%">${Translate.Title.TH.Prestige[UserLag.language]}</div>
                                        <div class="td_6 ellipsis" style="width : 12%">${Translate.Title.TH.LastSeen[UserLag.language]}</div>
                                        <div class="td_7 ellipsis" style="width : 16%">${Translate.Button.General.Action[UserLag.language]}</div>
                                    </div>
                                    <div id="AFTER-AJAX-allMember"></div>
                                </div>  

                            </div>
                            <div class="right-content-footer" >  
                                <div class="buttons">  
                                    <ul>  
                                        <li>  
                                            <div class="full-btn full-btn-2x">  
                                                ${Translate.Button.MenuList.ViewLeagueRank[UserLag.language]}  
                                            </div>  
                                        </li> 
                                        <li>
                                            <div class="nav_icon flex" id="navigate-member-guild-list">
                                                <button data-move="most-left" class="left move_g_page most-left-btn pull-L"></button>
                                                <button data-move="left"  class="left move_g_page left-btn pull-L"></button>
                                                <h1> 1/${Math.ceil(Caesar.Guild.GuildData.mem_num / 10)}</h1>
                                                <button data-move="most-right"  class="right move_g_page pull-R most-right-btn"></button>
                                                <button data-move="right"  class="right move_g_page pull-R right-btn"></button>
                                            </div>
                                        </li>

                                        <li id="nav_input" class="flex">  
                                            <input type="text" class="input">
                                            <div class="full-btn full-btn-1x ellipsis">  
                                                ${Translate.Button.General.GoTo[UserLag.language]}   
                                            </div>
                                        </li>

                                        <li id="search_select" style=" width: 85px;">  
                                            <select>
                                                <option selected="">الاسم</option>
                                            </select>
                                        </li>
                                        <li id="nav_search" class="flex"> 
                                            <input type="text" class="input">
                                            <div class="full-btn full-btn-1x ellipsis">  
                                                ${Translate.Button.General.Search[UserLag.language]}
                                            </div>
                                        </li>

                                    </ul>  
                                </div>  

                            </div> 
                        </div>`;

        $(".for_guild").replaceWith(content);
        showInVitedMembers();
        this.getGuildMemeber(0);
    },

    content_forUpgrade: function() {

        var guild_data;
        $.ajax({
            url: "api/guild.php",
            data: {
                get_guild_res: true,
                id_guild: player.guild_data.id_guild,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {
                if (isJson(data)) {
                    var guild_data = JSON.parse(data);
                } else {
                    Caesar.LBase.Error(data);
                    return;
                }

                var content = `  <div class="box_content for_guild up_guild">
                            <div class="left-content">
                                <div class="upper">
                                    <div class="banner-red">تطوير الحلف</div>
                                    
                                    <div class="guild-banner">
                                        <div id="guild-lvl">${getArabicNumbers(guild_data.lvl)}</div>
                                        <img src="images/style/bottom-${Caesar.Guild.GuildData.slog_btm}.png">
                                        <img src="images/style/central-${Caesar.Guild.GuildData.slog_cnt}.png" >
                                        <img src="images/style/top-${Caesar.Guild.GuildData.slog_top}.png">
                                    </div>
                                </div>
                                <button class="full-btn  full-btn-2x" id="upgrade_guild" ${Guild.isUpgradable(guild_data) ? "" : "disabled"}>
                                    ${Translate.Button.General.Upgrade[UserLag.language]}
                                </button>

                            </div>
                            <div class="right-content">
                                <div class="left pull-L">
                                    <table border="1">
                                        <thead>
                                            <tr class="table-title-row">
                                                <th colspan="6" class="th guild-upgrade-table-header">
                                                    ${guild_data.lvl < 10 ? "المواد المطلوبة لتطوير الحلف" : "لا يمكنك تطوير الحلف بالموارد مرة اخرى"}
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <img src="images/icons/resource/food.png"/>
                                                </td>
                                                <td class="${guild_data.food >= guild_data.lvl * 1250000 ? 'enough' : 'not_enough'}">
                                                    ${guild_data.lvl < 10 ? getArabicNumbers(guild_data.lvl * 1250000) : "----"}
                                                </td>
                                                <td>
                                                    <img src="images/icons/resource/stone.png"/>
                                                </td>
                                                <td class="${guild_data.stone >= guild_data.lvl * 1250000 ? 'enough' : 'not_enough'}">
                                                    ${guild_data.lvl < 10 ? getArabicNumbers(guild_data.lvl * 1250000) : "----"}
                                                </td>
                                                <td>
                                                    <img src="images/icons/resource/coin.png"/>
                                                </td>
                                                <td class="${guild_data.coin >= guild_data.lvl * 1000000 ? 'enough' : 'not_enough'}">
                                                    ${guild_data.lvl < 10 ? getArabicNumbers(guild_data.lvl * 1000000) : "----"}
                                                </td>
                                            </tr>
                                            <tr>
                                               <td>
                                                    <img src="images/icons/resource/wood.png"/>
                                                </td>
                                                <td class="${guild_data.wood >= guild_data.lvl * 1250000 ? 'enough' : 'not_enough'}">
                                                    ${guild_data.lvl < 10 ? getArabicNumbers(guild_data.lvl * 1250000) : "----"}
                                                </td>
                                                <td>
                                                    <img src="images/icons/resource/metal.png"/>
                                                </td>
                                                <td class="${guild_data.metal >= guild_data.lvl * 1250000 ? 'enough' : 'not_enough'}">
                                                    ${guild_data.lvl < 10 ? getArabicNumbers(guild_data.lvl * 1250000) : "----"}
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                    <div class="up_with_mat">
                                        <button class="full-btn pull-L" id="up_with_mat">
                                            <img src="images/icons/pluse.png">
                                            ${Translate.Button.General.Use[UserLag.language]}
                                        </button>
                                        <h1 class="pull-R">
                                           (استعمال احد شعارات الحلف لتطوير الحلف) 
                                        </h1>
                                    </div>
                                </div>
                                <div class="right pull-R ">
                                    <h1 class="header-2 th">
                                        المستوى الحالى
                                    </h1>
                                    <div>
                                        <p>
                                            عدد اعضاء الحلف الحالى هم ${getArabicNumbers(guild_data.mem_num)} عضو
                                            سعة الحلف الاجمالية ${getArabicNumbers(guild_data.lvl * 10)} عضو 
                                            سعة كل مورد من الطعام والخشب والحجر والحديد ${getArabicNumbers(guild_data.lvl * 1250000)}
                                            وسعة العملات ${getArabicNumbers(guild_data.lvl * 1000000)}
                                        </p>
                                    </div>
                                </div>

                            </div>
                            <div class="right-content-footer up_guild_footer" >
                                <div class="guild-deposit-section">
                                    <div class="guild-deposit-header">
                                        <span class="deposit-title">إيداع الموارد في خزينة الحلف</span>
                                    </div>
                                    <div class="guild-deposit-body">
                                        <div class="guild-deposit-btn-wrap">
                                            <button class="full-btn full-btn-3x" id="guild-donate">
                                                ${Translate.Button.MenuList.Deposite[UserLag.language]}
                                            </button>
                                        </div>
                                        <ol id="input-guild-donate" class="guild-deposit-cards">
                                            <li class="guild-deposit-card">
                                                <div class="card-icon"><img src="images/icons/resource/food.png" alt="طعام"></div>
                                                <div class="card-label">طعام</div>
                                                <div class="card-stored" data-resource="food" data-count="${guild_data.food}" title="رصيد الحلف">${getArabicNumbers(guild_data.food)}</div>
                                                <input type="text" value="0" class="only_num numeric input" min="0" data-resource="food" max="${Math.max(0, Math.min(Math.floor(Caesar.CurrentCity.City.food), guild_data.lvl * 1250000 - guild_data.food))}" step="${Math.floor(Caesar.CurrentCity.City.food)}"/>
                                            </li>
                                            <li class="guild-deposit-card">
                                                <div class="card-icon"><img src="images/icons/resource/wood.png" alt="خشب"></div>
                                                <div class="card-label">خشب</div>
                                                <div class="card-stored" data-resource="wood" data-count="${guild_data.wood}" title="رصيد الحلف">${getArabicNumbers(guild_data.wood)}</div>
                                                <input type="text" value="0" class="only_num numeric input" min="0" data-resource="wood" max="${Math.max(0, Math.min(Math.floor(Caesar.CurrentCity.City.wood), guild_data.lvl * 1250000 - guild_data.wood))}" step="${Math.floor(Caesar.CurrentCity.City.wood)}"/>
                                            </li>
                                            <li class="guild-deposit-card">
                                                <div class="card-icon"><img src="images/icons/resource/stone.png" alt="حجر"></div>
                                                <div class="card-label">حجر</div>
                                                <div class="card-stored" data-resource="stone" data-count="${guild_data.stone}" title="رصيد الحلف">${getArabicNumbers(guild_data.stone)}</div>
                                                <input type="text" value="0" class="only_num numeric input" min="0" data-resource="stone" max="${Math.max(0, Math.min(Math.floor(Caesar.CurrentCity.City.stone), guild_data.lvl * 1250000 - guild_data.stone))}" step="${Math.floor(Caesar.CurrentCity.City.stone)}"/>
                                            </li>
                                            <li class="guild-deposit-card">
                                                <div class="card-icon"><img src="images/icons/resource/metal.png" alt="حديد"></div>
                                                <div class="card-label">حديد</div>
                                                <div class="card-stored" data-resource="metal" data-count="${guild_data.metal}" title="رصيد الحلف">${getArabicNumbers(guild_data.metal)}</div>
                                                <input type="text" value="0" class="only_num numeric input" min="0" data-resource="metal" max="${Math.max(0, Math.min(Math.floor(Caesar.CurrentCity.City.metal), guild_data.lvl * 1250000 - guild_data.metal))}" step="${Math.floor(Caesar.CurrentCity.City.metal)}"/>
                                            </li>
                                            <li class="guild-deposit-card">
                                                <div class="card-icon"><img src="images/icons/resource/coin.png" alt="عملات"></div>
                                                <div class="card-label">عملات</div>
                                                <div class="card-stored" data-resource="coin" data-count="${guild_data.coin}" title="رصيد الحلف">${getArabicNumbers(guild_data.coin)}</div>
                                                <input type="text" value="0" class="only_num numeric input" min="0" data-resource="coin" max="${Math.max(0, Math.min(Math.floor(Caesar.CurrentCity.City.coin), guild_data.lvl * 1000000 - guild_data.coin))}" step="${Math.floor(Caesar.CurrentCity.City.coin)}"/>
                                            </li>
                                        </ol>
                                    </div>
                                </div>
                            </div> 
                        </div>`;

                $(".for_guild").replaceWith(content);
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });


    },

    isUpgradable(guild_data) {

        if (Number(guild_data.lvl) >= 10) {
            return false;
        }

        if (parseInt(Caesar.DPlayer.GuildData.rank) < 4) {

            return false;

        } else if (guild_data.food < guild_data.lvl * 1250000) {

            return false;

        } else if (guild_data.wood < guild_data.lvl * 1250000) {

            return false;

        } else if (guild_data.metal < guild_data.lvl * 1250000) {

            return false;

        } else if (guild_data.stone < guild_data.lvl * 1250000) {

            return false;

        } else if (guild_data.coin < guild_data.lvl * 1000000) {

            return false;

        }

        return true;


    }




};

$(document).on("PlayerReady", "html", function() {
    Guild.getGuildData();
});


const guild_ranks = {
    "0": {
        "ar_title": "عضو عادى"
    },
    "1": {
        "ar_title": "عضو رسمى"
    },
    "2": {
        "ar_title": "عضو كبير"
    },
    "3": {
        "ar_title": "المستشار"
    },
    "4": {
        "ar_title": "الوزير"
    },
    "5": {
        "ar_title": "نائب المدير"
    },
    "6": {
        "ar_title": " المدير"
    }

};
Guild.RANK_DATA = {
    NORMAL_MEM: 0,
    SENIOR_MEM: 1,
    OLD_MEM: 2,
    SUPERVISOR: 3,
    MENSTER: 4,
    DEPUTY: 5,
    LEADER: 6

};

/*
 * 
 * GUILD MATRIAL DONAtE
 * 
 */

$(document).on("click", "#guild-donate", function() {

    var food = parseInt($('#input-guild-donate input[data-resource="food"]').val()) || 0;
    var wood = parseInt($('#input-guild-donate input[data-resource="wood"]').val()) || 0;
    var stone = parseInt($('#input-guild-donate input[data-resource="stone"]').val()) || 0;
    var metal = parseInt($('#input-guild-donate input[data-resource="metal"]').val()) || 0;
    var coin = parseInt($('#input-guild-donate input[data-resource="coin"]').val()) || 0;
    var guildData = Caesar.Guild.GuildData;
    var materialCapacity = Number(guildData.lvl) * 1250000;
    var coinCapacity = Number(guildData.lvl) * 1000000;

    if (Number(guildData.food) + food > materialCapacity
        || Number(guildData.wood) + wood > materialCapacity
        || Number(guildData.stone) + stone > materialCapacity
        || Number(guildData.metal) + metal > materialCapacity
        || Number(guildData.coin) + coin > coinCapacity) {
        alert_box.confirmMessage("تجاوزت سعة موارد الحلف المتاحة");
        return;
    }

    if (food + wood + stone + metal + coin < 10000) {

        alert_box.confirmMessage("لا يمكنك التبرع باقل من 10 الاف  مورد");
        return;

    }
    var idCity = Caesar.CurrentCity.City.id_city;

    $.ajax({

        url: `${API_URL}/api/AGuild/donateRes`,
        data: {
            idCity: idCity,
            food: food,
            wood: wood,
            stone: stone,
            metal: metal,
            coin: coin,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer

        },
        type: 'POST',
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {

                Caesar.City.getCity(idCity).City = JsonObject.CityRes;
                Caesar.Guild.GuildData = JsonObject.GuildData.GuildData;
                Caesar.Guild.Allay = JsonObject.GuildData.Allay;
                Caesar.Guild.LeaderName = JsonObject.GuildData.leaderName;
                Caesar.Guild.prizeShare = JsonObject.GuildData.prizeShare;

                /* zero the inputs*/
                $('#input-guild-donate input').val("0");

                city_profile.refresh_resource_view();
                city_profile.refresh_army_view();
                /*refresh the view*/
                resourcesRefresh();

                /*  refresh  the data in page*/
                Guild.content_forUpgrade();

            } else if (JsonObject.state === "error_guild_capacity") {
                alert_box.confirmMessage("تجاوزت سعة موارد الحلف المتاحة");
            } else if (JsonObject.state === "error_min_donation") {
                alert_box.confirmMessage("لا يمكنك التبرع بأقل من 10 آلاف مورد");
            } else if (JsonObject.state === "error_not_enough_resources") {
                alert_box.confirmMessage("لا تمتلك موارد كافية في المدينة");
            } else {
                Caesar.LBase.Error(data);
            }

        },
        error: function(jqXHR, textStatus, errorThrown) {
            Caesar.LBase.Error(jqXHR.responseText || errorThrown || textStatus);
        }

    });

});


$(document).on("click", "#creat_guild", function() {

    var box = `  <div id="alert_container" class="bg-general" style=" position:fixed; width: 560px; 
                        z-index:1000;left: 50%;margin-left: -280px; top: 150px; 
                        height:318px"> 
                    <div id="alert_head">    
                        <div>        
                            <img src="images/panner/king_name.png">    
                        </div>       
                        <div id="alert-title">
                             انشاء حلف
                        </div>            
                        <img src="images/btns/close_b.png" class="img-sml close-alert_container">
                    </div>
                    <div id="alert_box" class="guild_creat" >        
                        <div class="row-one">
                            <div class="pull-L left">
                                <div class="guild_slogan" >
                                    <img src="images/style/bottom-1.png" data-place="bottom" data-cur_image="1">
                                    <img src="images/style/central-1.png" data-place="middle" data-cur_image="1">
                                    <img src="images/style/top-1.png" data-place="top" data-cur_image="1">
                                        
                                </div>
                            </div>
                            <div class="pull-R right">
                                <div class="nav_icon">
                                    <div class="pull-L loop-guild-slogan left-btn" data-direction="left" data-place="top"></div>
                                    <h1>1/21</h1>
                                    <div class="pull-R loop-guild-slogan right-btn" data-direction="right" data-place="top"></div>
                                </div>
                                <div class="nav_icon">
                                    <div class="pull-L loop-guild-slogan left-btn" data-direction="left"  data-place="middle"></div>
                                    <h1>1/4</h1>
                                    <div class="pull-R loop-guild-slogan right-btn"  data-direction="right"  data-place="middle"></div>

                                </div>
                                <div class="nav_icon">
                                    <div class="pull-L loop-guild-slogan left-btn" data-direction="left"  data-place="bottom"></div>
                                    <h1>1/5</h1>
                                    <div class="pull-R loop-guild-slogan right-btn" data-direction="right" data-place="bottom"></div>

                                </div>
                            </div>
                        </div>  
                        <div class="row-two bg-btn-blu" style="background-size: 105% 123%;
                                            background-position: center;
                                            background-repeat: no-repeat;
                                            background-position-y: 0px;">
                            <input type="text" class="input" placeholder="اسم الحلف" id="guild-name"/>
                        </div>
                        <div class="row-three">        
                            <div class="confim-btn">            
                                <button id="conf_creat_guild" class="full-btn full-btn-2x enter">تأكيد وإنشاء</button>    

                            </div>    
                        </div>
                    </div>    
                </div>`;

    $("body").append(box);
    $("#select_from").remove();
});


/*
 * 
 * player   change the slogan
 * 
 */

$(document).on("click", ".loop-guild-slogan", function() {

    var direction = $(this).data("direction");
    var place = $(this).data("place");
    var counter;
    if (direction === "right") {

        if (place === "top") {

            if (parseInt($(".guild_slogan img:last").attr("data-cur_image")) < 21) {

                var next_img = `images/style/top-${parseInt($(".guild_slogan img:last").attr("data-cur_image")) + 1}.png`;
                counter = parseInt($(".guild_slogan img:last").attr("data-cur_image")) + 1;

            } else {

                var next_img = `images/style/top-21.png`;
                counter = 21;

            }

            $(".guild_slogan img:last").attr("src", next_img);
            $(".guild_slogan img:last").attr("data-cur_image", counter);
            $(".guild_creat .nav_icon:first h1").html(getArabicNumbers(counter) + "/" + getArabicNumbers(21));

        } else if (place === "bottom") {


            if (parseInt($(".guild_slogan img:first").attr("data-cur_image")) < 5) {

                var next_img = `images/style/bottom-${parseInt($(".guild_slogan img:first").attr("data-cur_image")) + 1}.png`;
                counter = parseInt($(".guild_slogan img:first").attr("data-cur_image")) + 1;

            } else {

                var next_img = `images/style/bottom-5.png`;
                counter = 5;

            }

            $(".guild_slogan img:first").attr("src", next_img);
            $(".guild_slogan img:first").attr("data-cur_image", counter);
            $(".guild_creat .nav_icon:nth-child(3) h1").html(getArabicNumbers(counter) + "/" + getArabicNumbers(5));


        } else if (place === "middle") {


            if (parseInt($(".guild_slogan img:nth-child(2)").attr("data-cur_image")) < 4) {

                var next_img = `images/style/central-${parseInt($(".guild_slogan img:nth-child(2)").attr("data-cur_image")) + 1}.png`;
                counter = parseInt($(".guild_slogan img:nth-child(2)").attr("data-cur_image")) + 1;

            } else {

                var next_img = `images/style/central-4.png`;
                counter = 4;

            }

            $(".guild_slogan img:nth-child(2)").attr("src", next_img);
            $(".guild_slogan img:nth-child(2)").attr("data-cur_image", counter);
            $(".guild_creat .nav_icon:nth-child(2) h1").html(getArabicNumbers(counter) + "/" + getArabicNumbers(4));

        }


    } else {


        if (place === "top") {

            if (parseInt($(".guild_slogan img:last").attr("data-cur_image")) > 1) {

                var next_img = `images/style/top-${parseInt($(".guild_slogan img:last").attr("data-cur_image")) - 1}.png`;
                counter = parseInt($(".guild_slogan img:last").attr("data-cur_image")) - 1;

            } else {

                var next_img = `images/style/top-1.png`;
                counter = 1;

            }

            $(".guild_slogan img:last").attr("src", next_img);
            $(".guild_slogan img:last").attr("data-cur_image", counter);
            $(".guild_creat .nav_icon:first h1").html(getArabicNumbers(counter) + "/" + getArabicNumbers(21));

        } else if (place === "bottom") {


            if (parseInt($(".guild_slogan img:first").attr("data-cur_image")) > 1) {

                var next_img = `images/style/bottom-${parseInt($(".guild_slogan img:first").attr("data-cur_image")) - 1}.png`;
                counter = parseInt($(".guild_slogan img:first").attr("data-cur_image")) - 1;

            } else {

                var next_img = `images/style/bottom-1.png`;
                counter = 1;

            }

            $(".guild_slogan img:first").attr("src", next_img);
            $(".guild_slogan img:first").attr("data-cur_image", counter);
            $(".guild_creat .nav_icon:nth-child(3) h1").html(getArabicNumbers(counter) + "/" + getArabicNumbers(5));


        } else if (place === "middle") {


            if (parseInt($(".guild_slogan img:nth-child(2)").attr("data-cur_image")) > 1) {

                var next_img = `images/style/central-${parseInt($(".guild_slogan img:nth-child(2)").attr("data-cur_image")) - 1}.png`;
                counter = parseInt($(".guild_slogan img:nth-child(2)").attr("data-cur_image")) - 1;

            } else {

                var next_img = `images/style/central-1.png`;
                counter = 1;

            }

            $(".guild_slogan img:nth-child(2)").attr("src", next_img);
            $(".guild_slogan img:nth-child(2)").attr("data-cur_image", counter);
            $(".guild_creat .nav_icon:nth-child(2) h1").html(getArabicNumbers(counter) + "/" + getArabicNumbers(4));

        }



    }




});



