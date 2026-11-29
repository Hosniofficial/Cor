/* ─────────────────────────────────────────────────────────────────────────────
   Favorite Coordinates (مفضلة الإحداثيات) System
   ───────────────────────────────────────────────────────────────────────────── */
var FavoriteCoord = {
    list: [],
    loaded: false,
    refresh: function(callback) {
        $.ajax({
            url: `${API_URL}/api/APlayer/getFavoriteCoords`,
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'GET',
            success: function(data) {
                if (!Caesar.LBase.isJson(data)) return Caesar.LBase.Error(data);
                var json = JSON.parse(data);
                if (json.state === 'ok' && Array.isArray(json.list)) {
                    FavoriteCoord.list = json.list;
                    FavoriteCoord.loaded = true;
                }
                if (typeof callback === 'function') callback(FavoriteCoord.list);
            },
            error: function() {
                if (typeof callback === 'function') callback([]);
            }
        });
    },
    add: function(x, y, title, callback) {
        var currentCity = Caesar.CurrentCity && Caesar.CurrentCity.City
            ? Caesar.CurrentCity.City
            : (Caesar.CurrentCity || {});
        $.ajax({
            url: `${API_URL}/api/APlayer/addFavoriteCoord`,
            data: {
                x: x,
                y: y,
                title: title,
                id_city: Number(currentCity.id_city || currentCity.idCity || 0),
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data) {
                if (!Caesar.LBase.isJson(data)) return Caesar.LBase.Error(data);
                var json = JSON.parse(data);
                if (json.state === 'ok') {
                    FavoriteCoord.list = json.list || [];
                    alert_box.succesMessage("تمت إضافة الإحداثيات إلى المفضلة بنجاح");
                    if (typeof callback === 'function') callback(true, json);
                } else {
                    alert_box.confirmMessage(json.msg || "تعذر حفظ الإحداثية");
                    if (typeof callback === 'function') callback(false, json);
                }
            },
            error: function() {
                alert_box.failMessage("فشل الاتصال بالخادم");
                if (typeof callback === 'function') callback(false);
            }
        });
    },
    delete: function(idFav, callback) {
        alert_box.confirmDialog("هل أنت متأكد من حذف هذه الإحداثية من المفضلة؟", function() {
            $.ajax({
                url: `${API_URL}/api/APlayer/deleteFavoriteCoord`,
                data: {
                    id_fav: idFav,
                    token: Caesar.Config.AuthToken,
                    server: Caesar.Config.idServer
                },
                type: 'POST',
                success: function(data) {
                    if (!Caesar.LBase.isJson(data)) return Caesar.LBase.Error(data);
                    var json = JSON.parse(data);
                    if (json.state === 'ok') {
                        FavoriteCoord.list = json.list || [];
                        alert_box.succesMessage("تم حذف الإحداثية من المفضلة");
                        if (typeof callback === 'function') callback(true);
                    } else {
                        alert_box.confirmMessage(json.msg || "تعذر حذف الإحداثية");
                        if (typeof callback === 'function') callback(false);
                    }
                },
                error: function() {
                    alert_box.failMessage("فشل الاتصال بالخادم");
                    if (typeof callback === 'function') callback(false);
                }
            });
        });
    },
    modifyTitle: function(idFav, newTitle, callback) {
        $.ajax({
            url: `${API_URL}/api/APlayer/modifyFavoriteCoordTitle`,
            data: {
                id_fav: idFav,
                title: newTitle,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data) {
                if (!Caesar.LBase.isJson(data)) return Caesar.LBase.Error(data);
                var json = JSON.parse(data);
                if (json.state === 'ok') {
                    for (var i = 0; i < FavoriteCoord.list.length; i++) {
                        if (FavoriteCoord.list[i].id_fav == idFav) {
                            FavoriteCoord.list[i].title = json.title;
                            break;
                        }
                    }
                    alert_box.succesMessage("تم تعديل الاسم بنجاح");
                    if (typeof callback === 'function') callback(true);
                } else {
                    alert_box.confirmMessage(json.msg || "تعذر تعديل الاسم");
                    if (typeof callback === 'function') callback(false);
                }
            },
            error: function() {
                alert_box.failMessage("فشل الاتصال بالخادم");
                if (typeof callback === 'function') callback(false);
            }
        });
    },
    renderRows: function() {
        if (!FavoriteCoord.list || FavoriteCoord.list.length === 0) {
            return `<div class="empty-fav-msg">لا توجد إحداثيات مفضلة محفوظة حالياً.<br>يمكنك إضافة إحداثية من النموذج أعلاه أو من شاشة الخريطة مباشرة.</div>`;
        }
        var rows = '';
        var curX = Caesar.CurrentCity && Caesar.CurrentCity.City ? Number(Caesar.CurrentCity.City.x) : 0;
        var curY = Caesar.CurrentCity && Caesar.CurrentCity.City ? Number(Caesar.CurrentCity.City.y) : 0;
        for (var i = 0; i < FavoriteCoord.list.length; i++) {
            var item = FavoriteCoord.list[i];
            var dist = typeof getDistance === 'function' ? getDistance(item.x, item.y) : Math.ceil(Math.sqrt(Math.pow(curX - item.x, 2) + Math.pow(curY - item.y, 2)));
            var safeTitle = typeof escapeHtml === "function" ? escapeHtml(item.title) : item.title;
            rows += `<div class="fav-coord-row" data-id-fav="${item.id_fav}" data-x="${item.x}" data-y="${item.y}">
                <div class="col col-coords">[ ${item.x} , ${item.y} ]</div>
                <div class="col col-title" title="انقر لتعديل الاسم">
                    <span class="fav-title-text">${safeTitle}</span>
                </div>
                <div class="col col-dist">${dist} ميل</div>
                <div class="col col-actions">
                    <button class="full-btn full-btn-1x btn-goto-fav" data-x="${item.x}" data-y="${item.y}">انتقل</button>
                    <button class="full-btn full-btn-1x btn-edit-fav-title" data-id-fav="${item.id_fav}">تعديل</button>
                    <button class="full-btn full-btn-1x btn-del-fav" data-id-fav="${item.id_fav}">حذف</button>
                </div>
            </div>`;
        }
        return rows;
    },
    showDialog: function() {
        FavoriteCoord.refresh(function() {
            var count = FavoriteCoord.list.length;
            var content = `
                <div class="box_content for_fav_coords">
                    <div class="fav-add-bar flex">
                        <div class="input-grp">
                            <label>الاسم:</label>
                            <input type="text" id="fav-input-title" placeholder="اسم الإحداثية..." maxlength="50" class="input" style="width: 140px;" />
                        </div>
                        <div class="input-grp">
                            <label>X:</label>
                            <input type="text" id="fav-input-x" class="only_num input" min="0" max="499" style="width: 50px;" />
                        </div>
                        <div class="input-grp">
                            <label>Y:</label>
                            <input type="text" id="fav-input-y" class="only_num input" min="0" max="499" style="width: 50px;" />
                        </div>
                        <div class="input-grp-btn">
                            <button id="btn-add-manual-fav" class="full-btn full-btn-2x" style="height: 26px; padding: 0 12px;">حفظ الإحداثية</button>
                        </div>
                        <div class="fav-counter-badge">
                            <span id="fav-curr-count">${count}</span> / 50
                        </div>
                    </div>
                    <div class="fav-table-header flex">
                        <div class="col col-coords">الإحداثيات</div>
                        <div class="col col-title">الاسم المخصص</div>
                        <div class="col col-dist">المسافة</div>
                        <div class="col col-actions">إجراءات</div>
                    </div>
                    <div class="fav-table-body scrollable">
                        ${FavoriteCoord.renderRows()}
                    </div>
                </div>
            `;
            var dialog_box = menu_bar.dialogBox(
                "الإحداثيات المفضلة",
                NavBar.FavoriteCoords,
                content,
                0,
                "centered-left-nav"
            );
            dialogBoxShow(dialog_box, function() {
                $("#dialg_box").attr("type", "fav_coords");
                $(".scrollable").niceScroll(SCROLL_BAR_PROP);
            });
        });
    }
};

