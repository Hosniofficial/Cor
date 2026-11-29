var DailyTradeMatrialPlayer = {};
var EXCHANGE_ITEM;
const RESOURCE_IMAGE = {
    coin: "images/icons/resource/coin.png",
    food: "images/icons/resource/food.png",
    wood: "images/icons/resource/wood.png",
    stone: "images/icons/resource/stone.png",
    metal: "images/icons/resource/metal.png",
    population: "images/icons/army/pop.png",
    gold: 'images/icons/resource/gold.png'
};



var Trading = {

    getTradeList: function() {
        $.ajax({
            url: `${API_URL}/api/AExchange/getExchangeItem`,
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {
                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data);
                EXCHANGE_ITEM = JSON.parse(data);
            },
            error: function(jqXHR, textStatus, errorThrown) {
                console.error(errorThrown);
            }
        });

    },

    content_unit: function(Item) {


        var exchangeItem = Item;
        var req_list = "";
        var req = JSON.parse(Item.req);
        var reword = JSON.parse(Item.reword);
        var image = "";


        for (var iii in req) {

            if (req[iii].type === "resource" || req[iii].type === "gold") {
                image = RESOURCE_IMAGE[req[iii].resource_type];

            } else if (req[iii].type === "matrial") {
                image = Matrial.image(req[iii].matrial);
            } else if (req[iii].type === "equip") {
                image = Equipment.getImage(req[iii].Equip, req[iii].Part, req[iii].lvl);
            }
            var equip_attrs = req[iii].type === "equip" ?
                ` data-equi-type="${req[iii].Equip}" data-equi-part="${req[iii].Part}" data-equi-lvl="${req[iii].lvl || 1}"` : "";

            req_list += `<li class="pull-L">
                                <div class="pic pull-L">
                                    <div class="req-unit-image${equip_attrs ? ' equip-unit' : ''}"${equip_attrs} style="background-image: url(${image})">
                                    </div>
                                </div>
                                <div class="num stroke ellipsis pull-R">${req[iii].amount}</div>
                            </li>`;

        }

        var prize_image = "";
        var prize_name = "";
        var player_amount = "--";
        var prize_equip_attrs = "";

        if (reword.type === "matrial") {

            prize_image = Matrial.image(reword.matrial);
            prize_name = Matrial.getMatrialName(reword.matrial);
            player_amount = Matrial.getPlayerAmount(reword.matrial);

        } else if (reword.type === "equip") {
            prize_image = Equipment.getImage(reword.Equip, reword.Part, reword.lvl);
            prize_name = Equipment.getName(reword.Equip, reword.Part, reword.lvl);
            player_amount = Equipment.getPlayerAmount(reword.Equip, reword.Part, reword.lvl);
            prize_equip_attrs = `class="image equip-unit" data-equi-type="${reword.Equip}" data-equi-part="${reword.Part}" data-equi-lvl="${reword.lvl || 1}"`;
        }



        var list = `<li data-index="${Item.id_ex}" matrial_type="${reword.matrial}" class="tooltip_mat matrial_unit exchange-item">
                           <div class="img-inside-box">
                               <div class="player_amount">
                                    <img src="images/icons/shopQuantityBG.png"/>
                                     <p>${player_amount}</p>
                                </div>
                                <div class="wrapper big-img">
                                    <div ${prize_equip_attrs || 'class="image"'} style="background-image: url(${prize_image})"></div>
                                </div>
                                <div class="matrial">
                                    <ul class="req-list">`;


        list += req_list + "</ul>" +
            "</div>" +
            "</div>";

        var tail = ' <div class="txt-inside-box">' +
            '<h2>' + prize_name + '</h2>' +
            '</div>' +
            '<div  class="tooltip_desc"></div>' +
            '</li>';

        return list + tail + "";

    },

    dailogBox_allMat: function(category, offset = 1) {


        category = category || "trade-all";
        var all_content_unite = Caesar.Item.ItemExchangeBox(category, offset);


        return `<div class="box_content for_mat_trade" data-page-for="exchange">
                        <div class="left-content">
                            <div class="banner-red">
                                لا توجد فاعلية
                            </div>
                            <div class="fa3lia-img">
                                <img src="images/style/sp.jpg">
                            </div>
                            <p class="fa3lia-p">لا توجد فعالية حالية.</p>
                        </div>
                        <div class="right-content">
                            <ul class='total' mat_table="trade-all">${all_content_unite}</ul>
                            <div class="right-content-footer">
                                <div class="buttons pull-R">
                                    <ul>
                                        <li>
                                            <div class="full-btn full-btn-3x" id="goToMall">
                                                ${Translate.Button.MenuList.BuyItems[UserLag.language]}
                                            </div>
                                        </li>
                                        <li>
                                            <div class="full-btn full-btn-3x">
                                                ${Translate.Button.MenuList.GetSomeGold[UserLag.language]}
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                                <div class="budget pull-L">
                                    <div class="txt">
                                        ${getArabicNumbers(Caesar.DPlayer.Player.gold)}: لديك
                                    </div>
                                    <div>
                                        <img src="images/icons/gold_money.jpg">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>`;
    },

    calPageNum: function(cat) {
        var count = EXCHANGE_ITEM.filter(function(item) {
            return !cat || cat === "trade-all" || item.cat === cat;
        }).length;
        return Math.ceil(count / 9);
    }


};


