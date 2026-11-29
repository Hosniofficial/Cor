const SCROLL_BAR_PROP = {
    autohidemode: false,
    cursorwidth: "10px",
    background: "center 5% / 100% auto repeat-y url(images/bars/scroll_rail.png)     ",
    cursorborderradius: "0px",
    cursorborder: "none",
    horizrailenabled: false,
    railpadding: {
        top: 0,
        right: 0,
        left: 0,
        bottom: 0
    }

};
// get all matrial

var EDUCATION_REQ = {};
var matrial_trade = {};
var SERVER_DATA;
var matrial_player = {};
var player_state;

const PLAYER_FACES = [
    "images/player/faceA1_.jpg",
    "images/player/faceA2_.jpg",
    "images/player/faceA3_.jpg",
    "images/player/faceA4_.jpg",
    "images/player/faceA5_.jpg",
    "images/player/faceA6_.jpg",
    "images/player/faceA7_.jpg",
    "images/player/faceA8_.jpg",
    "images/player/faceA9_.jpg",
    "images/player/faceA10_.jpg",
    "images/player/faceB1_.jpg",
    "images/player/faceB2_.jpg",
    "images/player/faceB3_.jpg",
    "images/player/faceB4_.jpg",
    "images/player/faceB5_.jpg",
    "images/player/faceB6_.jpg",
    "images/player/faceB7_.jpg",
    "images/player/faceB8_.jpg",
    "images/player/faceB9_.jpg"
];

var available_Equip;
var ArabicNumber = {
    "0": "&\#1632;",
    "1": "&\#1633;",
    "2": "&\#1634;",
    "3": "&\#1635;",
    "4": "&\#1636;",
    "5": "&\#1637;",
    "6": "&\#1638;",
    "7": "&\#1639;",
    "8": "&\#1640;",
    "9": "&\#1641;",
    "-": "-"
};

function getArabicNumbers(str) {
    return str;
}

function getServerData() {

    $.ajax({
        url: "api/player.php",
        data: {
            SERVER_DATA: true
        },
        type: 'GET',
        dataType: 'JSON',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            SERVER_DATA = data;

        },
        error: function(jqXHR, textStatus, errorThrown) {
            console.error(errorThrown);
        }
    });

}




$(document).on("PlayerReady", "html", function() {

    Player_profile.refreshMatrialBox();
    $.ajax({
        url: "js" + JS_VERSION + "/json/education.json",
        data: {
            get_matrial: true
        },
        type: 'POST',
        dataType: 'JSON',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {
            EDUCATION_REQ = data;
        },
        error: function(jqXHR, textStatus, errorThrown) {
            console.error(errorThrown);
        }
    });

    $.ajax({
        url: "js" + JS_VERSION + "/json/matrial_trade.json",
        data: {
            get_matrial: true
        },
        type: 'GET',
        dataType: 'JSON',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {
            matrial_trade = data;
        },
        error: function(jqXHR, textStatus, errorThrown) {
            console.error(errorThrown);
        }
    });


    getServerData();
    Caesar.Equip.getPlayerEquip();
});



const image_for_fa3lia = "images/style/t-map.png";
const paragraph_for_fa3lia = "الفعالية متاحة لفترة محدودة";
// get  matrial 




function calPageNumber(type, isMall) {
    var items = Matrial.listOf(type);
    var content_keys = Object.keys(items);
    if (isMall) {
        return Math.ceil(content_keys.filter(function(item) {
            return items[item].gold > 0;
        }).length / 12);
    }
    return Math.ceil(content_keys.filter(function(item) {
        return Matrial.getPlayerAmount(item) > 0;
    }).length / 12);
}

function updateDialogPager(pageOffset, maxPageCount) {
    var currentPage = maxPageCount > 0 ? pageOffset : 0;
    var hasPages = maxPageCount > 0;
    var isFirstPage = !hasPages || currentPage <= 1;
    var isLastPage = !hasPages || currentPage >= maxPageCount;

    $("#page-nav-holder").text(`${currentPage}/${maxPageCount}`).toggle(hasPages);
    $("#nav-item-box-right")
        .attr("data-current-offset", currentPage)
        .attr("aria-disabled", isLastPage)
        .toggleClass("is-disabled", isLastPage)
        .toggle(hasPages);
    $("#nav-item-box-left")
        .attr("data-current-offset", currentPage)
        .attr("aria-disabled", isFirstPage)
        .toggleClass("is-disabled", isFirstPage)
        .toggle(hasPages);
}

// creat conent  unite 
/*
 * 
 * @param {string} image
 * @param {string} name
 * @param {json} req
 * @returns {String}
 */