$(document).on("click", "#btn-show-favorites", function() {
    FavoriteCoord.showDialog();
});

$(document).on("click", ".add-fav-coord-btn", function(e) {
    e.stopPropagation();
    var xCoord = Number($(this).attr("data-x-coord"));
    var yCoord = Number($(this).attr("data-y-coord"));
    var defaultTitle = $(this).attr("data-title") || `إحداثية [${xCoord}, ${yCoord}]`;

    alert_box.confirmWithInput(
        "إضافة الإحداثيات إلى المفضلة",
        `<input type="text" id="fav-coord-name-input" class="input" value="${defaultTitle}" maxlength="50" style="width: 80%; margin: 10px auto; display: block; text-align: center;" />`,
        function() {
            var title = $("#fav-coord-name-input").val().trim() || defaultTitle;
            FavoriteCoord.add(xCoord, yCoord, title);
        }
    );
});

$(document).on("click", "#btn-add-manual-fav", function() {
    var title = $("#fav-input-title").val().trim();
    var x = parseInt($("#fav-input-x").val());
    var y = parseInt($("#fav-input-y").val());

    if (isNaN(x) || isNaN(y) || x < 0 || x > 499 || y < 0 || y > 499) {
        return alert_box.failMessage("الإحداثيات غير صحيحة، يجب أن تكون بين 0 و 499");
    }

    FavoriteCoord.add(x, y, title, function(ok) {
        if (ok) {
            $(".fav-table-body").html(FavoriteCoord.renderRows());
            $("#fav-curr-count").text(FavoriteCoord.list.length);
            $("#fav-input-title").val("");
            $("#fav-input-x").val("");
            $("#fav-input-y").val("");
        }
    });
});

