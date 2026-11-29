var Dominant = {};



$(document).on("click", ".left-nav ul  li", function() {
    $(".left-nav ul  li").each(function(el) {
        $(this).removeClass("selected")
    });
    $(this).addClass("selected");
    $("#dialg_box .nicescroll-rails").remove();

    var head_title = $(this).attr("head_title");
    switch (head_title) {
        // فيها صفحة الرئيسى ف الموارد
        case "dominant-capital":
            Dominant.armyCapital();
            break;
        case "sovereignty":
            loadCitySovereignty();
            break;
        case "colonizer-city":
            Dominant.cityColonizer();
            break;
        case "my-colonized-city":
            Dominant.MyColonizedCity();
            break;
    }
});

Dominant.dialogBox = function() {

    return menu_bar.dialogBox(Translate.Title.MenuList.Dominance[UserLag.language], NavBar.Dominance, `<div id="WORLD_UNIT_DOMINANT" class="box_content"></div>`, 0, "centered-left-nav");
};

Dominant.armyCapital = function() {
    $.ajax({

        url: `${API_URL}/api/ADominant/getArmyCapitalDominant`,
        data: {
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (isJson(data)) {
                var jsonData = JSON.parse(data);
            } else {
                alert_box.failMessage("تعذر تحميل بيانات العواصم");
                return;
            }

            if (jsonData.state !== "ok" || !Array.isArray(jsonData.unit)) {
                alert_box.failMessage("تعذر تحميل بيانات العواصم");
                return;
            }

            var list = `<div class="th">
                            <div class="td_1 ellipsis" style="width:25%">${Translate.Title.TH.Capital[UserLag.language]}</div>
                            <div class="td_2 ellipsis" style="width:20%">${Translate.Title.TH.Coordinate[UserLag.language]}</div>
                            <div class="td_3 ellipsis" style="width:30%">${Translate.Title.TH.Dominant[UserLag.language]}</div>
                            <div class="td_4 ellipsis" style="width:10%">${Translate.Title.TH.Duration[UserLag.language]}</div>
                            <div class="td_5 ellipsis" style="width:15%">${Translate.Button.General.Action[UserLag.language]}</div>
                        </div>`;

            for (var iii in jsonData.unit) {

                if (jsonData.unit[iii].rank.length > 0) {
                    var duration = 0;
                    if (jsonData.type === "rank") {
                        duration = jsonData.unit[iii].rank[0].d_sum;
                    } else if (jsonData.type === "domain") {

                        duration = Math.floor(Date.now() / 1000 - jsonData.unit[iii].rank[0].time_stamp);

                    }

                    var days = Math.floor(duration / 86400);
                    var hours = Math.floor((duration % 86400) / 3600);
                    var minutes = Math.floor((duration % 3600) / 60);
                    var seconds = duration % 60;
                    var durationFormatted = days > 0
                        ? `${days} يوم ${hours} س`
                        : (hours > 0 ? `${hours} س ${minutes} د` : `${minutes} د ${seconds} ث`);

                    list += `<div class="tr">
                                 <div class="td_1" style="width:25%">${jsonData.unit[iii].title}</div>
                                 <div class="td_2" style="width:20%">[${jsonData.unit[iii].x} , ${jsonData.unit[iii].y}]</div>
                                 <div class="td_3" style="width:30%">${jsonData.unit[iii].rank[0].name}</div>
                                 <div class="td_4 rtl" style="width:10%">${durationFormatted}</div>
                                 <div class="td_5" style="width:15%">
                                     <button class="full-btn-3x open-world-unit" data-x-coord="${jsonData.unit[iii].x}" data-y-coord="${jsonData.unit[iii].y}">${Translate.Button.MenuList.View[UserLag.language]}</button>
                                 </div>
                             </div>`;
                } else {

                    list += `<div class="tr">
                                <div class="td_1" style="width:25%">${jsonData.unit[iii].title}</div>
                                <div class="td_2" style="width:20%">[${jsonData.unit[iii].x} , ${jsonData.unit[iii].y}]</div>
                                <div class="td_3" style="width:30%">${UserLag.language === "ar" ? "شاغر" : "----"}</div>
                                <div class="td_4" style="width:10%">----</div>
                                <div class="td_5" style="width:15%">
                                    <button class="full-btn-3x open-world-unit"  data-x-coord="${jsonData.unit[iii].x}" data-y-coord="${jsonData.unit[iii].y}">${Translate.Button.MenuList.View[UserLag.language]}</button>
                                </div>
                            </div>`;

                }

            }
            var content = `<div class="left-content full">
                            ${list}
                            <div class="tr"></div><div class="tr"></div>
                            <div class="tr"></div><div class="tr"></div>
                        </div>`;

            $("#WORLD_UNIT_DOMINANT").html(content);

        },
        error: function(jqXHR, textStatus, errorThrown) {
            alert_box.failMessage("تعذر تحميل بيانات العواصم");
        }

    });
};