function content_unit(image, name, req, player_amount, matrial_type, for_) {

    var total = "";
    if (for_ === "mall") {


        total = ` <li class="pull-L">
                           <div class="pic">
                               <img src="images/icons/resource/gold.png">
                           </div>
                           <div class="num txt-shadow">${getArabicNumbers(Caesar.BaseData.Items[matrial_type].gold)}</div>
                       </li>
                       <li class="pull-R">
                             <div class="buy_mat_btn">
                                <button class="full-btn full-btn-1x ellipsis">${Translate.Button.MenuList.Buy[UserLag.language]}</button>
                            </div>
                       </li>
`;

    }

    var list = `<li matrial_type="${matrial_type}" class="tooltip_mat matrial_unit">
                   <div class="img-inside-box">
                       <div class="player_amount">
                            <img src="images/icons/shopQuantityBG.png"/>
                             <p>${getArabicNumbers(Matrial.getPlayerAmount(matrial_type))}</p>
                        </div>
                        <div class="wrapper big-img" >
                            <div class="image" style="background-image: url(${Caesar.BaseData.Items[matrial_type].image})"></div>
                        </div>
                        <div class="matrial">
                            <ul>
                                `;


    list += total + "</ul>" +
        "</div>" +
        "</div>";
    var tail = ' <div class="txt-inside-box">' +
        '<h2>' + name + '</h2>' +
        '</div>' +
        '<div  class="tooltip_desc"></div>' +
        '</li>';

    return list + tail + "";
}
// creat conent  unite 
/*
 * 
 * @param {string} image
 * @param {string} name
 * @param {json} req
 * @returns {String}
 */
function content_unit_equip(image, name, equi_type, equi_part, index) {

    var total = "";

    var list = `<li class="matrial_unit" data-equip-index="${index}">
                   <div class="img-inside-box">
                        <img src="${image}" class="big-img equip-unit" data-equi-part="${equi_part}" data-equi-type="${equi_type}">
                    </div>
                    <div class="txt-inside-box">
                        <h2>${name}</h2>
                    </div>
                </li>`;





    return list;
}

// change content for matrial box
function change_content(content, condtion, for_) {


    var all_content_unite = "";
    var content_keys = Object.keys(content);
    var counter = 0;
    if (content_keys.length > 13) {
        for (var iii = 0; counter < 12 && iii < content_keys.length; iii++) {
            if (parseInt(content[content_keys[iii]]) !== condtion) {

                var image = Caesar.BaseData.Items[content_keys[iii]].image;
                var name = Caesar.BaseData.Items[content_keys[iii]].name;
                var req = Caesar.BaseData.Items[content_keys[iii]].req;
                all_content_unite += Matrial.itemUnitWidget(content_keys[iii], for_ === "mall");
                counter++;
            }
        }
    } else {
        for (var iii = 0; iii < content_keys.length; iii++) {

            if (parseInt(content[content_keys[iii]]) !== condtion) {
                var image = Caesar.BaseData.Items[content_keys[iii]].image;
                var name = Caesar.BaseData.Items[content_keys[iii]].name;
                var req = Caesar.BaseData.Items[content_keys[iii]].req;
                all_content_unite += Matrial.itemUnitWidget(content_keys[iii], for_ === "mall");
                counter++;
            }
        }
    }

    if (counter > 12) {
        $("#dialg_box .right-content .total").attr("data-num", "1-12");
    } else {
        $("#dialg_box .right-content .total").attr("data-num", "all");
    }

    var page_num = Math.ceil(content_keys.length / 12);
    $("#dialg_box .nav_icon h1").html(1 + "/" + page_num);

    return all_content_unite;
}

// change content for matrial box
function change_content_player_box(content, offset_mat) {


    var all_content_unite = "";
    var content_keys = [];
    for (var key in content) {
        if (Number(content[key].playerAmount) > 0) {
            content_keys.push(key);
        }
    }
    var counter = 0;
    if (!offset_mat) {
        var offset = 0;
    } else {
        var offset = content_keys.indexOf(offset_mat);
    }
    if (content_keys.length > 13) {
        for (var iii = 0 + offset; counter < 12 && iii < content_keys.length; iii++) {
            if (Matrial.getPlayerAmount(content_keys[iii]) !== 0) {
                all_content_unite += Matrial.itemUnitWidget(content_keys[iii], false);
                counter++;
            }
        }
    } else {
        for (var iii = 0 + offset; iii < content_keys.length; iii++) {

            if (Matrial.getPlayerAmount(content_keys[iii]) !== 0) {
                all_content_unite += Matrial.itemUnitWidget(content_keys[iii], false);
                counter++;
            }
        }
    }


    var page_num = Math.ceil(content_keys.length / 12);
    $("#dialg_box .nav_icon h1").html((Math.floor(offset / 12) + 1) + "/" + page_num);

    return all_content_unite;
}


