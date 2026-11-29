/*
 *    PRIVATE CHATE with player
 */

function creatChatRoom(id_player_with, name, avatar) {
    var found = false;

    $(".chat-room").each(function() {

        if (parseInt($(this).attr("data-id-player")) === parseInt(id_player_with)) {


            found = true;

        }

    });



    if (found === false) {

        chatRoomTemplate(id_player_with, name, avatar);

        $("#active-chat-rooms ul").append(`<li class="unit-chat-icon pull-R" 
                                            data-id-player = "${id_player_with}" 
                                            data-name= "${name}"
                                            data-avatar= "${avatar}"
                                            style="background-image: url(${Caesar.BaseData.HeroAvatar[avatar]})"></li>
                                        `);


    }

}

function chatRoomTemplate(id_player_with, name, avatar, visable) {

    var style = "";
    if (visable === false) {

        style = "style='display: none'";

    }
    id_player_with = Number(id_player_with) || 0;
    avatar = Number(avatar) || 1;
    name = escapeHtml(name || "");
    var avatarUrl = escapeHtml(Caesar.BaseData.HeroAvatar[avatar] || "");
    var id = Math.random() * 1000000;

    var chat_room = `<div class="chat-room" ${style} data-id-player="${id_player_with}">
                            <div class="head_bar">
                                <img src="images/panner/king_name.png" class="banner">
                                <div class="title">${name}</div>
                                <div class="window-icon">
                                    <img  src="images/btns/close_b.png" class="close-chat-room">
                                    <img  src="images/btns/close_b.png" class="minmize-chat-room">
                                </div>
                            </div>
                            <p style="clear: both"></p>
                            <div class="container">
                                <div class="upper">
                                    <div class="body">
                                        <div id="SMB-${id_player_with}" class="scrollable-msg-body">
                                          
                                        </div>
                                    </div>
                                    <div class="recieve-avatar">
                                        <div class="image">
                                            <img src="${avatarUrl}"/>
                                        </div>
                                        <div class="name">
                                            ${name}
                                        </div>
                                        <div class="btns">
                                            <button class="full-btn show-player-profile" data-id-player="${id_player_with}">${Translate.Button.MenuList.View[UserLag.language]}</button>
                                        </div>
                                    </div>
                                </div>
                                <div class="bottom">
                                    <div class="msg-input">
                                        <textarea class="private-chat-input" ></textarea>
                                    </div>
                                    <div class="your-avatar">
                                        <div class="image">
                                            <img src="images/hero/faceA1.jpg"/>
                                        </div>
                                    </div>
                                    <div class="btns">
                                        <button class="full-btn pull-R">تصغير</button>
                                        <button class="full-btn pull-R send-private-msg"  data-id-player="${id_player_with}">ارسال</button>
                                        <button class="full-btn pull-L">غلق</button>
                                    </div>
                                </div>
                            </div>
                        </div>`;

    $("body").append(chat_room);
    $("#SMB-" + id_player_with).niceScroll(SCROLL_BAR_PROP);
    $(".chat-room").each(function() {

        if (parseInt($(this).attr("data-id-player")) === parseInt(id_player_with)) {

            $(this).draggable();

            return;

        }

    });

}

/*
 * 
 *  when chat icon is clicked 
 */
$(document).on("click", "#active-chat-rooms ul li", function() {

    var id_player = parseInt($(this).attr("data-id-player"));
    var found = false;

    $(".chat-room").each(function() {

        if (parseInt($(this).attr("data-id-player")) === id_player) {

            found = true;
            if ($(this).css("display") === "none") {
                $(this).show();
                $(this).animate({
                    top: "130px",
                    left: "50%",
                    height: "400px",
                    width: "600px"
                }, "slow", function() {});

            } else {

                $(this).animate({
                    top: "500px",
                    left: "60%",
                    height: "0px",
                    width: "0px"
                }, "slow", function() {

                    $(this).hide();

                });

            }

        }
    });

    if (found === false) {

        chatRoomTemplate(id_player, $(this).attr("data-name"), $(this).attr("data-avatar"))

    } else {

        $(".chat-room").each(function() {

            if (parseInt($(this).attr("data-id-player")) === parseInt(id_player)) {

                $(this).css({
                    top: "150px",
                    left: "50%",
                    "margin-left": "-300px"
                })
                return;

            }

        });

    }


});



$(document).on("click", ".close-chat-room", function() {

    var id_player = parseInt($(this).parents(".chat-room").attr("data-id-player"));

    $("#active-chat-rooms ul li").each(function() {

        if (parseInt($(this).attr("data-id-player")) === id_player) {

            $(this).remove();

        }

    });
    $(this).parents(".chat-room").remove();

});