$(document).on("click", ".btn-del-fav", function() {
    var idFav = Number($(this).attr("data-id-fav"));
    if (!idFav) return;
    FavoriteCoord.delete(idFav, function(ok) {
        if (ok) {
            $(".fav-table-body").html(FavoriteCoord.renderRows());
            $("#fav-curr-count").text(FavoriteCoord.list.length);
        }
    });
});

$(document).on("click", ".btn-edit-fav-title", function() {
    var idFav = Number($(this).attr("data-id-fav"));
    var row = $(this).closest(".fav-coord-row");
    var currentTitle = row.find(".fav-title-text").text().trim();

    alert_box.confirmWithInput(
        "تعديل اسم الإحداثية",
        `<input type="text" id="fav-edit-title-input" class="input" value="${currentTitle}" maxlength="50" style="width: 80%; margin: 10px auto; display: block; text-align: center;" />`,
        function() {
            var newTitle = $("#fav-edit-title-input").val().trim();
            if (!newTitle) return alert_box.failMessage("يجب إدخال اسم للإحداثية");
            FavoriteCoord.modifyTitle(idFav, newTitle, function(ok) {
                if (ok) {
                    $(".fav-table-body").html(FavoriteCoord.renderRows());
                }
            });
        }
    );
});

$(document).on("click", ".btn-goto-fav", function() {
    var xCoord = Number($(this).attr("data-x"));
    var yCoord = Number($(this).attr("data-y"));

    $(".close_dialog").click();

    if ($("#WorldCity").attr("data-view") !== "world") {
        $("#WorldCity").click();
    }

    $("#x_coord-input input").val(xCoord);
    $("#y_coord-input input").val(yCoord);
    $("#nav-btn button").click();
});


