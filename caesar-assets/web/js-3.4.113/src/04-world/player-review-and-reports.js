function showPlayerProfile(id_player) {
    $(".player-profile-overlay").remove();

    $.ajax({

        url: "api/player.php",
        data: {

            GET_PLAYER_DETAIL: true,
            id_player: id_player

        },
        type: 'GET',
        beforeSend: function(xhr) {
            var player_review = `<div id="over_lay" class="player-profile-overlay">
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
                                                        <img src="${Caesar.BaseData.HeroAvatar[1]}" id="A-A-P-image"/>
                                                    </div>

                                                </div>
                                                <div class="right pull-R">
                                                    <div class="th ellipsis">
                                                        ${Translate.Title.TH.League[UserLag.language]}
                                                    </div>
                                                    <div class="trow bg-btn-blu" id="A-A-P-guild">
                                                       ----
                                                    </div>
                                                    <div class="th ellipsis">
                                                        ${Translate.Title.TH.NobleRank[UserLag.language]}
                                                    </div>
                                                    <div class="trow bg-btn-blu" id="A-A-P-promotion">
                                                       ----
                                                    </div>
                                                    <div class="th ellipsis">
                                                        ${Translate.Title.TH.Ranking[UserLag.language]}
                                                    </div>
                                                    <div class="trow bg-btn-blu" id="A-A-P-rank">
                                                       ----
                                                    </div>
                                                </div>
                                                <p style="clear: both"></p>
                                                <h1 class="player-name" id="A-A-P-name">-----</h1>
                                            </div>
                                            <div class="down">
                                                <div class="th ellipsis">${Translate.Title.TH.Info[UserLag.language]}</div>
                                                <div class="li" style="margin-top: 15px;">
                                                    <div class="li-d pull-L bg-btn-blu">
                                                        <div class="image pull-L">
                                                            <img src="images/icons/prestige.png"/>
                                                        </div>
                                                        <div class="title pull-R  " id="A-A-P-prestige">
                                                           ------
                                                        </div>
                                                    </div>
                                                    <div class="li-d pull-R bg-btn-blu">
                                                        <div class="image pull-L">
                                                            <img src="images/icons/honor.png"/>
                                                        </div>
                                                        <div class="title pull-R " id="A-A-P-honor">
                                                            ----
                                                        </div>
                                                    </div>


                                                </div>
                                                <div class="li buttons" style="margin-top: 15px; width: 95%">
                                                    <div class="li-d pull-L bg-btn-red pointer" id="profile-send-msg" data-id-player="${id_player}">
                                                        <div class="image pull-L">
                                                            <img src="images/icons/message.png"/>
                                                        </div>
                                                        <div class="title pull-R">
                                                            ارسال رسالة
                                                        </div>
                                                    </div>
                                                    <div class="li-d pull-R bg-btn-red pointer" id="profile-add-friend" data-id-player="${id_player}">
                                                        <div class="image pull-L">
                                                            <img src="images/icons/friend.png"/>
                                                        </div>
                                                        <div class="title pull-R">
                                                            اضافة صديق
                                                        </div>
                                                    </div>
                                                </div>

                                                <span style="clear: both"></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>`;

            $("body").append(player_review);
        },
        success: function(data, textStatus, jqXHR) {

            var json_data = JSON.parse(data);

            $("#A-A-P-image").attr("src", Caesar.BaseData.HeroAvatar[json_data.avatar]);
            $("#A-A-P-guild").text(json_data.guild || "----");
            $("#A-A-P-promotion").text(getPromotionTitle(json_data.porm));
            $("#A-A-P-rank").html(getArabicNumbers(json_data.rank));
            $("#A-A-P-name").html(json_data.name);
            $("#A-A-P-prestige").html(getArabicNumbers(json_data.prestige));
            $("#A-A-P-honor").html(getArabicNumbers(json_data.honor));
            $("#profile-send-msg").attr("data-player-name", json_data.name || "");
            $("#profile-add-friend").attr("data-player-name", json_data.name || "");

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });




}

$(document).on("click", "#profile-send-msg", function() {
    var playerId = $(this).attr("data-id-player");
    var playerName = $(this).attr("data-player-name") || $("#A-A-P-name").text().trim();
    if (playerName === "-----") {
        playerName = "";
    }
    $(".player-profile-overlay").remove();

    var dialog_box = menu_bar.dialogBox(
        Translate.Title.MenuList.Mail[UserLag.language],
        NavBar.Mail,
        message.dialogBoxcontent_msgWrite({
            name: playerName,
            id: playerId
        }),
        0,
        "centered-left-nav"
    );

    dialogBoxShow(dialog_box, function() {
        $("#dialg_box").attr("type", "messages");
    });
});

$(document).on("click", "#profile-add-friend", function() {
    var id_friend = $(this).attr("data-id-player");
    if (!id_friend || (typeof ID_PLAYER !== "undefined" && parseInt(id_friend) === parseInt(ID_PLAYER))) {
        alert_box.confirmMessage("لا يمكنك إضافة نفسك كصديق");
        return;
    }

    $.ajax({
        url: "api/player.php",
        data: {
            add_friend: true,
            id_friend: id_friend,
            id_player: typeof ID_PLAYER !== "undefined" ? ID_PLAYER : 0,
            token: typeof TOKEN !== "undefined" ? TOKEN : ""
        },
        type: 'POST',
        success: function(data) {
            try {
                var json = typeof data === 'string' ? JSON.parse(data) : data;
                if (json.state === 'ok') {
                    alert_box.succesMessage(json.message || "تم إرسال طلب الصداقة بنجاح");
                } else {
                    alert_box.confirmMessage(json.message || "حدث خطأ أثناء إرسال طلب الصداقة");
                }
            } catch (e) {
                alert_box.confirmMessage("حدث خطأ أثناء معالجة الطلب");
            }
        },
        error: function() {
            alert_box.confirmMessage("فشل الاتصال بالخادم");
        }
    });
});


$(document).on("click", "#send-g-msg", function() {


    var dialog_box = menu_bar.dialogBox(
        Translate.Title.MenuList.Mail[UserLag.language],
        NavBar.Mail,
        message.dialogBoxcontent_msgWrite({
            name: Translate.Button.Chat.League[UserLag.language],
            id: null
        }),
        0,
        "centered-left-nav");

    dialogBoxShow(dialog_box, function() {
        $("#dialg_box").attr("type", "messages");
    });



});

$(document).on("click", "#send_mail_to_guild", function() {


    var subject = $("#subject_to_mail").val();
    var body = $(".msg_body textarea").val();


    if ($.trim(subject) === "") {
        alert_box.confirmMessage("يجب ان تكون الرسالة بعنوان اكتب اسم موضوع الرسالة");
        return;
    } else if ($.trim(body) === "") {
        alert_box.confirmMessage("لا يمكنك ارسال رسالة فارغة");
        return;
    } else {

        $.ajax({

            url: "api/message.php",
            data: {
                SEND_GUILD_MAIL: true,
                id_from: ID_PLAYER,
                body: body,
                subject: subject,
                token: TOKEN
            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {
                alert_box.succesMessage("تم ارسال الرسالة بنجاح");
                $("#search_by_name").val("");
                $("#subject_to_mail").val("");
                $(".msg_body textarea").val("");
                if (typeof refreshMsg === "function") refreshMsg();
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });

    }

});


/*<button class="full-btn full" id="back_msg_income"  data-parent-offset="${offset_parent}">*/

$(document).on("click", "#back_msg", function() {


    var back_offset = $(this).attr("data-parent-offset");
    var msg_for = $(this).attr("data-msg-for");


    switch (msg_for) {

        case "msg_income":

            message.dialogBoxcontent_msgIncome(parseInt(back_offset));

            break;
        case "battel_report":

            message.dialogBoxContent_battelReport(parseInt(back_offset));

            break;
        case "msg_diff":

            message.dialogBoxcontent_msgDiff(parseInt(back_offset));

            break;

        case "msg_out":

            message.dialogBoxcontent_msgOutcome(parseInt(back_offset));

            break;

        case "spy_report":

            message.dialogBoxContent_spyReport(parseInt(back_offset));

            break;



    }
    $("#dialg_box  .nicescroll-rails").remove();
});

$(document).on("click", "#get-out-of-msgout", function() {

    $(".nav_bar .left-nav li:first").click();

});

$(document).on("click", ".show_battel_report", function() {

    var id_report = $(this).parents(".tr").attr("id_report");
    var parent_offset = $(".for_msg .tr:first").attr("db_offset");
    var seen = $(this).parents(".tr").attr("data-seen");

    var data_obj = {

        time_stamp: $(this).parents(".tr").attr("data-time-stamp"),
        x_coord: $(this).parents(".tr").attr("data-x-coord"),
        y_coord: $(this).parents(".tr").attr("data-y-coord"),
        target_type: $(this).parents(".tr").attr("data-target-type"),
        id_report: id_report

    };


    $.ajax({
        url: "api/battelReport.php",
        data: {
            report_detail: true,
            id_report: id_report,
            id_player: ID_PLAYER,
            token: TOKEN
        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {
            if (Number(seen) === 0) {
                PLAYER_NOTIF.msg_report--;
                Fixed.refreshPlayerNotif();

            }
            if (isJson(data)) {
                var detailObj = typeof data === "string" ? JSON.parse(data) : data;
                $(".box_content").replaceWith(getReportContent(detailObj, data_obj, parent_offset));
                $("#battel-detail").niceScroll(SCROLL_BAR_PROP);
            } else {
                Caesar.LBase.Error(data);
            }


        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });
});



message.contentForSpyReport = function(json_data, data_obj, parent_offset) {

    if (Number(data_obj.seen) === 0) {
        PLAYER_NOTIF.spy_report--;
        Fixed.refreshPlayerNotif();
    }
    if (json_data.side === "victim") {

        return `<div id="spy-report" class="box_content for_msg" >
                    <div class="left-content full">
                        <div id="city-spy-report" class="spy-report">
                            <div class="paragraph">${json_data.content}</div>
                        </div>
                    </div>
                    <div class="right-content-footer" rank_for="players">  
                        <div class="buttons">  
                            <ul>  
                                <li id="back_to_msg" style=" float: right; width: 85px; margin-right: 50px;">  
                                    <button class="full-btn full-btn-3x full" id="back_msg" data-parent-offset="${parent_offset}" data-msg-for="spy_report">
                                        عودة
                                    </button>
                                </li>
                                <li style=" float: right; width: 85px; margin-right: 10px;">  

                                </li>

                            </ul>  
                        </div>  
                    </div> 
                <div>`;
    }


    return `<div id="spy-report" class="box_content for_msg" >
                <div class="left-content full">
                    
                    <div id="city-spy-report" class="spy-report">
                        
                        <div class="report">
                            <div id="city-resource">
                                <div class="title banner-red">
                                    موارد  المدينة
                                </div>
                                <hr style="width: 70%"/>
                                <ul>
                                    <li>
                                        <img src="images/icons/resource/food.png"/>
                                        <label>${json_data.food_res}</label>
                                    </li>
                                    <li>
                                        <img src="images/icons/resource/wood.png"/>
                                        <label>${json_data.wood_res}</label>
                                    </li>
                                    <li>
                                        <img src="images/icons/resource/stone.png"/>
                                        <label>${json_data.stone_res}</label>
                                    </li>
                                    <li>
                                        <img src="images/icons/resource/metal.png"/>
                                        <label>${json_data.metal_res}</label>
                                    </li>
                                    <li>
                                        <img src="images/icons/resource/coin.png"/>
                                        <label>${json_data.coin_res}</label>
                                    </li>
                                </ul>
                            </div>
                            <hr style="width: 80%; margin-top: 10px; margin-bottom: 5px;"/>
                            <div id="spy-report-city-floor">
                                <div id="hill">
                                    <div class="building-unit" style="left: 320px; top: 131px;">
                                        <img class="building" src="images/city/palace.png" style="width: 90px;">
                                        <div class="lvl">${json_data.palace.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 162px; top: 151px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_1.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_1.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 122px; top: 163px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_2.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_2.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 208px; top: 156px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_3.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_3.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 177px; top: 168px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_4.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_4.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 146px; top: 177px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_5.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_5.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 251px; top: 165px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_6.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_6.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 222px; top: 178px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_7.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_7.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 191px; top: 188px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_8.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_8.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 160px; top: 198px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_9.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_9.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 265px; top: 184px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_10.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_10.split("-")[1]}</div>
                                    </div>

                                    <div class="building-unit" style="left: 203px; top: 209px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_11.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_11.split("-")[1]}</div>
                                    </div>

                                    <div class="building-unit" style="left: 233px; top: 197px;">
                                        <img class="building" src="${BuildingConstData[json_data.hill_12.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.hill_12.split("-")[1]}</div>
                                    </div>
                                </div>
                                <div id="under-wall">
                                    <div class="building-unit" style="left: 199px; top: 25px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_1.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_1.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 168px; top: 65px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_2.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_2.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 169px; top: 40px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_3.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_3.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 229px; top: 88px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_4.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_4.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 263px; top: 75px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_5.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_5.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 199px; top: 51px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_6.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_6.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 230px; top: 40px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_7.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_7.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 139px; top: 51px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_8.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_8.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 259px; top: 52px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_9.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_9.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 293px; top: 63px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_10.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_10.split("-")[1]}</div>
                                    </div>

                                    <div class="building-unit" style="left: 226px; top: 64px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_11.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_11.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 199px; top: 77px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_wall_12.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_wall_12.split("-")[1]}</div>
                                    </div>
                                </div>
                                <div id="under-palace">
                                    <div class="building-unit" style="left: 456px; top: 216px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_1.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_1.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 425px; top: 202px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_2.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_2.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 484px; top: 202px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_3.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_3.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 361px; top: 177px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_4.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_4.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 393px; top: 165px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_5.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_5.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 458px; top: 188px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_6.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_6.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 484px; top: 176px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_7.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_7.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 513px; top: 189px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_8.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_8.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 453px; top: 163px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_9.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_9.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 422px; top: 152px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_10.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_10.split("-")[1]}</div>
                                    </div>

                                    <div class="building-unit" style="left: 426px; top: 175px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_11.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_11.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 395px; top: 188px;">
                                        <img class="building" src="${BuildingConstData[json_data.under_palace_12.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.under_palace_12.split("-")[1]}</div>
                                    </div>
                                </div>
                                <div id="light-house">
                                   
                                     <div class="building-unit" style="left: 546px; top: 120px;">
                                        <img class="building" src="${BuildingConstData[json_data.light_house_1.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.light_house_1.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 514px; top: 134px;">
                                        <img class="building" src="${BuildingConstData[json_data.light_house_2.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.light_house_2.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 547px; top: 148px;">
                                        <img class="building" src="${BuildingConstData[json_data.light_house_3.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.light_house_3.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 548px; top: 174px;">
                                        <img class="building" src="${BuildingConstData[json_data.light_house_4.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.light_house_4.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 535px; top: 100px;">
                                        <img class="building" src="${BuildingConstData[json_data.light_house_5.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.light_house_5.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 484px; top: 147px;">
                                        <img class="building" src="${BuildingConstData[json_data.light_house_6.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.light_house_6.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 510px; top: 111px;">
                                        <img class="building" src="${BuildingConstData[json_data.light_house_7.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.light_house_7.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 483px; top: 122px;">
                                        <img class="building" src="${BuildingConstData[json_data.light_house_8.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.light_house_8.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 455px; top: 133px;">
                                        <img class="building" src="${BuildingConstData[json_data.light_house_9.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.light_house_9.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 517px; top: 160px;">
                                        <img class="building" src="${BuildingConstData[json_data.light_house_10.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.light_house_10.split("-")[1]}</div>
                                    </div>
                                </div>
                                <div id="around-wood">
                                    <div class="building-unit" style="left: 185px; top: 107px;">
                                        <img class="building" src="${BuildingConstData[json_data.around_wood_1.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.around_wood_1.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 156px; top: 94px;">
                                        <img class="building" src="${BuildingConstData[json_data.around_wood_2.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.around_wood_2.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 287px; top: 134px;">
                                        <img class="building" src="${BuildingConstData[json_data.around_wood_3.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.around_wood_3.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 323px; top: 122px;">
                                        <img class="building" src="${BuildingConstData[json_data.above_palace_1.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.above_palace_1.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 359px; top: 108px;">
                                        <img class="building" src="${BuildingConstData[json_data.above_palace_2.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.above_palace_2.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 388px; top: 97px;">
                                        <img class="building" src="${BuildingConstData[json_data.above_palace_3.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.above_palace_3.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 359px; top: 83px;">
                                        <img class="building" src="${BuildingConstData[json_data.above_palace_4.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.above_palace_4.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 332px; top: 94px;">
                                        <img class="building" src="${BuildingConstData[json_data.above_palace_5.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.above_palace_5.split("-")[1]}</div>
                                    </div>
                                    <div class="building-unit" style="left: 146px; top: 120px;">
                                        <img class="building" src="${BuildingConstData[json_data.above_palace_6.split("-")[0]].image}" style="width: 50px">
                                        <div class="lvl">${json_data.above_palace_6.split("-")[1]}</div>
                                    </div>
                                </div>
                            </div>
                            <hr style="width: 90%; margin-top: 10px; margin-bottom: 5px;"/>
                            <div class="title banner-red" style="width: 40%; margin: auto">
                                قوات المدينة
                            </div>
                            <div class="city-army">
                                <ul>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier01.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_a)}">${json_data.army_a}</div>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier02.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_b)}">${json_data.army_b}</div>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier03.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_c)}">${json_data.army_c}</div>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier04.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_d)}">${json_data.army_d}</div>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier05.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_e)}">${json_data.army_e}</div>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier06.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_f)}">${json_data.army_f}</div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            
                            
                            <div class="desc">
                                يمكن ان تحتوى هذه التقارير على  استخبارات خاطئة بسبب  ضعف الجواسيس لديك
                            </div>
                        </div>
                    </div>

                </div>
                <div class="right-content-footer" rank_for="players">  
                    <div class="buttons">  
                        <ul>  
                            <li id="back_to_msg" style=" float: right; width: 85px; margin-right: 50px;">  
                                <button class="full-btn full-btn-3x full" id="back_msg" data-parent-offset="${parent_offset}" data-msg-for="spy_report">
                                    عودة
                                </button>
                            </li>
                            <li style=" float: right; width: 85px; margin-right: 10px;">  

                            </li>

                        </ul>  
                    </div>  
                </div> 
            </div>`;

};


message.contentForSpyReportBarray = function(json_data, data_obj, parent_offset) {

    return `<div id="spy-report" class="box_content for_msg" >
                <div class="left-content full">
                    
                    <div id="city-spy-report" class="spy-report">
                        
                        <div class="report">
                            
                            <hr style="width: 80%; margin-top: 10px; margin-bottom: 5px;"/>
                            <div class="title banner-red" style="width: 40%; margin: auto">
                                قوات البرية
                            </div>
                            <div class="city-army">
                                <ul>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier01.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_a*3)}">${json_data.army_a*3}</div>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier02.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_b*3)}">${json_data.army_b*3}</div>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier03.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_c*3)}">${json_data.army_c*3}</div>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier04.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_d*3)}">${json_data.army_d*3}</div>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier05.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_e*3)}">${json_data.army_e*3}</div>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="wrapper">
                                            <img src="images/tech/soldier06.jpg"/>
                                            <div class="amount stroke ${Fixed.getArmyAmountColor(json_data.army_f*3)}">${json_data.army_f*3}</div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            
                            
                            <div class="desc">
                                يمكن ان تحتوى هذه التقارير على  استخبارات خاطئة بسبب  ضعف الجواسيس لديك
                            </div>
                        </div>
                    </div>

                </div>
                <div class="right-content-footer" rank_for="players">  
                    <div class="buttons">  
                        <ul>  
                            <li id="back_to_msg" style=" float: right; width: 85px; margin-right: 50px;">  
                                <button class="full-btn full-btn-3x full" id="back_msg" data-parent-offset="${parent_offset}" data-msg-for="spy_report">
                                    عودة
                                </button>
                            </li>
                            <li style=" float: right; width: 85px; margin-right: 10px;">  

                            </li>

                        </ul>  
                    </div>  
                </div> 
            </div>`;

};

$(document).on("click", ".show_spy_report", function() {

    var id_report = $(this).parents(".tr").attr("id_report");
    var seen = $(this).parents(".tr").attr("data-seen");
    var id_player = $(this).parents(".tr").attr("data-id-player");
    var parent_offset = $(".for_msg .tr:first").attr("db_offset");
    var id_victim = $(this).attr("data-id-victim");

    if (Number(seen) === 0) {
        PLAYER_NOTIF.spy_report--;
        Fixed.refreshPlayerNotif();
    }

    var data_obj = {

        time_stamp: $(this).parents(".tr").attr("data-time-stamp"),
        x_coord: $(this).parents(".tr").attr("data-x-coord"),
        y_coord: $(this).parents(".tr").attr("data-y-coord"),
        spy_for: $(this).parents(".tr").attr("data-spy-for"),
        id_victim: id_victim,
        seen: seen,
        id_player: id_player

    };


    $.ajax({
        url: "api/battelReport.php",
        data: {
            spy_report_detail: true,
            id_report: id_report,
            id_player: ID_PLAYER,
            spy_for: data_obj.spy_for,
            id_victim: id_victim,
            token: TOKEN
        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {
            if (isJson(data)) {
                if (data_obj.spy_for === "barrary") {

                    $(".box_content").replaceWith(message.contentForSpyReportBarray(JSON.parse(data), data_obj, parent_offset));
                    $("#spy-report .spy-report .report").niceScroll(SCROLL_BAR_PROP);

                } else if (data_obj.spy_for === "city") {

                    $(".box_content").replaceWith(message.contentForSpyReport(JSON.parse(data), data_obj, parent_offset));
                    $("#spy-report .spy-report .report").niceScroll(SCROLL_BAR_PROP);

                }

            } else {
                Caesar.LBase.Error(data);
            }


        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });
});


/**
 * 
 * @param {int} id_player
 * @param {array} heros
 * @param {int} side_win
 * @returns {Boolean}  true if winner 
 */
function checkWinner(id_player, heros, side_win) {

    for (var jjj = 0; jjj < heros.length; jjj++) {

        if (parseInt(heros[jjj].id_player) === parseInt(id_player) &&
            parseInt(heros[jjj].side) === parseInt(side_win)) {

            return true;

        }

    }
    return false;


}

function getBattleTroopLosses(pre, post, dead, loss) {
    if (loss !== undefined && loss !== null && loss !== "" && Number.isFinite(Number(loss))) {
        return Math.max(0, Number(loss));
    }
    if (dead !== undefined && dead !== null && dead !== "" && Number.isFinite(Number(dead))) {
        return Math.max(0, Number(dead));
    }
    return Math.max(0, (Number(pre) || 0) - (Number(post) || 0));
}

function getBattleTroopLossTitle(injured) {
    var injuryCount = Math.max(0, Number(injured) || 0);
    return injuryCount > 0
        ? `الخسائر (إصابات: ${getArabicNumbers(injuryCount)})`
        : "الخسائر";
}

//الملك ${detail.general_data.p_name} انشئ ${parseInt(detail.general_data.task) === 0 ? "غزو" : "استيلاء"} الى جبل [ ${getArabicNumbers(data_obj.y_coord)} , ${getArabicNumbers(data_obj.x_coord)} ]
function getReportContent(detail, data_obj, offset) {
    var resources = detail.prize && detail.prize.resource || {};
    var resourceTargetType = Number(data_obj.target_type);
    var showResourceLoot = resourceTargetType >= 1 && resourceTargetType <= 63
        && ["food", "wood", "stone", "metal", "coin"].some(function(resource) {
            return Number(resources[resource]) > 0;
        });
    var commanders = [
        "أغسطس", "تيبيريوس", "كاليغولا", "كلوديوس", "نيرون", "فسباسيان",
        "تيطس", "دوميتيان", "نيرفا", "تراجان", "هادريان", "أنطونينوس بيوس",
        "ماركوس أوريليوس", "كومودوس", "سبتيميوس سيفيروس", "قسطنطين"
    ];
    var getDisplayedHeroName = function(hero) {
        var storedName = (hero.h_name || "بطل النظام").replace(/^القيصر\s+/, "");
        if (Number(hero.id_player) !== 0 || !/^حامية الأعداء(?:\s|$)/.test(hero.h_name || "")) {
            return storedName;
        }
        var targetLevel = Number(detail.general_data.lvl);
        var xCoord = Number(data_obj.x_coord);
        var yCoord = Number(data_obj.y_coord);
        if (![resourceTargetType, targetLevel, xCoord, yCoord].every(Number.isSafeInteger)) {
            return storedName;
        }
        var index = (resourceTargetType * 31 + xCoord * 17 + yCoord * 13 + targetLevel - 1)
            % commanders.length;
        return commanders[index];
    };

    var cont = `<div class="box_content for_msg for_Br " id="battel-report-msg">
                    <div class="left-content full">
                        <div id="battel_r_upper">
                            <div class="header">
                                <div class="pull-R th" style="direction: rtl;">
                                   انشئ الملك ${detail.general_data.p_name} ${parseInt(detail.general_data.task) === 0 ? "غزو" : "استيلاء"} الى   [ ${getArabicNumbers(data_obj.y_coord)} , ${getArabicNumbers(data_obj.x_coord)} ] م ${(detail.general_data.lvl)} 
                                </div>
                                <div class="pull-L th">
                                    ${data_obj.time_stamp}
                                </div>
                            </div>
                            <p style="clear: both"></p>
                            <div class="result-icon">
                                ${checkWinner(Caesar.DPlayer.Player.id_player , detail.heros , detail.general_data.side_win) ? "<div class='win'>فوز</div> " : "<div class='def'>هزيمة</div>"}
                            </div>
                            <div class="battel-desc">
                                
                            </div>
                            ${showResourceLoot ? `<div class="resource-row">
                                <ul>
                                    <li><img ondragstart="return false;" src="images/icons/resource/food.png"><span> ${checkWinner(Caesar.DPlayer.Player.id_player , detail.heros , detail.general_data.side_win) ? "+" : "-"}  ${getArabicNumbers((detail.prize && detail.prize.resource && detail.prize.resource.food) || 0)} </span></li>
                                    <li><img ondragstart="return false;" src="images/icons/resource/wood.png"><span> ${checkWinner(Caesar.DPlayer.Player.id_player , detail.heros , detail.general_data.side_win) ? "+" : "-"}  ${getArabicNumbers((detail.prize && detail.prize.resource && detail.prize.resource.wood) || 0)} </span></li>
                                    <li><img ondragstart="return false;" src="images/icons/resource/stone.png"><span>${checkWinner(Caesar.DPlayer.Player.id_player , detail.heros , detail.general_data.side_win) ? "+" : "-"}  ${getArabicNumbers((detail.prize && detail.prize.resource && detail.prize.resource.stone) || 0)} </span></li>
                                    <li><img ondragstart="return false;" src="images/icons/resource/metal.png"><span> ${checkWinner(Caesar.DPlayer.Player.id_player , detail.heros , detail.general_data.side_win) ? "+" : "-"}  ${getArabicNumbers((detail.prize && detail.prize.resource && detail.prize.resource.metal) || 0)} </span></li>
                                    <li><img ondragstart="return false;" src="images/icons/resource/coin.png"><span> ${checkWinner(Caesar.DPlayer.Player.id_player , detail.heros , detail.general_data.side_win) ? "+" : "-"}  ${getArabicNumbers((detail.prize && detail.prize.resource && detail.prize.resource.coin) || 0)} </span></li>
                                </ul>
                            </div>` : ""}
                            <div class="prize-row flex">
                                <p class="battle-report-rounds-honor">جولات: ${getArabicNumbers(detail.general_data.round_num)}, شرف: ${getArabicNumbers(detail.prize.honor || 0)}</p>
                                <ul>`;
    for (var iii in detail.prize.matrial) {
        var reward = detail.prize.matrial[iii];
        var matPrize = reward.prize;
        var equipmentReward = reward.equipmentType && reward.equipmentPart && typeof Equipment !== "undefined";
        var equipmentImage = equipmentReward
            ? Equipment.getImage(reward.equipmentType, reward.equipmentPart, reward.equipmentLevel || 1)
            : "";
        var knownEquipmentReward = equipmentReward && !!equipmentImage;
        var itemImage = equipmentReward
            ? (knownEquipmentReward ? equipmentImage : "images/icons/hero/eq-bg.png")
            : Matrial.image(matPrize);
        var equipmentName = knownEquipmentReward
            ? Equipment.getName(reward.equipmentType, reward.equipmentPart, reward.equipmentLevel || 1)
            : "";
        var matName = equipmentName || ((Caesar.BaseData && Caesar.BaseData.Items && Caesar.BaseData.Items[matPrize] && Caesar.BaseData.Items[matPrize].name)
            ? Caesar.BaseData.Items[matPrize].name
            : (typeof Matrial !== "undefined" && Matrial.getMatrialName ? Matrial.getMatrialName(matPrize) : matPrize));
        var equipmentAttributes = knownEquipmentReward
            ? ` class="equip-unit" data-equi-type="${reward.equipmentType}" data-equi-part="${reward.equipmentPart}" data-equi-lvl="${reward.equipmentLevel || 1}"`
            : "";
        cont += `<li>
                                            <img${equipmentAttributes} src="${itemImage}" title="${matName}">
                                            <div class="amount stroke">${getArabicNumbers(detail.prize.matrial[iii].amount)}</div>
                                        </li>`;

    }


    cont += `</ul>
                            </div>
                        </div>`;


    cont += `<div id="battel-detail">
                            <div class="your_side">
                                <ul>`;
    for (var jjj = 0; jjj < detail.heros.length; jjj++) {
        if (Number(detail.heros[jjj]["side"]) === 1) {
            var tr_1 = "";
            var tr_2 = "";
            for (var iii = 1; iii <= 3; iii++) {
                var f_pre = "f_" + iii + "_pre";
                var f_post = "f_" + iii + "_post";
                var f_dead = "f_" + iii + "_dead";
                var f_loss = "f_" + iii + "_loss";
                var f_injured = "f_" + iii + "_injured";
                var f_type = "f_" + iii + "_type";

                if (detail["heros"][jjj][f_pre] !== "0") {
                    tr_1 += ` <li>
                                                             ${army_icon[detail["heros"][jjj][f_type]]}
                                                            <div class="pre-amount stroke">${getArabicNumbers(detail["heros"][jjj][f_pre])}</div>
                                                             <div class="post-amount" title="${getBattleTroopLossTitle(detail["heros"][jjj][f_injured])}">${getArabicNumbers(getBattleTroopLosses(detail["heros"][jjj][f_pre], detail["heros"][jjj][f_post], detail["heros"][jjj][f_dead], detail["heros"][jjj][f_loss]))}</div>
                                                        </li>`;
                }
            }
            for (var kkk = 1; kkk <= 3; kkk++) {

                var b_pre = "b_" + kkk + "_pre";
                var b_post = "b_" + kkk + "_post";
                var b_dead = "b_" + kkk + "_dead";
                var b_loss = "b_" + kkk + "_loss";
                var b_injured = "b_" + kkk + "_injured";
                var b_type = "b_" + kkk + "_type";
                if (detail["heros"][jjj][b_pre] !== "0") {
                    tr_2 += ` <li>
                                                             ${army_icon[detail["heros"][jjj][b_type]]}
                                                            <div class="pre-amount stroke">${getArabicNumbers(detail["heros"][jjj][b_pre])}</div>
                                                             <div class="post-amount" title="${getBattleTroopLossTitle(detail["heros"][jjj][b_injured])}">${getArabicNumbers(getBattleTroopLosses(detail["heros"][jjj][b_pre], detail["heros"][jjj][b_post], detail["heros"][jjj][b_dead], detail["heros"][jjj][b_loss]))}</div>
                                                        </li>`;
                }
            }
            cont += `<li>
                                                    <div class="hero">
                                                        <div class="name">
                                                            ${getDisplayedHeroName(detail.heros[jjj])}
                                                        </div>
                                                        ${
                                                        Number(detail.heros[jjj].id_player)  === Number(ID_PLAYER) ?
                                                        `<div class="image">
                                                            <img src="${Caesar.BaseData.HeroAvatar[detail.heros[jjj].avatar] || "images/icons/hero/eq-bg.png"}" />
                                                            <div class="xp stroke">+${getArabicNumbers(detail["heros"][jjj]["xp"])}</div>
                                                        </div>`: ""
            
                                                        }
                                                    </div>
                                                    <div class="army">
                                                        <ol>
                                                        ${tr_1}
                                                        ${tr_2}
                                                        </ol>
                                                    </div>
                                                </li>`;
            console
        }
    }
    cont += `</ul>
                            </div>
                            <div class="enemy_side">
                                <ul>`;
    for (var jjj = 0; jjj < detail.heros.length; jjj++) {
        if (Number(detail.heros[jjj]["side"]) === 0) {
            var tr_1 = "";
            var tr_2 = "";
            for (var iii = 1; iii <= 3; iii++) {
                var f_pre = "f_" + iii + "_pre";
                var f_post = "f_" + iii + "_post";
                var f_dead = "f_" + iii + "_dead";
                var f_loss = "f_" + iii + "_loss";
                var f_injured = "f_" + iii + "_injured";
                var f_type = "f_" + iii + "_type";

                if (detail["heros"][jjj][f_pre] !== "0") {
                    tr_1 += ` <li>
                                                             ${army_icon[detail["heros"][jjj][f_type]]}
                                                            <div class="pre-amount stroke">${getArabicNumbers(detail["heros"][jjj][f_pre])}</div>
                                                            <div class="post-amount" title="${getBattleTroopLossTitle(detail["heros"][jjj][f_injured])}">${getArabicNumbers(getBattleTroopLosses(detail["heros"][jjj][f_pre], detail["heros"][jjj][f_post], detail["heros"][jjj][f_dead], detail["heros"][jjj][f_loss]))}</div>
                                                        </li>`;
                }
            }
            for (var kkk = 1; kkk <= 3; kkk++) {

                var b_pre = "b_" + kkk + "_pre";
                var b_post = "b_" + kkk + "_post";
                var b_dead = "b_" + kkk + "_dead";
                var b_loss = "b_" + kkk + "_loss";
                var b_injured = "b_" + kkk + "_injured";
                var b_type = "b_" + kkk + "_type";
                if (detail["heros"][jjj][b_pre] !== "0") {
                    tr_2 += ` <li>
                                                            ${army_icon[detail["heros"][jjj][b_type]]}
                                                            <div class="pre-amount stroke">${getArabicNumbers(detail["heros"][jjj][b_pre])}</div>
                                                            <div class="post-amount" title="${getBattleTroopLossTitle(detail["heros"][jjj][b_injured])}">${getArabicNumbers(getBattleTroopLosses(detail["heros"][jjj][b_pre], detail["heros"][jjj][b_post], detail["heros"][jjj][b_dead], detail["heros"][jjj][b_loss]))}</div>
                                                        </li>`;
                }
            }
            cont += `<li>
                                                    <div class="hero">
                                                        <div class="name">
                                                            ${getDisplayedHeroName(detail.heros[jjj])}
                                                        </div>
                                                        ${
                                                            Number(detail.heros[jjj].id_player)  === Number(ID_PLAYER) ?
                                                            `<div class="image">
                                                                <img src="${Caesar.BaseData.HeroAvatar[detail.heros[jjj].avatar] || "images/icons/hero/eq-bg.png"}"/>
                                                                <div class="xp stroke">+${getArabicNumbers(detail["heros"][jjj]["xp"])}</div>
                                                            </div>`: ""
            
                                                        }
                                                    </div>
                                                    <div class="army">
                                                        <ol>
                                                        ${tr_1}
                                                        ${tr_2}
                                                        </ol>
                                                    </div>
                                                </li>`;
        }
    }
    cont += ` </ul>
                            </div>
                        </div>
                    </div>
                    <div class="right-content-footer" rank_for="players">  
                        <div class="buttons">  
                            <ul>  
                                <li  style=" float: right; width: 85px; margin-right: 50px;">  
                                    <button class="full-btn full-btn-3x full" id="back_msg" data-parent-offset="${offset}" data-msg-for="battel_report">
                                        عودة
                                    </button>
                                </li>
                                <li  style=" float: right; width: 110px; margin-right: 10px;">  
                                    <button class="full-btn full-btn-3x full" id="view-battle-replay" data-enc-id="${detail.encId || (data_obj && data_obj.id_report) || ''}">
                                        عرض المعركة
                                    </button>
                                </li>
                            </ul>  
                        </div>  
                    </div>
                </div>`;
    return cont;
}

$(document).on("click", "#view-battle-replay", function() {
    var encId = $(this).attr("data-enc-id");
    var serverId = (typeof SERVER_ID !== "undefined" && SERVER_ID) ? SERVER_ID : 1;
    if (encId) {
        window.open("battel.php?report=" + encodeURIComponent(encId) + "&server=" + encodeURIComponent(serverId), "_blank");
    } else {
        window.open("battel.php?server=" + encodeURIComponent(serverId), "_blank");
    }
});

$(document).on("click", "#msg-reply", function() {

    var id_player = $(this).attr("data-id-player");
    var player_name = $(this).attr("data-player-name");
    var subject = "رد " + $(this).attr("data-msg-head");

    $(".for_msg").replaceWith(message.dialogBoxcontent_msgWrite({
        name: player_name,
        id: id_player
    }, subject));


});