$(document).on("PlayerReady", "html", function() {

    Trading.getTradeList();

});
$('.menu-list[data-show="trade"]').click(function() {
    Trading.getTradeList();
});

function getExchangePurchaseAvailability(exchange, requirements, reward, amount) {
    var blockers = [];
    var tradeAmount = Number(amount);
    if (!Number.isInteger(tradeAmount) || tradeAmount < 1) {
        return { ready: false, blockers: ["أدخل كمية صحيحة للتبادل"] };
    }

    var playerMax = Number(exchange.player_max);
    var takeTimes = Number(exchange.take_times);
    if (!Number.isFinite(playerMax) || !Number.isFinite(takeTimes) || tradeAmount > playerMax - takeTimes) {
        blockers.push("تم استنفاد الحد المتاح لهذا التبادل");
    }

    var required = Object.create(null);
    (requirements || []).forEach(function(requirement) {
        var quantity = Number(requirement.amount);
        if (!Number.isFinite(quantity) || quantity <= 0) {
            blockers.push("بيانات متطلبات التبادل غير صالحة");
            return;
        }

        var key;
        if (requirement.type === "resource" && requirement.resource_type) {
            key = `resource:${requirement.resource_type}`;
        } else if (requirement.type === "matrial" && requirement.matrial) {
            key = `matrial:${requirement.matrial}`;
        } else if (requirement.type === "equip" && requirement.Equip && requirement.Part) {
            key = `equip:${JSON.stringify([requirement.Equip, requirement.Part, Number(requirement.lvl) || 1])}`;
        } else {
            blockers.push("نوع أحد متطلبات التبادل غير مدعوم");
            return;
        }
        required[key] = (required[key] || 0) + quantity * tradeAmount;
    });

    Object.keys(required).forEach(function(key) {
        var available = 0;
        var parts = key.split(":");
        if (parts[0] === "resource") {
            available = Number(Caesar.CurrentCity.City[parts[1]]) || 0;
        } else if (parts[0] === "matrial") {
            available = Number(Matrial.getPlayerAmount(parts[1])) || 0;
        } else if (parts[0] === "equip") {
            var equip = JSON.parse(parts.slice(1).join(":"));
            available = Number(Equipment.getPlayerAmount(equip[0], equip[1], equip[2])) || 0;
        }
        if (available < required[key]) {
            blockers.push("لا تمتلك كمية كافية من متطلبات التبادل");
        }
    });

    var rewardQuantity = Number(reward && reward.amount) * tradeAmount;
    var maxToHave = Number(exchange.max_to_have);
    if (!Number.isFinite(rewardQuantity) || rewardQuantity <= 0) {
        blockers.push("بيانات جائزة التبادل غير صالحة");
    } else if (maxToHave > 0) {
        var ownedReward = 0;
        if (reward.type === "matrial") {
            ownedReward = Number(Matrial.getPlayerAmount(reward.matrial)) || 0;
        } else if (reward.type === "equip") {
            ownedReward = Number(Equipment.getPlayerAmount(reward.Equip, reward.Part, reward.lvl)) || 0;
        } else {
            blockers.push("نوع جائزة التبادل غير مدعوم");
        }
        if (ownedReward + rewardQuantity > maxToHave) {
            blockers.push("وصلت إلى الحد الأقصى للجائزة");
        }
    }

    return { ready: blockers.length === 0, blockers: blockers };
}

