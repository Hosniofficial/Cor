var _lastBuildingClickTime = 0;
var _lastBuildingClickPlace = null;
function buildingClick(place, fast) {
    if ($("#luck-wheel-over-lay:visible").length > 0) return;
    var now = Date.now();
    if (place === _lastBuildingClickPlace && (now - _lastBuildingClickTime) < 300) {
        return;
    }
    _lastBuildingClickTime = now;
    _lastBuildingClickPlace = place;
    fast = Boolean(fast) || $("#dialg_box.for_building:visible").length > 0;
    if (place)
        Building.showDialogBox(place, fast);
}

function formatTributaryDate(timestamp) {
    var value = Number(timestamp);
    return value > 0 ? new Date(value * 1000).toLocaleDateString("ar-EG") : "—";
}

function renderCitySovereignty(data) {
    var balance = data.balance || {};
    var sovereign = data.sovereign;
    var tributaries = data.tributaries || [];
    var rows = tributaries.map(function(city) {
        return `<div class="tr">
                    <div class="td_1 ellipsis" style="width:20%" title="${escapeHtml(city.name)}">${escapeHtml(city.name)}</div>
                    <div class="td_2" style="width:15%">[${Number(city.x)}, ${Number(city.y)}]</div>
                    <div class="td_3 ellipsis" style="width:25%" title="${escapeHtml(city.owner_name)}">${escapeHtml(city.owner_name)}</div>
                    <div class="td_4" style="width:10%">${getArabicNumbers(city.lvl)}</div>
                    <div class="td_5" style="width:30%">${formatTributaryDate(city.colonized_at)}</div>
                </div>`;
    });
    if (!rows.length) {
        rows.push('<div class="tr"><div class="td_1" style="width:100%;text-align:center">لا توجد مدن تابعة لهذه المدينة.</div></div>');
    }
    for (var rowIndex = rows.length; rowIndex < 6; rowIndex++) {
        rows.push('<div class="tr"></div>');
    }
    rows = rows.join("");

    var parent = sovereign
        ? `<div class="tr">
               <div class="td_1" style="width:20%">المدينة السيادية</div>
               <div class="td_2 ellipsis" style="width:20%">${escapeHtml(sovereign.name)}</div>
               <div class="td_3" style="width:20%">[${Number(sovereign.x)}, ${Number(sovereign.y)}]</div>
               <div class="td_4" style="width:15%">المالك</div>
               <div class="td_5 ellipsis" style="width:25%">${escapeHtml(sovereign.owner_name)}</div>
           </div>`
        : `<div class="tr">
               <div class="td_1" style="width:20%">المدينة السيادية</div>
               <div class="td_2" style="width:80%">لا توجد مدينة سيادية؛ هذه المدينة مستقلة.</div>
           </div>`;
    var abandon = data.canAbandon
        ? `<div class="tr">
               <div class="td_1" style="width:100%">
                   <button id="tributary-abandon-city" class="full-btn full-btn-2x">التخلي عن هذه المدينة</button>
               </div>
           </div>
           <div id="tributary-abandon-confirm" class="tr" style="display:none">
               <div class="td_1" style="width:70%">
                   <p>سيُحذف مخزون المدينة ومبانيها والبراري والجنود والأبطال المقيمون فيها. كما ستتحرر المدن التابعة لها. أدخل كلمة المرور للتأكيد.</p>
                   <input id="tributary-abandon-password" type="password" class="input" autocomplete="current-password" maxlength="72"/>
               </div>
               <div class="td_2" style="width:30%">
                   <button id="tributary-abandon-submit" class="full-btn full-btn-2x">تأكيد التخلي</button>
                   <button id="tributary-abandon-cancel" class="full-btn full-btn-2x">إلغاء</button>
               </div>
           </div>`
        : "";
    var status = sovereign ? "تابعة" : tributaries.length ? "سيادية" : "مستقلة";
    var content = `<div class="left-content full sovereignty-container">
                       <div class="th sovereignty-tabs">
                           <button class="full-btn full-btn-2x selected" data-tributary-view="sovereign" aria-selected="true">مدينة السيادة</button>
                           <button class="full-btn full-btn-2x" data-tributary-view="tributary" aria-selected="false">المدينة التابعة</button>
                       </div>
                       <div id="tributary-sovereign-view" class="sovereignty-view">
                           <div class="tr">
                               <div class="td_1" style="width:20%">حالة المدينة</div>
                               <div class="td_2" style="width:15%">${status}</div>
                               <div class="td_3" style="width:20%">المدينة السيادية</div>
                               <div class="td_4 ellipsis" style="width:25%">${sovereign ? escapeHtml(sovereign.name) : "—"}</div>
                               <div class="td_5" style="width:20%">المدن التابعة: ${getArabicNumbers(tributaries.length)}</div>
                           </div>
                           <div class="th">
                               <div class="td_1 ellipsis" style="width:20%">المدينة</div>
                               <div class="td_2 ellipsis" style="width:15%">الإحداثيات</div>
                               <div class="td_3 ellipsis" style="width:25%">المالك</div>
                               <div class="td_4 ellipsis" style="width:10%">المستوى</div>
                               <div class="td_5 ellipsis" style="width:30%">تاريخ التبعية</div>
                           </div>
                           <div class="territory-card-list sovereignty-list">${rows}</div>
                           <div class="th">
                               <div class="td_1" style="width:20%">رصيد الجزية</div>
                               <div class="td_2" style="width:20%">الغذاء</div>
                               <div class="td_3" style="width:20%">الخشب</div>
                               <div class="td_4" style="width:20%">الحجر</div>
                               <div class="td_5" style="width:20%">المعدن</div>
                           </div>
                           <div class="tr">
                               <div class="td_1" style="width:20%"></div>
                               <div class="td_2" style="width:20%"><span class="sovereignty-resource-value"><img src="${RESOURCE_IMAGE.food}" alt="الغذاء"/>${getArabicNumbers(balance.food || 0)}</span></div>
                               <div class="td_3" style="width:20%"><span class="sovereignty-resource-value"><img src="${RESOURCE_IMAGE.wood}" alt="الخشب"/>${getArabicNumbers(balance.wood || 0)}</span></div>
                               <div class="td_4" style="width:20%"><span class="sovereignty-resource-value"><img src="${RESOURCE_IMAGE.stone}" alt="الحجر"/>${getArabicNumbers(balance.stone || 0)}</span></div>
                               <div class="td_5" style="width:20%"><span class="sovereignty-resource-value"><img src="${RESOURCE_IMAGE.metal}" alt="المعدن"/>${getArabicNumbers(balance.metal || 0)}</span></div>
                           </div>
                       </div>
                       <div id="tributary-dependent-view" class="sovereignty-view" style="display:none">
                           <div class="th">
                               <div class="td_1" style="width:20%">المدينة السيادية</div>
                               <div class="td_2" style="width:20%">المدينة</div>
                               <div class="td_3" style="width:20%">الإحداثيات</div>
                               <div class="td_4" style="width:15%">المالك</div>
                               <div class="td_5" style="width:25%">التفاصيل</div>
                           </div>
                           ${parent}
                           <div class="tr">
                               <div class="td_1" style="width:100%">تبقى هذه المدينة ومحتوياتها مملوكة للاعب الأصلي. ويمكن لقوات المدينة السيادية الانضمام للدفاع عنها.</div>
                           </div>
                           ${abandon}
                       </div>
                   </div>`;
    $("#WORLD_UNIT_DOMINANT").html(content);
}