/* minimize chat*/
$(document).on("click", ".minmize-chat-room", function() {

    $(this).parents(".chat-room").animate({
        top: "500px",
        left: "60%",
        height: "0px",
        width: "0px"
    }, "slow", function() {

        $(this).hide();

    });

});


/*
 *   TRIGGER CLICK  WHEN enter is preesed in private chat input 
 */
$(document).on("keydown", ".private-chat-input", function(e) {

    if (e.keyCode === 13) {
        e.preventDefault();

        $(this).parents(".bottom").children(".btns").children(".send-private-msg").click();


    }

});

/*  SEND message*/
$(document).on("click", ".send-private-msg", function() {

    var id_player = parseInt($(this).attr("data-id-player"));

    var msg = $(this).parents(".bottom").children(".msg-input").children(".private-chat-input").val();

    $(this).parents(".bottom").children(".msg-input").children(".private-chat-input").val("");


    var json_obj = {
        url: "Chat/sendPrivate",
        data: {
            idPlayerTo: id_player,
            chat_msg: msg
        }

    };

    ws.send(JSON.stringify(json_obj));


});



function showPrivateChatNotif(id_player_with, name, avatar) {

    var found = false;
    id_player_with = Number(id_player_with) || 0;
    avatar = Number(avatar) || 1;
    name = escapeHtml(name || "");
    var avatarUrl = escapeHtml(Caesar.BaseData.HeroAvatar[avatar] || "");

    $("#active-chat-rooms ul li").each(function() {

        if (parseInt($(this).attr("data-id-player")) === parseInt(id_player_with)) {


            found = true;

        }

    });

    if (found === false) {

        $("#active-chat-rooms ul").append(`<li class="unit-chat-icon pull-R" 
                                            data-id-player = "${id_player_with}" 
                                            data-nam = "${name}" data-avatar="${avatar}"
                                            style="background-image: url('${avatarUrl}')"></li>
                                        `);
        chatRoomTemplate(id_player_with, name, avatar, false);

    }


}


$(document).on("click", "#clear-world-chat-msg", function() {

    var id_msg = $(this).parent(".drop-down-li").attr("data-id-msg");
    var id_player = $(this).parent(".drop-down-li").attr("data-id-player");
    var player_name = $(this).parent(".drop-down-li").attr("data-name");

    var msg = $.trim($(`#msg-area .msg-unit[data-id-msg=${id_msg}]`).children(".msg-body").children("p").html());

    ws.send(
        JSON.stringify({
            url: "Chat/delete",
            data: {
                msg: msg,
                id_msg: id_msg,
                p_name_delete_for: player_name
            }
        })
    );

});



$(document).on("click", "#chat-forbide", function() {




    var id_msg = $(this).parent(".drop-down-li").attr("data-id-msg");
    var id_player = $(this).parent(".drop-down-li").attr("data-id-player");
    var player_name = $(this).parent(".drop-down-li").attr("data-name");

    var msg = $.trim($(`#msg-area .msg-unit[data-id-msg=${id_msg}]`).children(".msg-body").children("p").html());

    var alert_box_content = `
                            ادخل مدة الحظر 
                            <br/>
                            <br/>
                            <input type="text" placeholder="ادخل مدة الحظر بالثوانى" class="chat-forbid-duration only_num input" min="0"  max="99999999"/>
                        `;

    alert_box.confirmDialog(alert_box_content, function() {

        var duration_val = Number($('#alert_box .chat-forbid-duration').val()) || 3600;


        $.ajax({
            url: `${NODE_URL}/api/APlayer/chatPann`,
            type: 'POST',
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer,
                duration: duration_val,
                playerToPan: id_player
            },
            success: function(data, textStatus, jqXHR) {
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);

                if (JsonObject.state === "ok")
                    alert_box.succesMessage("تم حظر اللاعب بنجاح");
                else if (JsonObject.state === "error_1")
                    alert_box.failMessage("لست مشرفا");
                else if (JsonObject.state === "error_2")
                    alert_box.failMessage("لا يمكنك حظر مشرف اعلى منك فى الرتبة");
                else if (JsonObject.state === "error_3")
                    alert_box.failMessage("لا تمتلك الرتبة المطلوبة");
            }
        });

    });



});





$(document).on("click", "#chat-box .drop-down-li button", function() {
    $("#chat-box .drop-down-li").fadeOut(250, function() {
        $(this).remove();
    });
});