$(document).on("click", "#dialg_box .for_mat_trade .matrial_unit", function() {


    var matrial_type = $(this).attr("matrial_type");
    var index = $(this).data("index");

    for (var iii in EXCHANGE_ITEM)
        if (Number(EXCHANGE_ITEM[iii].id_ex) === Number(index))
            var exchange = EXCHANGE_ITEM[iii];

    var req = JSON.parse(exchange.req);
    var reword = JSON.parse(exchange.reword);
    var availability = getExchangePurchaseAvailability(exchange, req, reword, 1);
    var purchaseStatus = availability.ready
        ? ""
        : `<p class="exchange-purchase-status">${escapeHtml(availability.blockers.join("، "))}</p>`;
    var buyButton = availability.ready
        ? `<button class="full-btn full-btn-3x pull-R enter" id="buyTradeItem" data-trade-index="${index}">${Translate.Button.MenuList.Buy[UserLag.language]}</button>`
        : "";

    var image = "";
    var req_list = "";
    var right_req_list = "";


    for (var iii in req) {

        if (req[iii].type === "resource") {
            image = RESOURCE_IMAGE[req[iii].resource_type];

        } else if (req[iii].type === "matrial") {
            image = Matrial.image(req[iii].matrial);
        } else if (req[iii].type === "equip") {
            image = Equipment.getImage(req[iii].Equip, req[iii].Part, req[iii].lvl);
        }
        var equip_attrs = req[iii].type === "equip" ?
            ` class="equip-unit" data-equi-type="${req[iii].Equip}" data-equi-part="${req[iii].Part}" data-equi-lvl="${req[iii].lvl || 1}"` : "";

        req_list += `<li class="pull-L">
                        <div class="pic pull-L">
                            <img${equip_attrs} src="${image}">
                        </div>
                        <div class="num stroke ellipsis pull-R">${req[iii].amount}</div>
                    </li>`;

    }
    for (var iii in req) {

        if (req[iii].type === "resource") {
            image = RESOURCE_IMAGE[req[iii].resource_type];

        } else if (req[iii].type === "matrial") {
            image = Matrial.image(req[iii].matrial);
        } else if (req[iii].type === "equip") {
            image = Equipment.getImage(req[iii].Equip, req[iii].Part, req[iii].lvl);
        }
        var equip_attrs = req[iii].type === "equip" ?
            ` class="equip-unit" data-equi-type="${req[iii].Equip}" data-equi-part="${req[iii].Part}" data-equi-lvl="${req[iii].lvl || 1}"` : "";

        right_req_list += `<li>
                        <div class="image pull-L">
                            <img${equip_attrs} src="${image}"/>
                        </div>
                        <div class="amount pull-L">
                            ${req[iii].amount}
                        </div>
                    </li>`;

    }

    var prize_image = "";
    var prize_name = "";
    var player_amount = "--";
    var prize_description = "";
    var prize_equip_attrs = "";
    if (reword.type === "matrial") {

        prize_image = Matrial.image(reword.matrial);
        prize_name = Matrial.getMatrialName(reword.matrial);
        player_amount = Matrial.getPlayerAmount(reword.matrial);
        prize_description = Matrial.getMatrial(reword.matrial).long_desc;

    } else if (reword.type === "equip") {

        prize_image = Equipment.getImage(reword.Equip, reword.Part, reword.lvl);
        prize_name = Equipment.getName(reword.Equip, reword.Part, reword.lvl);
        prize_description = Equipment.getPowerMarkup(reword.Equip, reword.Part, reword.lvl || 1);
        player_amount = Equipment.getPlayerAmount(reword.Equip, reword.Part, reword.lvl);
        prize_equip_attrs = ` class="equip-unit" data-equi-type="${reword.Equip}" data-equi-part="${reword.Part}" data-equi-lvl="${reword.lvl || 1}"`;
    }


    var confirm_box = `<div id="matral-box-use" class="bg-general"> 
                            <div id="alert_head">    
                                <div>        
                                    <img src="images/panner/king_name.png">    
                                </div>       
                                <div id="alert-title">${Translate.Button.MenuList.Buy[UserLag.language]}</div>            
                                <img src="images/btns/close_b.png" class="img-sml close-alert_container">
                            </div>
                            <div id="alert_box" class="matrial-show matrial-trade-show">        
                                <div class="row-2">
                                    <div class="pull-L left">
                                        <img${prize_equip_attrs} src="${prize_image}">
                                        <ul> 
                                            ${req_list}
                                        </ul>

                                        <div class="mat_desc">
                                            ${prize_description}
                                        </div>
                                    </div>
                                    <div class="pull-R right">
                                        <div class="name">
                                            ${prize_name} 
                                        </div>
                                        <div class="req">
                                            <ul>
                                                ${right_req_list}
                                            </ul>
                                        </div>
                                        <div class="item-left">
                                            <label>المواد المتبقية:</label>
                                            <span>${exchange.player_max - exchange.take_times}</span>
                                        </div>
                                        <div class="prom">
                                            <label>قسطور</label>
                                        </div>
                                        <div class="max-limit">
                                            <label>الحد الاقصى للمواد:</label>
                                            <span>${exchange.player_max} </span>
                                        </div>
                                    </div>
                                </div>  

                                <div class="row-3">        
                                    <div class="confim-btn${availability.ready ? "" : " has-purchase-status"}">
                                        ${purchaseStatus}
                                        ${buyButton}
                                        <div class="trade-amount-wrapper pull-L">
                                            <input type="text" min="1" step="1" class="pull-L only_num input" max="${exchange.player_max - exchange.take_times}" id="amount_to_trade" value="1">
                                            <div class="number-arrow-wrapper pull-L">
                                                <label class="number-arrow up"></label>
                                                <label class="number-arrow down"></label>
                                            </div>
                                        </div>
                                    </div>    
                                </div>
                            </div>    
                        </div>`;
    $("body").append(confirm_box);

});