Dominant.cityColonizer = function() {
    $.ajax({

        url: `${API_URL}/api/ADominant/getCityColonizer`,
        data: {
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var jsonData = JSON.parse(data);

            var list = `<div class="th">
                            <div class="td_1 ellipsis" style="width:15%">المدينة</div>
                            <div class="td_2 ellipsis" style="width:20%">${Translate.Title.TH.Coordinate[UserLag.language]}</div>
                            <div class="td_3 ellipsis" style="width:15%">${Translate.Title.TH.Dominant[UserLag.language]}</div>
                            <div class="td_4 ellipsis" style="width:25%">التاريخ</div>
                            <div class="td_5 ellipsis" style="width:25%">${Translate.Button.General.Action[UserLag.language]}</div>
                        </div>`;

            for (var iii = 0; iii < 10; iii++) {
                if (jsonData[iii]) {
                    list += `<div class="tr">
                                 <div class="td_1" style="width:15%">${escapeHtml(jsonData[iii].CityName)}</div>
                                 <div class="td_2" style="width:20%">[${jsonData[iii].x} , ${jsonData[iii].y}]</div>
                                 <div class="td_3" style="width:15%">${escapeHtml(jsonData[iii].PlayerName)}</div>
                                 <div class="td_4 rtl" style="width:25%">${dateTimeFormatShort(new Date(jsonData[iii].time_stamp))}</div>
                                 <div class="td_5" style="width:25%">
                                     <button class="full-btn-3x open-world-unit" style="width: 25%" data-x-coord="${jsonData[iii].x}" data-y-coord="${jsonData[iii].y}">${Translate.Button.MenuList.View[UserLag.language]}</button>
                                     <button class="full-btn-3x abondonColonizedCity" style="width: 25%; height: 26px" data-id-city="${jsonData[iii].id_city_colonized}">تخلى</button>
                                 </div>
                             </div>`;
                } else {
                    list += `<div class="tr"></div>`;
                }
            }

            var content = `<div class="left-content full">
                            ${list}
                        </div>`;

            $("#WORLD_UNIT_DOMINANT").html(content);

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });
};

Dominant.MyColonizedCity = function() {
    $.ajax({

        url: `${API_URL}/api/ADominant/getCityColonized`,
        data: {
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var jsonData = JSON.parse(data);

            var list = `<div class="th">
                            <div class="td_1 ellipsis" style="width:25%">المدينة</div>
                            <div class="td_2 ellipsis" style="width:20%">${Translate.Title.TH.Coordinate[UserLag.language]}</div>
                            <div class="td_3 ellipsis" style="width:30%">${Translate.Title.TH.Dominant[UserLag.language]}</div>
                            <div class="td_4 ellipsis" style="width:10%">${Translate.Title.TH.Duration[UserLag.language]}</div>
                            <div class="td_5 ellipsis" style="width:15%">${Translate.Button.General.Action[UserLag.language]}</div>
                        </div>`;

            for (var iii = 0; iii < 10; iii++) {
                if (jsonData[iii]) {
                    list += `<div class="tr">
                                 <div class="td_1" style="width:25%">${escapeHtml(jsonData[iii].CityName)}</div>
                                 <div class="td_2" style="width:20%">[${jsonData[iii].x} , ${jsonData[iii].y}]</div>
                                 <div class="td_3" style="width:30%">${escapeHtml(jsonData[iii].PlayerName)}</div>
                                 <div class="td_4 rtl" style="width:10%">${dateTimeFormatShort(new Date(jsonData[iii].time_stamp))}</div>
                                 <div class="td_5" style="width:15%">
                                     <button class="full-btn-3x open-world-unit" style="width: 25%" data-x-coord="${jsonData[iii].x}" data-y-coord="${jsonData[iii].y}">${Translate.Button.MenuList.View[UserLag.language]}</button>
                                     <button class="full-btn-3x  fireColonizer" style="width: 25%; height: 26px" data-id-city="${jsonData[iii].id_city_colonized}">طرد المستعمر</button>
                                 </div>
                             </div>`;
                } else {
                    list += `<div class="tr"></div>`;
                }
            }

            var content = `<div class="left-content full">
                            ${list}
                        </div>`;

            $("#WORLD_UNIT_DOMINANT").html(content);

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });
};




$(document).on("click", ".open-world-unit", function() {

    var x_coord = $(this).attr("data-x-coord");
    var y_coord = $(this).attr("data-y-coord");
    $("#dialg_box").slideUp("fast", function() {
        $("#dialg_box").remove();
        uniteMapClick(x_coord, y_coord);
    });

});


$(document).on("click", ".abondonColonizedCity", function() {

    var idCity = $(this).attr("data-id-city");
    $.ajax({
        url: `${API_URL}/api/ADominant/abondonColonizedCity`,
        data: {
            idCity: idCity,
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
            Dominant.cityColonizer();
            if (JsonObject.state === "ok") {
                alert_box.succesMessage("تم التخلى بنجاح");
                Caesar.City.getCityBase();
            } else {
                alert_box.confirmMessage("لست المسيطر على المدينة");
            }

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });
});


$(document).on("click", ".fireColonizer", function() {

    var idCity = $(this).attr("data-id-city");

    alert_box.confirmDialog("تأكيد طرد المستعمر مقابل 1 مساعدة حرية", function() {
        $.ajax({
            url: `${API_URL}/api/ADominant/fireColonizer`,
            data: {
                idCity: idCity,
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
                Dominant.cityColonizer();
                if (JsonObject.state === "ok") {
                    alert_box.succesMessage("تم  الطرد بنجاح");
                    Caesar.City.getCityBase();
                } else if (JsonObject.state === "error_1") {
                    alert_box.confirmMessage("لا توجد مواد كافية ");
                } else {
                    alert_box.confirmMessage("لست المسيطر على المدينة");
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });
    });
});
Caesar.Item.ItemBox = function(Box, pageOffset = 1) {
    var ListString = "";
    var ListOfItem = Matrial.listOf(Box);
    var FilteredList = {};
    var availableItems = Object.keys(ListOfItem).filter(It => Matrial.getPlayerAmount(It) > 0);
    var maxPageCount = Math.ceil(availableItems.length / 12);

    if (maxPageCount === 0) {
        updateDialogPager(0, 0);
        return "";
    }
    if (pageOffset > maxPageCount || pageOffset < 1)
        return "";

    updateDialogPager(pageOffset, maxPageCount);
    $("#dialg_box .right-content .total").attr("mat_table", Box);
    $(".box_content").attr("data-page-for", "box-item");
    var pageItems = availableItems.slice((pageOffset - 1) * 12, pageOffset * 12);
    pageItems.forEach(function(item) {
        FilteredList[item] = ListOfItem[item];
    });

    for (var iii in FilteredList)
        ListString += Matrial.itemUnitWidget(iii, false);

    return ListString;

};


Caesar.Item.ItemMallBox = function(Box, pageOffset = 1) {

    var ListString = "";
    var ListOfItem = Matrial.listOf(Box);
    var FilteredList = {};
    var availableItems = Object.keys(ListOfItem).filter(It => ListOfItem[It].gold > 0);
    var maxPageCount = Math.ceil(availableItems.length / 12);

    if (maxPageCount === 0) {
        updateDialogPager(0, 0);
        return "";
    }
    if (pageOffset > maxPageCount || pageOffset < 1)
        return "";

    updateDialogPager(pageOffset, maxPageCount);
    $("#dialg_box .right-content .total").attr("mat_table", Box);
    $(".box_content").attr("data-page-for", "mall");
    var pageItems = availableItems.slice((pageOffset - 1) * 12, pageOffset * 12);
    pageItems.forEach(function(item) {
        FilteredList[item] = ListOfItem[item];
    });

    for (var iii in FilteredList)
        ListString += Matrial.itemUnitWidget(iii, true);

    return ListString;

};

Caesar.Item.ItemExchangeBox = function(Box, pageOffset = 1) {

    var ListString = "";
    var FilteredList = EXCHANGE_ITEM.filter(It => It.cat === Box || Box === "trade-all");
    var maxPageCount = Math.ceil(FilteredList.length / 9);

    if (maxPageCount === 0) {
        updateDialogPager(0, 0);
        return "";
    }
    if (pageOffset > maxPageCount || pageOffset < 1)
        return "";

    updateDialogPager(pageOffset, maxPageCount);
    $("#dialg_box .right-content .total").attr("mat_table", Box);
    $(".box_content").attr("data-page-for", "exchange");

    FilteredList = FilteredList.slice((pageOffset - 1) * 9, pageOffset * 9);

    for (var iii in FilteredList)
        ListString += Trading.content_unit(FilteredList[iii]);


    return ListString;

};

Caesar.Item.EquipBox = function(pageOffset = 1) {

    var all_equip = "";
    var FilteredList = [];
    var availableEquipment = Caesar.DPlayer.Equip.filter(It => !It.id_hero);
    var maxPageCount = Math.ceil(availableEquipment.length / 12);

    if (maxPageCount === 0) {
        updateDialogPager(0, 0);
        return "";
    }
    if (pageOffset > maxPageCount || pageOffset < 1)
        return "";

    updateDialogPager(pageOffset, maxPageCount);
    $("#dialg_box .right-content .total").attr("mat_table", "equip");
    $(".box_content").attr("data-page-for", "equip");

    FilteredList = availableEquipment.slice((pageOffset - 1) * 12, pageOffset * 12);

    for (var iii in FilteredList)
        all_equip += `  <li class="matrial_unit" data-id-equip="${FilteredList[iii].id_equip}">
                            <div class="img-inside-box">
                                 <img src="${Equipment.getImage(FilteredList[iii].type, FilteredList[iii].part, FilteredList[iii].lvl)}" class="big-img equip-unit" data-equi-part="${FilteredList[iii].part}" data-equi-type="${FilteredList[iii].type}" data-equi-lvl="${FilteredList[iii].lvl}">
                             </div>
                             <div class="txt-inside-box">
                                 <h2>${Equipment.getName(FilteredList[iii].type, FilteredList[iii].part, FilteredList[iii].lvl)}</h2>
                             </div>
                         </li>`;

    return all_equip;

};

function getDialogPageCount(pageFor, itemBox) {
    if (pageFor === "mall")
        return calPageNumber(itemBox, true);
    if (pageFor === "box-item")
        return calPageNumber(itemBox, false);
    if (pageFor === "equip")
        return Math.ceil(Caesar.DPlayer.Equip.filter(It => !It.id_hero).length / 12);
    if (pageFor === "exchange")
        return Trading.calPageNum(itemBox);
    return 0;
}

function renderDialogPage(pageOffset) {
    var $content = $("#dialg_box .box_content");
    var $items = $("#dialg_box .right-content .total");
    var pageFor = $content.attr("data-page-for");
    var itemBox = $items.attr("mat_table");
    var maxPageCount = getDialogPageCount(pageFor, itemBox);
    var content = "";

    if (!Number.isInteger(pageOffset) || pageOffset < 1 || pageOffset > maxPageCount)
        return;

    if (pageFor === "mall")
        content = Caesar.Item.ItemMallBox(itemBox, pageOffset);
    else if (pageFor === "box-item")
        content = Caesar.Item.ItemBox(itemBox, pageOffset);
    else if (pageFor === "equip")
        content = Caesar.Item.EquipBox(pageOffset);
    else if (pageFor === "exchange")
        content = Caesar.Item.ItemExchangeBox(itemBox, pageOffset);
    else
        return;

    if (typeof content !== "string" || content === "")
        return;
    $items.html(content);
}

$(document).on("click", "#nav-item-box-right", function() {

    var currentOffset = Number($(this).attr("data-current-offset"));
    renderDialogPage(currentOffset + 1);
});


$(document).on("click", "#nav-item-box-left", function() {

    var currentOffset = Number($(this).attr("data-current-offset"));
    renderDialogPage(currentOffset - 1);
});