function resourcesRefresh() {

    var food_rate = ((Number(Caesar.CurrentCity.City.food_in) || 0) - (Number(Caesar.CurrentCity.City.food_out) || 0)) / (60 * 60);
    var wood_rate = ((Number(Caesar.CurrentCity.City.wood_in) || 0) - (Number(Caesar.CurrentCity.City.wood_out) || 0)) / (60 * 60);
    var stone_rate = ((Number(Caesar.CurrentCity.City.stone_in) || 0) - (Number(Caesar.CurrentCity.City.stone_out) || 0)) / (60 * 60);
    var metal_rate = ((Number(Caesar.CurrentCity.City.metal_in) || 0) - (Number(Caesar.CurrentCity.City.metal_out) || 0)) / (60 * 60);
    var coin_rate = ((Number(Caesar.CurrentCity.City.coin_in) || 0) - (Number(Caesar.CurrentCity.City.coin_out) || 0)) / (60 * 60);

    var curFood = Number(Caesar.CurrentCity.City.food);
    var curWood = Number(Caesar.CurrentCity.City.wood);
    var curCoin = Number(Caesar.CurrentCity.City.coin);
    var curStone = Number(Caesar.CurrentCity.City.stone);
    var curMetal = Number(Caesar.CurrentCity.City.metal);
    if (!Number.isFinite(curFood)) curFood = 0;
    if (!Number.isFinite(curWood)) curWood = 0;
    if (!Number.isFinite(curCoin)) curCoin = 0;
    if (!Number.isFinite(curStone)) curStone = 0;
    if (!Number.isFinite(curMetal)) curMetal = 0;

    Caesar.CurrentCity.City.food = food_rate < 0 ? Math.max(0, curFood + food_rate) : ((curFood >= Caesar.CurrentCity.City.food_cap) ? curFood : curFood + food_rate);
    Caesar.CurrentCity.City.wood = wood_rate < 0 ? Math.max(0, curWood + wood_rate) : ((curWood >= Caesar.CurrentCity.City.wood_cap) ? curWood : curWood + wood_rate);
    Caesar.CurrentCity.City.coin = coin_rate < 0 ? Math.max(0, curCoin + coin_rate) : ((curCoin >= Caesar.CurrentCity.City.coin_cap) ? curCoin : curCoin + coin_rate);
    Caesar.CurrentCity.City.stone = stone_rate < 0 ? Math.max(0, curStone + stone_rate) : ((curStone >= Caesar.CurrentCity.City.stone_cap) ? curStone : curStone + stone_rate);
    Caesar.CurrentCity.City.metal = metal_rate < 0 ? Math.max(0, curMetal + metal_rate) : ((curMetal >= Caesar.CurrentCity.City.metal_cap) ? curMetal : curMetal + metal_rate);



    $("#city-profile .resource").each(function() {
        $(this).children(".left").children(".count-wrapper ").html(Math.ceil(Caesar.CurrentCity.City[$(this).attr("data-resource")]));
    });

    var city = Caesar.CurrentCity.City;
    var now = Math.floor(Date.now() / 1000);
    if (Number(city.pop) < Number(city.pop_max) &&
        Number(city.pop_LSS) > 0 &&
        now - Number(city.pop_LSS) >= 360 &&
        !city.populationRefreshPending &&
        now >= Number(city.populationRefreshRetryAt || 0)) {
        city.populationRefreshPending = true;
        Caesar.City.getCityBase(city.id_city)
            .fail(function() {
                city.populationRefreshRetryAt = now + 60;
            })
            .always(function() {
                city.populationRefreshPending = false;
            });
    }

}

function dialogBoxClose() {

    var box = $("#dialg_box");

    if (box.attr("data-box-for") === "battelField") {
        var x_coord = Number(box.attr("data-x-coord"));
        var y_coord = Number(box.attr("data-y-coord"));

        BattelField.removeFromWatchList(x_coord, y_coord);
    }

    // Clear any active dominance countdown timers
    Object.keys(window).forEach(function(k) {
        if (k.indexOf('dominance_timer_') === 0 && window[k]) {
            clearInterval(window[k]);
            window[k] = null;
        }
    });
}

function dialogBoxShow(dialog_box, callBack) {

    if ($("#dialg_box").length > 0) {
        $("#dialg_box").animate({
            top: "-800px"
        }, 200, "linear", function() {
            $(this).remove();
            dialogBoxClose();
            $("body").append(dialog_box);

            if (typeof callBack === "function") {
                callBack();
            }
            //Crafty.audio.play("click_sound");
            $("#dialg_box").animate({
                top: "125"
            }, 200);
        });
    } else {
        $("body").append(dialog_box);
        if (typeof callBack === "function") {
            callBack();
        }
        //Crafty.audio.play("click_sound");
        $("#dialg_box").animate({
            top: "125"
        }, 200);
    }

}