$(document).on("input keyup change", "#amount_to_trade", function() {
    var confimBtn = $(this).closest(".confim-btn");
    var index = confimBtn.find("#buyTradeItem").attr("data-trade-index");
    if (index === undefined) return;

    var exchange;
    for (var iii in EXCHANGE_ITEM) {
        if (Number(EXCHANGE_ITEM[iii].id_ex) === Number(index)) {
            exchange = EXCHANGE_ITEM[iii];
            break;
        }
    }
    if (!exchange) return;

    var availability = getExchangePurchaseAvailability(
        exchange,
        JSON.parse(exchange.req),
        JSON.parse(exchange.reword),
        $(this).val()
    );
    confimBtn.find("#buyTradeItem")
        .toggle(availability.ready)
        .prop("disabled", !availability.ready);
    confimBtn
        .toggleClass("has-purchase-status", !availability.ready);
    confimBtn.find(".exchange-purchase-status")
        .toggle(!availability.ready)
        .text(availability.ready ? "" : availability.blockers.join("، "));
});


function buyTradeMatral(index) {

    for (var iii in EXCHANGE_ITEM)
        if (Number(EXCHANGE_ITEM[iii].id_ex) === Number(index))
            var exchange = EXCHANGE_ITEM[iii];

    if (!exchange)
        return;

    var req = JSON.parse(exchange.req);
    var reword = JSON.parse(exchange.reword);
    var amountToTrade = Number($("#amount_to_trade").val()) || 1;
    if (amountToTrade < 1)
        return;

    for (var iii in req) {

        if (req[iii].type === "matrial") {

            if (Number(Matrial.getPlayerAmount(req[iii].matrial)) < Number(req[iii].amount) * amountToTrade) {

                alert_box.confirmMessage("للاسف لا تمتلك عدد كافى من المواد");
                return;
            }
        } else if (req[iii].type === "resource") {

            if (Number(Caesar.CurrentCity.City[req[iii].resource_type]) < Number(req[iii].amount) * amountToTrade) {

                alert_box.confirmMessage("للاسف لا تمتلك عدد كافى من الموارد");
                return;
            }

        } else if (req[iii].type === "equip") {

            if (Equipment.getPlayerAmount(req[iii].Equip, req[iii].Part, req[iii].lvl) < req[iii].amount * amountToTrade) {
                alert_box.confirmMessage("للاسف لا تمتلك عدد كافى من المعدات");
                return;
            }


        }

    }




    if (reword.type === "matrial") {
        if (Number(exchange.max_to_have) < Number(Matrial.getPlayerAmount(reword.matrial)) + Number(reword.amount) * amountToTrade) {
            alert_box.confirmMessage("لقد تجاوزت الحد الأقصى للمواد");
            return;

        }
    } else if (reword.type === "equip") {
        if (Number(exchange.max_to_have) < Number(Equipment.getPlayerAmount(reword.Equip, reword.Part, reword.lvl)) + Number(reword.amount) * amountToTrade) {

            alert_box.confirmMessage("لقد تجاوزت الحد الأقصى للمعدات");
            return;

        }
    }


    $.ajax({

        url: `${API_URL}/api/AExchange/buyExchange`,
        type: 'POST',
        data: {
            idExchange: exchange.id_ex,
            idCity: Caesar.CurrentCity.City.id_city,
            amountToTrade: amountToTrade,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        beforeSend: function(xhr) {
            waitCursor();
            $("#alert_box button").attr("disabled", "disabled");
        },
        success: function(data, textStatus, jqXHR) {
            unwaitCursor();

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var jsonData = JSON.parse(data);

            if (jsonData.state === 'ok') {

                exchange.take_times = Number(exchange.take_times) + amountToTrade;

                $(".close-alert_container").click();

                var reword = JSON.parse(exchange.reword);

                if (reword.type === "matrial") {

                    Matrial.givePlayer(reword.matrial, reword.amount * amountToTrade);

                } else if (reword.type === "equip") {

                    Caesar.Equip.getPlayerEquip().done(function() {

                        $("#dialg_box .nav_bar .left-nav .selected").click();

                    });

                }


                for (var iii in req) {

                    if (req[iii].type === "matrial") {

                        Matrial.takeFrom(req[iii].matrial, req[iii].amount * amountToTrade);

                    } else if (req[iii].type === "resource") {

                        Caesar.CurrentCity.City[req[iii].resource_type] -= req[iii].amount * amountToTrade;

                    }
                }

                alert_box.succesMessage("تم التبادل بنجاح");


            } else if (jsonData.state === "error_1") {

                alert_box.confirmMessage("لقد استنفدت الحد اليومي المسموح من التبادل");

            } else if (jsonData.state === "error_2") {

                alert_box.confirmMessage("للاسف لا تمتلك عدد كافى من المواد");

            } else if (jsonData.state === "error_3") {

                alert_box.confirmMessage("تم استنفاد العدد الأقصى المسموح به في الخادم");

            } else if (jsonData.state === "error_4") {

                alert_box.confirmMessage("للاسف لا تمتلك عدد كافى من المواد");

            } else if (jsonData.state === "error_5") {

                alert_box.confirmMessage("للاسف لا تمتلك عدد كافى من المعدات");

            } else if (jsonData.state === "error_over_max") {
                alert_box.confirmMessage("لقد وصلت الى الحد الاقصى من الجوائز");
            } else {
                Caesar.LBase.Error(data);
            }

            city_profile.refresh_resource_view();
            $("#dialg_box .nav_bar .left-nav .selected").click();


        },
        error: function(jqXHR, textStatus, errorThrown) {
            unwaitCursor();
            var response = jqXHR.responseText || errorThrown;
            if (Caesar.LBase.isJson(response)) {
                var errorData = JSON.parse(response);
                if (errorData.state === "error_porm") {
                    alert_box.confirmMessage("رتبتك الحالية لا تسمح بهذا التبادل");
                    return;
                }
                if (errorData.state === "error_auth") {
                    alert_box.confirmMessage("تعذر التحقق من الحساب أو المدينة. أعد تسجيل الدخول وحاول مجدداً");
                    return;
                }
            }
            Caesar.LBase.Error(response);
        }

    });

}

//<button class="full-btn full-btn-3x  pull-R enter" id="buyTradeItem" data-trade-index="${index}" onclick="buyTradeMatral('${index}')">${Translate.Button.MenuList.Buy[UserLag.language]}</button>
$(document).on("click", "#buyTradeItem", function() {
    var index = $(this).attr("data-trade-index");
    buyTradeMatral(index);
});