$(document).on('change keyup', "#resource-input-list ul li .only_num", function() {

    var value = Math.floor($(this).val());
    var resource = $(this).attr("data-resource");

    var total_in = 0;
    $("#resource-input-list ul li .input-warpper input").each(function() {
        total_in += Math.floor($(this).val());
    });



    var remain = Math.floor(Math.max(Market.getMarketMaxTransNum() - total_in, 0));

    $("#resource-input-list ul li .input-warpper input").each(function() {
        $(this).attr("max", Math.min(Math.floor(Caesar.CurrentCity.City[$(this).attr("data-resource")]), remain));
        $(this).attr("step", Math.min(Math.floor(Caesar.CurrentCity.City[$(this).attr("data-resource")]), remain));
    });



    $(this).parent(".input-warpper").prev(".resource").children("span").html(Math.max(0, (Math.floor(Caesar.CurrentCity.City[resource]) - value)));

});



$(document).on('change keyup', "#transport-distin  .only_num", function() {

    var x_coord = Number($("#transport-distin .only_num[data-coord=x]").val()) || 0;
    var y_coord = Number($("#transport-distin .only_num[data-coord=y]").val()) || 0;


    if (x_coord + y_coord > 0) {

        $("#dialg_box .for_market .leftOfLeft .transit-time span")
            .html(changeTimeFormat(Math.ceil((Math.sqrt(Math.pow((Caesar.CurrentCity.City.x - x_coord), 2) + Math.pow((Caesar.CurrentCity.City.y - y_coord), 2)))) * 20));

    } else {
        $("#dialg_box .for_market .leftOfLeft .transit-time span")
            .html(0);
    }
});


$(document).on("click", "#transport-res-inner-nav .nav-title", function() {

    $("#transport-res-inner-nav .nav-title").removeClass("selected");
    $(this).addClass("selected");

    Market.transportedResourcesList($(this).attr("data-in-out"));


});


$(document).on("click", "#statrt-transport-res button", function() {

    var xCoord = $("#transport-distin input[data-coord='x']").val();
    var yCoord = $("#transport-distin input[data-coord='y']").val();

    if (!xCoord || !yCoord)
        return alert_box.failMessage("هذه الإحداثيات غير صحيحة، تأكد منها");



    var Unit = WorldUnit.getWorldUnit(xCoord, yCoord);

    if (!Unit.idCity)
        return alert_box.failMessage("هذه الإحداثيات ليست إحداثيات مدينة");

    var total_resource = 0;
    var resource_to_send = {
        food: 0,
        wood: 0,
        stone: 0,
        metal: 0,
        coin: 0
    };
    $("#resource-input-list ul li .input-warpper input").each(function() {
        resource_to_send[$(this).attr("data-resource")] = Number($(this).val());
        total_resource += Number($(this).val());
    });



    if (total_resource <= 0) {
        alert_box.failMessage("يجب عليك ادخال  الموارد المراد ارسالها");
        return;
    } else if (total_resource > Market.getMarketMaxTransNum()) {
        alert_box.confirmMessage("لا يستطيع الناقلون نقل كمية اكبر من استيعاب السوق لها");
        return;
    }

    if (Number(Caesar.CurrentCity.City.food) < resource_to_send.food || resource_to_send.food < 0) {
        alert_box.failMessage("لا يوجد غذاء كافى ");
        return;
    } else if (Number(Caesar.CurrentCity.City.wood) < resource_to_send.wood || resource_to_send.wood < 0) {
        alert_box.failMessage("لا توجد أخشاب كافية");
        return;
    } else if (Number(Caesar.CurrentCity.City.stone) < resource_to_send.stone || resource_to_send.stone < 0) {
        alert_box.failMessage("لا توجد أحجار كافية");
        return;
    } else if (Number(Caesar.CurrentCity.City.metal) < resource_to_send.metal || resource_to_send.metal < 0) {
        alert_box.failMessage("لا يوجد حديد كافٍ");
        return;
    } else if (Number(Caesar.CurrentCity.City.coin) < resource_to_send.coin || resource_to_send.coin < 0) {
        alert_box.failMessage("لا توجد عملات كافية");
        return;
    }
    var self = $(this);

    $.ajax({

        url: `${API_URL}/api/ACityMarketTrans/transportResource`,
        data: {
            food: resource_to_send.food,
            wood: resource_to_send.wood,
            stone: resource_to_send.stone,
            metal: resource_to_send.metal,
            coin: resource_to_send.coin,
            idCityFrom: Caesar.CurrentCity.City.id_city,
            idCityTo: Unit.idCity,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        beforeSend: function(xhr) {
            self.prop("disabled", true);
            self.attr("disabled", "disabled");
            waitCursor();
        },
        success: function(data, textStatus, jqXHR) {

            self.prop("disabled", false);
            self.removeAttr("disabled");
            unwaitCursor();
            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);



            var JsonData = JSON.parse(data);

            if (JsonData.state == "error_0")
                return alert_box.failMessage("كمية المواد غير صحيحة");
            if (JsonData.state == "error_1")
                return alert_box.confirmMessage("لا يمكنك ارسال بعثات اخرى خارج المدينة جميع النقالين بالخارج");
            if (JsonData.state == "error_2")
                return alert_box.confirmMessage("لا يستطيع السوق نقل هذة الكمية");
            if (JsonData.state == "error_3")
                return alert_box.confirmMessage("لا توجد موارد كافية فى المدينة");

            Market.transportedResourcesList("out");

            Caesar.CurrentCity.City.food = Number(JsonData.cityRes.food);
            Caesar.CurrentCity.City.wood = Number(JsonData.cityRes.wood);
            Caesar.CurrentCity.City.stone = Number(JsonData.cityRes.stone);
            Caesar.CurrentCity.City.metal = Number(JsonData.cityRes.metal);
            Caesar.CurrentCity.City.coin = Number(JsonData.cityRes.coin);
            city_profile.refresh_resource_view();

            alert_box.succesMessage("تم ارسال النقالين بنجاح");


        },
        error: function(jqXHR, textStatus, errorThrown) {


        }

    });



});