function isCitySovereigntyTabActive() {
    return $("#WORLD_UNIT_DOMINANT").length > 0 &&
        $("#dialg_box .nav_bar .left-nav li[head_title='sovereignty']").hasClass("selected");
}

function loadCitySovereignty() {
    if (!Caesar.CurrentCity || !Caesar.CurrentCity.City) return;
    var cityId = Number(Caesar.CurrentCity.City.id_city);
    $.ajax({
        url: `${API_URL}/api/ACityPalace/getSovereignty`,
        data: {
            idCity: cityId,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        success: function(data) {
            if (!Caesar.LBase.isJson(data)) {
                return Caesar.LBase.Error(data);
            }
            var result = typeof data === "string" ? JSON.parse(data) : data;
            if (!isCitySovereigntyTabActive()) return;
            if (result.state !== "ok") {
                alert_box.failMessage("تعذر تحميل بيانات السيادة والتبعية");
                return;
            }
            renderCitySovereignty(result);
        },
        error: function(jqXHR) {
            console.error("Failed to load city sovereignty", jqXHR.status, jqXHR.statusText);
            if (isCitySovereigntyTabActive())
                alert_box.failMessage("تعذر تحميل بيانات السيادة والتبعية");
        }
    });
}

$(document).on("click", "[data-tributary-view]", function() {
    var showTributary = $(this).attr("data-tributary-view") === "tributary";
    var activeView = showTributary ? "tributary" : "sovereign";
    $("#tributary-sovereign-view").css("display", showTributary ? "none" : "flex");
    $("#tributary-dependent-view").css("display", showTributary ? "flex" : "none");
    $("#WORLD_UNIT_DOMINANT [data-tributary-view]")
        .removeClass("selected")
        .attr("aria-selected", "false")
        .filter(function() {
            return $(this).attr("data-tributary-view") === activeView;
        })
        .addClass("selected")
        .attr("aria-selected", "true");
});

$(document).on("click", "#tributary-abandon-city", function() {
    alert_box.confirmDialog(
        "تحذير: التخلي عن المدينة يحذف محتوياتها المحلية ويحرر المدن التابعة لها. هل تريد المتابعة؟",
        function() {
            $("#tributary-abandon-confirm").css("display", "flex");
            $("#tributary-abandon-password").val("").trigger("focus");
        }
    );
});

$(document).on("click", "#tributary-abandon-cancel", function() {
    $("#tributary-abandon-password").val("");
    $("#tributary-abandon-confirm").hide();
});

$(document).on("click", "#tributary-abandon-submit", function() {
    var password = $("#tributary-abandon-password").val();
    var cityId = Number(Caesar.CurrentCity.City.id_city);
    if (!password) {
        alert_box.failMessage("أدخل كلمة المرور لتأكيد التخلي عن المدينة");
        return;
    }

    $(this).prop("disabled", true);
    $.ajax({
        url: `${API_URL}/api/ACityPalace/abandonCity`,
        data: {
            idCity: cityId,
            password: password,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: "POST",
        success: function(data) {
            if (!Caesar.LBase.isJson(data)) {
                alert_box.failMessage("تعذر تأكيد التخلي عن المدينة");
                $("#tributary-abandon-submit").prop("disabled", false);
                return Caesar.LBase.Error(data);
            }
            var result = typeof data === "string" ? JSON.parse(data) : data;
            if (result.state === "ok") {
                alert_box.succesMessage("تم التخلي عن المدينة بنجاح");
                window.setTimeout(function() {
                    window.location.reload();
                }, 700);
                return;
            }

            var messages = {
                error_password: "كلمة المرور غير صحيحة",
                error_last_city: "لا يمكنك التخلي عن آخر مدينة",
                error_main_city: "لا يمكنك التخلي عن العاصمة الأساسية",
                error_city_busy: "لا يمكن التخلي عن المدينة أثناء تحرك أبطالها أو وجود معركة أو نقل موارد"
            };
            alert_box.failMessage(messages[result.state] || "تعذر التخلي عن المدينة");
            $("#tributary-abandon-submit").prop("disabled", false);
        },
        error: function(jqXHR) {
            console.error("Failed to abandon city", jqXHR.status, jqXHR.statusText);
            alert_box.failMessage("تعذر التخلي عن المدينة");
            $("#tributary-abandon-submit").prop("disabled", false);
        }
    });
});



// get upgrade data acording to  building type








$(document).on("click", ".reduce-time-for-jop img", function() {



    var idTask = $(this).attr("data-id-task");
    var matrial_to_use = [
        "polit_a",
        "polit_b",
        "polit_c",
        "polit_d"
    ];

    BoxOfMatrialToUse(matrial_to_use, "jop_acce", 1, idTask);




});




/*____________________________________________________________________________*/
/*------------------------NAVIGATE INTO WORSHIP HELPER--------------------*/

$(document).on("click", "#helper-choose li", function() {

    $("#helper-choose li").removeClass("selected");
    $(this).addClass("selected");

    var index = $(this).attr("index");
    var helper = $(this).attr("helper-type");

    var desc = ` ${BuildingConstData[BUILDING_TYPS.WORSHIP].helpers[index][(UserLag.language+"_title")]} :> ${BuildingConstData[BUILDING_TYPS.WORSHIP].helpers[index].desc}  `;

    $("#helper-desc").html(desc);
    $("#confirmChoose button").attr("helper-type", helper);

});



/*confirm  usinng helper*/
$(document).on("click", "#confirmChoose button", function() {

    var helper = $(this).attr("helper-type");
    $.ajax({

        url: `${API_URL}/api/ACity/changeCityHelper`,
        data: {
            idCity: Caesar.CurrentCity.City.id_city,
            newHelper: helper,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (isJson(data)) {
                var json_data = typeof data === "string" ? JSON.parse(data) : data;
            } else {
                Caesar.LBase.Error(data);
                return;
            }

            if (json_data.state === "ok") {
                Caesar.CurrentCity.City = json_data.City;
                $(".box_content").replaceWith(Building.dialogBoxContnet_forworship());
                alert_box.succesMessage("تم تعديل المساعد بنجاح");

            } else {

                alert_box.confirmMessage("لم يتم تغيير المساعد");

            }

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });


});


/*___________________________________________________________________________*/
/*                                          changeChoose                     */

$(document).on("click", "#changeChoose button", function() {

    var matrial_to_use = [
        "help_house_chng"
    ];

    BoxOfMatrialToUse(matrial_to_use, "reset_helper");

});



/*___________________________________________________________________________*/
/*-----------------------------WOUNDED THERYPY-------------------------------*/

$(document).on("click", ".cure .therapy ", function() {

    var army_type = $(this).parent().attr("army_type");
    var amount = $(this).parent().attr("amount");

    if (Number(amount) === 0) {

        alert_box.confirmMessage("لا توجد قوات لمداواتها");
        return;

    }

    var idCity = Caesar.CurrentCity.City.id_city;

    alert_box.confirmDialog(`تأكيد مداواة ${amount} ${Caesar.BaseData.Army[army_type].ar_title} مقابل ${amount*Caesar.BaseData.Army[army_type].coin} عملة سسترسس`, function() {

        $.ajax({
            url: `${API_URL}/api/ACity/cureCityWounded`,
            data: {
                idCity: idCity,
                armyType: army_type,
                server: Caesar.Config.idServer,
                token: Caesar.Config.AuthToken
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                if (isJson(data)) {
                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                } else {
                    Caesar.LBase.Error(data);
                }


                if (json_data.state === "ok") {

                    Caesar.City.getCity(idCity).Wounded = json_data.cityWounded;
                    Caesar.City.getCity(idCity).City = json_data.cityRes;
                    $(".cure").each(function() {
                        var type = $(this).attr("army_type");
                        var remaining = Number(json_data.cityWounded[type]) || 0;
                        $(this).prev(".amount").html(getArabicNumbers(remaining));
                        $(this).attr("amount", remaining);
                    });

                } else if (json_data.state === "error_1") {
                    alert_box.confirmMessage(`ليس لديك عملات كافية لمداواة الجرحى </br>
                                                    كمية العملات المطلوبة ${json_data.coinAmount}`);
                } else if (json_data.state === "error_0") {

                    alert_box.confirmMessage("لا يمكن مداواة هذه القوات");

                } else {

                    alert_box.confirmMessage("لا يمكن مداواة هذه القوات");

                }

                city_profile.refresh_army_view();
                city_profile.refresh_resource_view();

            },
            error: function(jqXHR, textStatus, errorThrown) {
                console.error("Failed to cure wounded troops", jqXHR.status, jqXHR.statusText);
                alert_box.failMessage("تعذر مداواة الجنود، حاول مرة أخرى");
            }

        });

    });


});





/*----------------------------------------------------------------------------*/
/*                              FIRE WOUNDED SOLIDIER                         */
$(document).on("click", ".cure .fire-wounded", function() {

    var army_type = $(this).parent().attr("army_type");
    var amount = $(this).parent().attr("amount");
    var self_ = $(this);

    if (Number(amount) === 0) {

        alert_box.confirmMessage("لا  يوجد قوات لطردها");
        return;

    }
    var idCity = Caesar.CurrentCity.City.id_city
    alert_box.confirmDialog(`تأكيد طرد ${amount} ${Caesar.BaseData.Army[army_type].ar_title}`, function() {
        $.ajax({
            url: `${API_URL}/api/ACity/fireCityWounded`,
            data: {
                idCity: idCity,
                armyType: army_type,
                server: Caesar.Config.idServer,
                token: Caesar.Config.AuthToken
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data);

                var json_data = typeof data === "string" ? JSON.parse(data) : data;

                if (json_data.state === "ok") {

                    self_.parent().prev(".amount").html(getArabicNumbers(0));
                    self_.parent().attr("amount", 0);

                    Caesar.City.getCity(idCity).Wounded = json_data.cityWounded;
                    Caesar.City.getCity(idCity).City = json_data.cityRes;


                } else {

                    alert_box.confirmMessage("لا يمكن طرد أو مداواة هذه القوات");

                }
                city_profile.refresh_army_view();
                city_profile.refresh_resource_view();
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });
    })

});






$(document).on("click", "#add-motiv-palace", function() {

    var matrial_to_use = [
        "motiv_60",
        "motiv_7"
    ];

    BoxOfMatrialToUse(matrial_to_use, "add_city_builder");

});











$(document).on("click", "#job-typs td", function() {

    var building_type = $(this).attr("building_type");
    var place = $(this).attr("place");

    $(".box_content").replaceWith(Building.dialogBoxContent_forjop(building_type, place));

    var building_obj = BuildingConstData[Caesar.City.getCity().BuildingType[place]];
    var icon = building_obj.icon;
    var paragraph = building_obj.functionDesc;
    var Upgradable = Building.isUpgradable(building_type, Caesar.City.getCity().BuildingLvl[place]);
    var header = Building.dialogBoxHeader(icon, Caesar.City.getCity().BuildingType[place], Caesar.City.getCity().BuildingLvl[place], paragraph, Upgradable, place);


    $(".box_header").replaceWith(header);

    $(".upgrade_req_tooltip").replaceWith(getUpgradeData(place));


});




/*
 *    cunstruct building
 */

$(document).on("click", ".construct_building", function() {
    var $btn = $(this);
    if ($btn.data("busy")) return;

    var building_place = $(".for_building_box").attr("data-building-place");
    var building_type = Number($(".for_building_box").attr("data-building-type"));
    var building_lvl = Number($(".for_building_box").attr("data-building-lvl"));
    var building_to_build = Number($(this).attr("data-building"));

    if (parseInt(building_lvl) !== 0 || parseInt(building_type) !== 0 || !building_place) {

        alert_box.confirmMessage(" لا يمكنك بناء  مبنى جديد هنا !");
        return;
        /*   this buildings sould be one in the city*/
    } else if (cityHasType(building_to_build) !== false && (building_to_build >= 6)) {

        alert_box.confirmMessage(`لا يمكنك بناء أكثر من ${BuildingConstData[building_to_build].title} واحد في المدينة`);
        return;

    } else {
        var availability = getNewBuildingAvailability(building_to_build);
        $btn.closest(".building-option")
            .find(".building-construction-tooltip")
            .replaceWith(renderNewBuildingRequirementTooltip(building_to_build));
        if (!availability.ready) {
            $btn.remove();
            return;
        }

        $btn.data("busy", true).css("pointer-events", "none");

        $.ajax({

            url: `${API_URL}/api/ACityBuilding/constructNewBuilding`,
            data: {
                buildingPlace: building_place,
                buildingType: building_to_build,
                templePlace: cityHasType(BUILDING_TYPS.WORSHIP),
                idCity: Caesar.CurrentCity.City.id_city,
                server: Caesar.Config.idServer,
                token: Caesar.Config.AuthToken

            },
            type: 'POST',
            complete: function() {
                $btn.data("busy", false).css("pointer-events", "auto");
            },
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data);

                var json_data = JSON.parse(data)

                if (json_data.state === "ok") {

                    for (var iii in json_data.list)
                        Caesar.TimedTask.TaskList.Building[json_data.list[iii].id] = json_data.list[iii];

                    Caesar.City.getCity().BuildingLvl[building_place] = 1;
                    Caesar.City.getCity().BuildingType[building_place] = building_to_build;


                    $(".close_dialog").click();

                    buildingClick(building_place, true);
                    fillCityWithBuilding();
                    Caesar.TimedTask.refreshListView();
                    Caesar.City.getCityBase();

                } else if (json_data.state === "error_0") {
                    alert_box.failMessage("لا يوجد بنائين فى المدينة");
                } else if (json_data.state === "error_1") {
                    alert_box.failMessage("عليك توظيف المزيد من البنائين");
                } else if (json_data.state === "error_2") {
                    alert_box.failMessage("شروط البناء غير كافية");
                } else if (json_data.state === "error_1") {
                    alert_box.failMessage(json_data.msg || "مساحة الدفاعات داخل السور لا تكفى للعدد المطلوب");
                } else if (json_data.state === "error_2") {
                    alert_box.failMessage(json_data.msg || "عدد السكان العاطلين لا يكفى للعدد المطلوب");
                } else if (json_data.state === "error_3") {
                    alert_box.failMessage("اقصى مستوى للوصول اليه هو 30");
                } else if (json_data.state === "error_cond" || json_data.state === "error_res" ||
                    json_data.state === "error_max" || json_data.state === "error_occupied") {
                    alert_box.failMessage(json_data.msg || "شروط البناء غير مستوفاة");
                } else {

                    alert_box.confirmMessage("حدث خطأ");

                }





            },
            error: function(jqXHR, textStatus, errorThrown) {
                alert_box.failMessage("تعذر إنشاء المبنى، حاول مرة أخرى.");
            }

        });

    }



});



/*
 *    change  city storage ration
 */
$(document).on("click", "#accept-store-new-val button", function() {

    var food_val = Number($("#cap-food-input").val());
    var wood_val = Number($("#cap-wood-input").val());
    var stone_val = Number($("#cap-stone-input").val());
    var metal_val = Number($("#cap-metal-input").val());

    if (food_val < 0 || wood_val < 0 || stone_val < 0 || metal_val < 0) {


        alert_box.failMessage("إحدى القيم غير صحيحة");
        return;
    }

    if ((food_val + wood_val + stone_val + metal_val) > 100) {

        alert_box.confirmMessage("لا يمكن ان تكون نسبة التخزين اكبر من %100");
        return;
    }

    var idCity = Caesar.CurrentCity.idCity;
    $.ajax({

        url: `${API_URL}/api/ACityStorage/updatePercentage`,
        data: {
            foodPerc: food_val,
            woodPerc: wood_val,
            stonePerc: stone_val,
            metalPerc: metal_val,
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


            if (JsonObject.state === "ok") {
                var expandedCityId = Number(JsonObject.City.id_city);
                var expandedCity = JsonObject.City;
                Caesar.City.getCity(idCity).City = expandedCity;
                if (Number(Caesar.CurrentCity.City.id_city) === expandedCityId) {
                    Caesar.CurrentCity.City = expandedCity;
                }
                Caesar.City.getCity(idCity).Storage = JsonObject.cityStorage;
                buildingClick($(".box_content").attr("data-building-place"), true);
                city_profile.refresh_resource_view();
                alert_box.succesMessage("تم تعديل النسب بنجاح");
            } else if (JsonObject.state === "error_0") {
                alert_box.failMessage("لا يمكن ان يكون  مجموع النسب اعلى من 100%");
            } else if (JsonObject.state === "error_1") {
                alert_box.failMessage("إحدى القيم غير صحيحة");
            }
        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });



});



$(document).on("click", "#go-building-left", function() {

    var current_index = $(this).parents(".right-nav").attr("data-current-index");
    var building_type = $(this).parents(".right-nav").attr("data-building-type");

    var max_count = 0;
    var index = 0;
    var building_places = [];

    for (var obj in Caesar.City.getCity().BuildingType) {
        if (obj !== "id_player" && obj !== "id_city" && Number(Caesar.City.getCity().BuildingType[obj]) === Number(building_type)) {
            max_count++;
            building_places.push(obj);
        }
    }

    var coming_place = building_places[current_index - 1] || building_places[0];
    buildingClick(coming_place, true);


});

$(document).on("click", "#go-building-right", function() {

    var current_index = Number($(this).parents(".right-nav").attr("data-current-index"));
    var building_type = $(this).parents(".right-nav").attr("data-building-type");

    var max_count = 0;
    var index = 0;
    var building_places = [];

    for (var obj in Caesar.City.getCity().BuildingType) {
        if (obj !== "id_player" && obj !== "id_city" && Number(Caesar.City.getCity().BuildingType[obj]) === Number(building_type)) {
            max_count++;
            building_places.push(obj);
        }
    }

    var coming_place = building_places[current_index + 1] || building_places[max_count - 1];
    buildingClick(coming_place, true);


});





$(document).on("PlayerReady", "html", function() {
    $.ajax({
        url: `${API_URL}/js${Caesar.Config.JsVersion}/json/buildingReqData.json`,
        success: function(data, textStatus, jqXHR) {
            Caesar.Building.BuildingData = data;
        },
        error: function(jqXHR, textStatus, errorThrown) {
            console.error("[Building] Failed to load construction requirements", textStatus, errorThrown);
        }
    });
});
Caesar.Building.verfiyCondetion = function(BuildingType, BuildingLvl) {

    var LvlReq = Caesar.Building.BuildingData[BuildingType].lvlRequirment[Math.min(BuildingLvl, 29)].condetion;

    var condetion = [];

    for (var iii in LvlReq) {
        var verfied = true;
        var text = "";

        if (LvlReq[iii].type === "building") {
            if (Building.BuildingWithMaxLvl(LvlReq[iii].BuildingType) < LvlReq[iii].lvl)
                verfied = false;
            text = `${BuildingConstData[LvlReq[iii].BuildingType].title} مستوى ${LvlReq[iii].lvl}`

        } else if (LvlReq[iii].type === "item") {
            if (Matrial.getPlayerAmount(LvlReq[iii].item) < LvlReq[iii].amount)
                verfied = false;
            text = `${LvlReq[iii].amount} ${Matrial.getMatrialName(LvlReq[iii].item)}`;
        } else if (LvlReq[iii].type === "population") {
            if (Caesar.CurrentCity.City.pop < LvlReq[iii].amount)
                verfied = false;
            text = `${LvlReq[iii].amount} سكان`;
        }
        condetion.push({
            Txt: text,
            verfied: verfied
        });
    }

    return condetion;
};

Caesar.Building.refreshView = function() {
    buildingClick($(".box_content").attr("data-building-place"), true);
};