$(document).on("click", "#auction-buy-btn button", function() {

    $("#under-inner-nav .sell-or-buy .buy input").prop("checked", true);
    $("#under-inner-nav .unite-price input").val(MARKET_DEAL_LIST.buyOffers[0] ? MARKET_DEAL_LIST.buyOffers[0].unit_price : 0);

});

$(document).on("click", "#auction-sell-btn button", function() {

    $("#under-inner-nav .sell-or-buy .sell input").prop("checked", true);
    $("#under-inner-nav .unite-price input").val(MARKET_DEAL_LIST.sellOffers[0] ? MARKET_DEAL_LIST.sellOffers[0].unit_price : 0);

});


$(document).on("click", ".acce-transport-deal", function() {

    var id_trans = $(this).attr("data-id-trans");
    var self = $(this);
    if (!id_trans) {
        alert_box.failMessage("حدث خطأ");
    }
    if (Matrial.getPlayerAmount("shopping_car") < 1) {
        alert_box.confirmMessage("لا توجد لديك عربات نقل للقيام بالعملية");
        return;
    }

    alert_box.confirmDialog("تأكيد استخدام عربة نقل واحدة لتسريع عملية النقل", function() {

        $.ajax({
            url: `${API_URL}/api/ACityMarketTrans/speedUpTransport`,
            data: {
                idTrans: id_trans,
                idCity: Caesar.CurrentCity.City.id_city,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {
                self.attr("disabled", "disabled");
                waitCursor();
            },
            success: function(data, textStatus, jqXHR) {
                unwaitCursor();
                self.removeAttr("disabled");

                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonData = JSON.parse(data);

                if (JsonData.state == "error_0")
                    return alert_box.failMessage("لقد تم إتمام هذه النقلة بالفعل");
                if (JsonData.state == "error_1")
                    return alert_box.failMessage("لقد تم تسريع هذه النقلة بالفعل");
                if (JsonData.state == "error_2")
                    return alert_box.failMessage("لا توجد عربات نقل كافية لتسريع هذه الدفعة");

                $("#transport-res-inner-nav .selected").click();
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

    });

});
