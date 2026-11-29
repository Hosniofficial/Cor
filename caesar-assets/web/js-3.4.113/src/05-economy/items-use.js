/*
 * 
 * @param {string} user_for   اسم الحالة الى هتستعمل فيها الحاجة دى 
 * @param {string} matrial هنا اسم المتريل الى  هيستملوها 
 * 
 * @returns {undefined}
 */

/*special material*/
/* global matrial_player, Caesar.CurrentCity.City, city_profile */

const SPECIAL_MATRIAL = ["certain_move", "random_move", "tagned_3p", "tagned_4p", "tagned_5p", "tagned_6p", "tagned_7p", "tagned_8p"];
/**
 * 
 * @param {type} user_for
 * @param {sting} matrial
 * @param {object} other  optional
 * @returns {undefined}
 */
function useMatrial(user_for, matrial, other) {

    var idCity = Number(Caesar.CurrentCity.City.id_city);
    $("#useItemButton").attr("disabled", true);
    if (Matrial.getPlayerAmount(matrial) <= 0) {

        $("#over_lay_alert").remove();
        alert_box.confirmMessage("لا يوجد لديك " + Matrial.getMatrial(matrial).name + "  فى صندوق الموارد خاصتك");
        return;
    }

    /*
     *  user wants to add xp to hero
     */
    if (user_for === "add_xp") {

        if (!heroAvailableForTask(Caesar.CurrentHero.Hero.id_hero)) {
            $("#over_lay_alert").remove();
            $("#over_lay").remove();
            alert_box.confirmMessage("لا يمكن اضافة خبرة للبطل حيث ان البطل بالخارج");
            return;
        }

        var idHero = Caesar.CurrentHero.Hero.id_hero;
        $.ajax({
            url: `${API_URL}/api/AHero/addExp`,
            data: {
                itemToUse: matrial,
                idHero: idHero,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {
                    Caesar.Hero.getHero(idHero).Hero = JsonObject.Hero;
                    $("#over_lay_alert").remove();
                    $("#over_lay").remove();
                    Matrial.takeFrom(matrial, 1);
                    $(".middle-content").replaceWith(army.middle_content(Caesar.CurrentHero));
                    alert_box.succesMessage(` +${JsonObject.Exp} EXP`);
                } else if (JsonObject.state === "error_max_level") {
                    $("#over_lay_alert").remove();
                    $("#over_lay").remove();
                    alert_box.confirmMessage("وصل البطل إلى الحد الأقصى للمستوى");
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });
        /*
         *  user wants to add power to hero
         */
    } else if (user_for === "add_power") {

        if (!heroAvailableForTask(Caesar.CurrentHero.Hero.id_hero)) {
            $("#over_lay_alert").remove();
            $("#over_lay").remove();
            alert_box.confirmMessage("لا يمكن اضافة قوة بدنية للبطل حيث ان البطل بالخارج");
            return;
        }
        var idHero = Caesar.CurrentHero.Hero.id_hero;
        $.ajax({
            url: `${API_URL}/api/AHero/addPower`,
            data: {
                itemToUse: matrial,
                idHero: idHero,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {

                    Caesar.Hero.getHero(idHero).Hero = JsonObject.Hero;
                    $("#over_lay_alert").remove();
                    $("#over_lay").remove();
                    Matrial.takeFrom(matrial, 1);
                    $(".middle-content").replaceWith(army.middle_content(Caesar.CurrentHero));
                    alert_box.succesMessage(` +${JsonObject.power} قوة بدنية`);
                } else if (JsonObject.state === "error_0") {
                    alert_box.failMessage("البطل ليس ملك لك");
                } else if (JsonObject.state === "error_1") {
                    alert_box.failMessage("البطل فى اعلى قدرة بدنية ممكنة");
                } else if (JsonObject.state === "error_2") {
                    alert_box.failMessage("لا تمتلك مواد كافية");
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });
        /*
         *  user wants to add loyality to hero
         */
    } else if (user_for === "add_loy") {

        if (!heroAvailableForTask(Caesar.CurrentHero.Hero.id_hero)) {
            $("#over_lay_alert").remove();
            $("#over_lay").remove();
            alert_box.confirmMessage("لا يمكن اضافة  ولاء للبطل حيث ان البطل بالخارج");
            return;
        }
        var idHero = Caesar.CurrentHero.Hero.id_hero;
        $.ajax({
            url: `${API_URL}/api/AHero/addLoy`,
            data: {
                itemToUse: matrial,
                idHero: idHero,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {
                    Caesar.Hero.getHero(idHero).Hero = JsonObject.Hero;
                    $("#over_lay_alert").remove();
                    $("#over_lay").remove();
                    Matrial.takeFrom(matrial, 1);
                    $(".middle-content").replaceWith(army.middle_content(Caesar.CurrentHero));
                    alert_box.succesMessage(` +${JsonObject.loy}  ولاء`);
                } else if (JsonObject.state === "error_0") {
                    alert_box.failMessage("البطل ليس ملك لك");
                } else if (JsonObject.state === "error_1") {
                    alert_box.failMessage("البطل فى اعلى قدرة ولاء ممكنة");
                } else if (JsonObject.state === "error_2") {
                    alert_box.failMessage("لا تمتلك مواد كافية");
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });
    } /* end add loyality*/
    else if (user_for === "retreat_points") {


        if (Matrial.getPlayerAmount(matrial) < Math.floor(Caesar.CurrentHero.Hero.lvl / 10) + 1) {
            $("#over_lay_alert").remove();
            $("#over_lay").remove();
            alert_box.failMessage("لا توجد لديك موارد كافية");
            return;
        }
        if (!heroAvailableForTask(Caesar.CurrentHero.Hero.id_hero)) {
            $("#over_lay_alert").remove();
            $("#over_lay").remove();
            alert_box.confirmMessage("البطل خارج المدينة");
            return;
        }

        var idHero = Caesar.CurrentHero.Hero.id_hero;
        $.ajax({
            url: `${API_URL}/api/AHero/resetHeroPoints`,
            data: {
                idHero: idHero,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {
                    Caesar.Hero.getHero(idHero).Hero = JsonObject.Hero;
                    Caesar.City.getCity(idCity).City = JsonObject.CityRes;
                    $("#over_lay_alert").remove();
                    $("#over_lay").remove();
                    $(".middle-content").replaceWith(army.middle_content(Caesar.CurrentHero));
                    Matrial.takeFrom(matrial, Math.floor(Caesar.CurrentHero.Hero.lvl / 10) + 1);
                } else if (JsonObject.state === "error_0") {
                    alert_box.failMessage("البطل ليس ملك لك");
                } else if (JsonObject.state === "error_1") {
                    alert_box.failMessage("لا تمتلك مواد كافية");
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });
    } /*  end else if  */
    else if (user_for === "add_medal") {
        var url = "";
        if (matrial === "medal_ceasro")
            url = `${API_URL}/api/AHeroMedal/activateCiceroMedal`;
        if (matrial === "medal_den")
            url = `${API_URL}/api/AHeroMedal/activateDentatusMedal`;
        if (matrial === "medal_leo")
            url = `${API_URL}/api/AHeroMedal/activateLeonidasMedal`;
        if (matrial === "ceaser_eagle")
            url = `${API_URL}/api/AHeroMedal/activateCaeserMedal`;
        if (Number(Caesar.CurrentHero.Hero.in_city) !== Caesar.Hero.HeroState.HERO_IN_CITY) {
            $("#over_lay_alert").remove();
            $("#over_lay").remove();
            alert_box.confirmMessage("البطل خارج المدينة");
            return;
        }


        $.ajax({
            url: url,
            type: 'POST',
            data: {
                idHero: Caesar.CurrentHero.Hero.id_hero,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                $("#over_lay_alert").remove();
                $("#over_lay").remove();
                if (JsonObject.state === "ok") {

                    Caesar.CurrentHero.Medal = JsonObject.HeroMedal;
                    var storedHero = Caesar.Hero.getHero(Caesar.CurrentHero.Hero.id_hero);
                    if (storedHero) {
                        storedHero.Medal = JsonObject.HeroMedal;
                    }
                    Caesar.City.getCity(idCity).City = JsonObject.CityRes;
                    Matrial.takeFrom(matrial, 1);
                    $("#hero-wrapper").replaceWith(army.dialogBoxContent_forHeroRight(Caesar.CurrentHero));
                    army.getCurrentArmy(Caesar.CurrentHero);
                    city_profile.refresh_resource_view();
                } else if (JsonObject.state === "error_0") {
                    alert_box.failMessage("البطل ليس ملك لك");
                } else if (JsonObject.state === "error_1" || JsonObject.state === "error_no_item") {
                    alert_box.failMessage("لا تمتلك مواد كافية");
                } else if (JsonObject.state === "error_2") {
                    alert_box.failMessage("البطل ليس فى المدينة");
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });
    }
    /**************************************************************************/
    /*_________________________   UPGRADE GUILD  _____________________________*/
    else if (user_for === "upgrade_guild") {

        $.ajax({

            url: `${API_URL}/api/AGuild/upgradeUsingItem`,
            data: {
                itemToUse: matrial,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var jsonObject = JSON.parse(data);
                if (jsonObject.state === "ok") {
                    Caesar.Guild.GuildData = jsonObject.GuildData;
                    $("#over_lay_alert").remove();
                    $("#over_lay").remove();
                    Matrial.takeFrom(matrial, 1);
                    Guild.content_forUpgrade();
                } else if (jsonObject.state === "error_0") {
                    alert_box.failMessage("لست عضو باى حلف");
                } else if (jsonObject.state === "error_1") {
                    alert_box.failMessage("رتبتك اقل من المطلوب");
                } else if (jsonObject.state === "error_3") {
                    alert_box.failMessage("نوع المادة غير معروف");
                } else if (jsonObject.state === "error_4") {
                    alert_box.failMessage("لا يوجد مواد كافية");
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });
    }



    /*___________________________________________________________________*/
    /*                                    buildind acce                 */
    else if (user_for === "building_acce") {

        var idTask = other;
        $.ajax({

            url: `${API_URL}/api/ACityBuilding/speedUp`,
            data: {
                idCity: idCity,
                itemToUse: matrial,
                idWorking: idTask,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {

                    $("#over_lay_alert").remove();
                    $("#over_lay").remove();
                    $(".close_select_menu").click();
                    Matrial.takeFrom(matrial, 1);
                    var spedTask = Caesar.TimedTask.TaskList.Building[idTask];
                    var spedPlace = spedTask ? spedTask.place : null;
                    var speedTaskCompleted = !Array.isArray(JsonObject.list) ||
                        !JsonObject.list.some(function(task) {
                            return Number(task.id) === Number(idTask);
                        });
                    for (var iii in Caesar.TimedTask.TaskList.Building)
                        if (Number(Caesar.TimedTask.TaskList.Building[iii].id_city) === Number(idCity))
                            delete(Caesar.TimedTask.TaskList.Building[iii]);
                    for (var iii in JsonObject.list)
                        Caesar.TimedTask.TaskList.Building[JsonObject.list[iii].id] = JsonObject.list[iii];
                    Caesar.TimedTask.refreshListView();
                    Caesar.TimedTask.refreshCityBuildingView(idCity, spedPlace).fail(function(jqXHR) {
                        console.error("Failed to refresh building after speed-up", jqXHR.status, jqXHR.statusText);
                    });
                    if (speedTaskCompleted) {
                        Player_profile.getPlayerBaseData().fail(function(jqXHR) {
                            console.error("Failed to refresh player prestige after accelerated building completion", jqXHR.status, jqXHR.statusText);
                        });
                    }
                    $("#dialg_box .nav_bar .left-nav ul li[head_title=motiv]").hasClass("selected") ?
                        $("#dialg_box .nav_bar .left-nav ul li[head_title=motiv]").trigger("click") :
                        "";
                } else if (JsonObject.state === "error_0") {
                    alert_box.failMessage("لا توجد مواد كافية");
                } else if (JsonObject.state === "error_1") {
                    alert_box.failMessage("نوع المادة غير معروف");
                } else {
                    alert_box.failMessage(JsonObject.msg || "تعذر تسريع تطوير المبنى");
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {
                $("#useItemButton").removeAttr("disabled");
                console.error("Failed to speed up building", jqXHR.status, jqXHR.statusText);
                alert_box.failMessage("تعذر تسريع تطوير المبنى، حاول مرة أخرى");
            }

        });
    } else if (user_for === "jop_acce") {

        var idTask = other;
        $.ajax({

            url: `${API_URL}/api/ACityJop/speedUpHiring`,
            data: {
                idTask: idTask,
                itemToUse: matrial,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {

                    $("#over_lay_alert").remove();
                    $("#over_lay").remove();
                    $(".close_select_menu").click();
                    Matrial.takeFrom(matrial, 1);
                    for (var iii in Caesar.TimedTask.TaskList.Jop)
                        if (Number(Caesar.TimedTask.TaskList.Jop[iii].id_city) === Number(idCity))
                            delete(Caesar.TimedTask.TaskList.Jop[iii]);
                    for (var iii in JsonObject.JopTaskList)
                        Caesar.TimedTask.TaskList.Jop[JsonObject.JopTaskList[iii].id] = JsonObject.JopTaskList[iii];
                    Caesar.TimedTask.refreshListView();
                    $("#dialg_box .nav_bar .left-nav ul li[head_title=motiv]").hasClass("selected") ?
                        $("#dialg_box .nav_bar .left-nav ul li[head_title=motiv]").trigger("click") :
                        "";
                } else if (JsonObject.state === "error_0") {
                    alert_box.failMessage("دفعة التوظيف غير موجودة");
                } else if (JsonObject.state === "error_1") {
                    alert_box.failMessage("لا توجد مواد كافية");
                } else if (JsonObject.state === "error_2") {
                    alert_box.failMessage("نوع المادة غير معروف");
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });
    }



    /*   _________________________________________________________________    */
    /*                           study acce                                  */
    else if (user_for === "study_acce") {

        var idTask = other;
        var acceleratedStudyTask = Caesar.TimedTask.TaskList.Study[idTask];
        $.ajax({

            url: `${API_URL}/api/APlayerEdu/speedUpStudyTask`,
            data: {
                itemToUse: matrial,
                idTask: idTask,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {

                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);

                if (JsonObject.state === "ok") {
                    var activeStudyTasks = Array.isArray(JsonObject.list) ? JsonObject.list : [];
                    var speedTaskCompleted = !activeStudyTasks.some(function(task) {
                        return Number(task.id) === Number(idTask);
                    });
                    $("#over_lay_alert").remove();
                    $("#over_lay").remove();
                    Matrial.takeFrom(matrial, 1);
                    for (var iii in Caesar.TimedTask.TaskList.Study)
                        if (Number(Caesar.TimedTask.TaskList.Study[iii].id_city) === Number(idCity))
                            delete(Caesar.TimedTask.TaskList.Study[iii]);

                    for (var iii in activeStudyTasks)
                        Caesar.TimedTask.TaskList.Study[activeStudyTasks[iii].id] = activeStudyTasks[iii];
                    Caesar.TimedTask.refreshListView();
                    if (speedTaskCompleted) {
                        var completedStudies = {};
                        if (acceleratedStudyTask && acceleratedStudyTask.study) {
                            completedStudies[acceleratedStudyTask.study] = Number(acceleratedStudyTask.lvl_to);
                        }
                        var completedCityId = Number(
                            acceleratedStudyTask && acceleratedStudyTask.id_city || idCity
                        );
                        Caesar.TimedTask.refreshCompletedStudyView(
                            completedCityId,
                            completedStudies
                        ).fail(function(jqXHR) {
                            console.error("Failed to refresh education after accelerated study completion", jqXHR.status, jqXHR.statusText);
                        });
                        Player_profile.getPlayerBaseData().fail(function(jqXHR) {
                            console.error("Failed to refresh player prestige after accelerated study completion", jqXHR.status, jqXHR.statusText);
                        });
                    }
                    buildingClick($("#dialg_box .box_header").attr("place"), true);
                } else if (JsonObject.state === "error_0") {
                    alert_box.failMessage("دفعة الدراسة غير موجودة");
                } else if (JsonObject.state === "error_1") {
                    alert_box.failMessage("لا توجد مواد كافية");
                } else if (JsonObject.state === "error_2") {
                    alert_box.failMessage("نوع المادة غير معروف");
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });
    }

    /*   house   change    */
    else if (user_for === "reset_helper") {

        $.ajax({

            url: `${API_URL}/api/ACity/resetCityHelper`,
            data: {
                itemToUse: matrial,
                idCity: Caesar.CurrentCity.City.id_city,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {

                    if (JsonObject.City && typeof JsonObject.City === "object") {
                    Caesar.City.getCity(idCity).City = JsonObject.City;
                }
                    alert_box.succesMessage("تم تعديل المساعد بنجاح");
                    $(".building_worship").replaceWith(Building.dialogBoxContnet_forworship());
                    city_profile.refresh_resource_view();
                } else if (JsonObject.state === "error_0") {
                    alert_box.failMessage("خطأ في المدينة");
                } else if (JsonObject.state === "error_1") {
                    alert_box.failMessage("لا يوجد مساعد بالمدينة");
                } else if (JsonObject.state === "error_2") {
                    alert_box.failMessage("لا توجد مواد كافية");
                }

                $("#over_lay_alert").remove();
                $("#over_lay").remove();
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });
    }


    /*  acce trainning       in  the all building   */
    else if (user_for === "army_build_acce") {

        var idTask = other;
        $.ajax({

            url: `${API_URL}/api/AArmyBatch/speedUpBatches`,
            data: {
                idBatch: idTask,
                itemToUse: matrial,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {
                    Caesar.TimedTask.replaceCityTasks("Army", idCity, JsonObject.armyBatches);
                    Matrial.takeFrom(matrial, 1);
                    var place = $(".box_header").attr("place");
                    Building.militrayProduction.left(place);
                    if (JsonObject.completedBatches > 0)
                        Caesar.City.getCityBase(idCity);
                    $("#over_lay_alert").remove();
                    $("#over_lay").remove();
                } else if (JsonObject.state === "error_no_item") {
                    alert_box.failMessage(JsonObject.msg || "لا تمتلك مادة التسريع المحددة");
                } else if (JsonObject.state === "error_already_sped_up") {
                    alert_box.failMessage("تم تسريع دفعة التصنيع من قبل");
                } else if (JsonObject.state === "error_invalid_speed_item") {
                    alert_box.failMessage("مادة التسريع لا تناسب نوع التصنيع");
                } else if (JsonObject.state === "error_task_not_found") {
                    alert_box.failMessage("دفعة التصنيع لم تعد موجودة");
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });
    } else if (user_for === "add_city_builder") {
        $("#useItemButton").removeAttr("disabled");
        useMatrialBox(matrial);
        $("#over_lay_alert").remove();
        $("#over_lay").remove();
    }



    /*_________________________CHANGE GUILD SLOGAN___________________________________*/
    else if (user_for === "change_g_slog") {

        var slog_btm = $(".guild_slogan img:first").attr("data-cur_image");
        var slog_top = $(".guild_slogan img:last").attr("data-cur_image");
        var slog_cnt = $(".guild_slogan img:nth-child(2)").attr("data-cur_image");
        const newGuildName = $("#newGuildNameInput").val();


        $.ajax({

            url: (typeof API_URL !== "undefined" ? API_URL : `https://${WS_HOST}:${WS_PORT}`) + "/api/AGuild/changeGuildName",
            data: {
                slog_top,
                slog_cnt,
                slog_btm,
                newGuildName,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer

            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                const JsonObjet = JSON.parse(data);
                if (JsonObjet.state === "ok") {
                    if (Number.isFinite(Number(JsonObjet.familySloganAmount))) {
                        Matrial.setPlayerAmount("family_slogan", JsonObjet.familySloganAmount);
                    }
                    if (Caesar.Guild.GuildData) {
                        Caesar.Guild.GuildData.name = JsonObjet.newName;
                        Caesar.Guild.GuildData.slog_top = JsonObjet.slogTop;
                        Caesar.Guild.GuildData.slog_cnt = JsonObjet.slogCnt;
                        Caesar.Guild.GuildData.slog_btm = JsonObjet.slogBtm;
                    }
                    if (Caesar.DPlayer.GuildData) {
                        Caesar.DPlayer.GuildData.name = JsonObjet.newName;
                        Caesar.DPlayer.GuildData.guild_name = JsonObjet.newName;
                    }
                    if (Caesar.DPlayer.Player) {
                        Caesar.DPlayer.Player.guild = JsonObjet.newName;
                    }
                    if (typeof $("#player_guild span").text === "function") {
                        $("#player_guild span").text(JsonObjet.newName);
                    }
                    if (typeof $("#A-A-P-guild").text === "function") {
                        $("#A-A-P-guild").text(JsonObjet.newName);
                    }
                    if (typeof $(".guild-name-wrap h1").text === "function") {
                        $(".guild-name-wrap h1").text(JsonObjet.newName);
                    }
                    Player_profile.refresh_view();
                    $("#nav_search input").val(JsonObjet.newName);
                    $(".close-alert_container").click();
                    $(".guild_dialog_box .nav_bar .left-nav .selected").click();
                    Guild.getGuildData();
                    alert_box.succesMessage("تم تعديل الشعار بنجاح");
                    $("#over_lay_alert").remove();
                    $("#over_lay").remove();
                    if (typeof ws !== "undefined" && ws && ws.readyState === 1) {
                        ws.send(JSON.stringify({
                            url: "Guild/changeGuildName",
                            data: {
                                idGuild: JsonObjet.idGuild || (Caesar.DPlayer.Player && Caesar.DPlayer.Player.id_guild),
                                newName: JsonObjet.newName,
                                oldName: JsonObjet.oldName,
                                changeBy: JsonObjet.changeBy || (Caesar.DPlayer.Player && Caesar.DPlayer.Player.name)
                            }
                        }));
                    }
                } else if (JsonObjet.state == "error_0") {
                    alert_box.failMessage("لست عضو فى الحلف")
                } else if (JsonObjet.state == "error_1") {
                    alert_box.failMessage("رتبتك لا تسمح");
                } else if (JsonObjet.state == "error_2") {
                    alert_box.failMessage("لا يمكن لاسم الحلف أن يتجاوز 15 حرفًا")
                } else if (JsonObjet.state == "error_3") {
                    alert_box.failMessage("لا يوجد مواد كافية");
                } else if (JsonObjet.state === "error_no_item") {
                    alert_box.failMessage("لا يوجد مواد كافية");
                } else if (JsonObjet.state === "error_slogan") {
                    alert_box.failMessage("الشعار المختار غير صالح");
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });
    } else if (user_for === "change_player_name") {


        var new_name = $("#playe-new-name").val();
        if (new_name.length < 3) {

            alert_box.confirmMessage("اسم الملك صغير ");
            $("#over_lay_alert").remove();
            $(".select_over_lay").remove();
            return;
        } else if (new_name.length > 10) {

            alert_box.confirmMessage("اسم الملك كبير ");
            $("#over_lay_alert").remove();
            $(".select_over_lay").remove();
            return;
        } else if (new_name === Caesar.DPlayer.Player.name) {

            alert_box.confirmMessage("يجب ان يكون الاسم الجديد مختلف");
            $("#over_lay_alert").remove();
            $(".select_over_lay").remove();
            return;
        } else {


            $.ajax({

                url: `${API_URL}/api/APlayer/changePlayerName`,
                data: {
                    NewName: new_name,
                    token: Caesar.Config.AuthToken,
                    server: Caesar.Config.idServer
                },
                type: 'POST',
                success: function(data, textStatus, jqXHR) {
                    $("#useItemButton").removeAttr("disabled");
                    if (!Caesar.LBase.isJson(data))
                        return Caesar.LBase.Error(data);
                    var JsonObject = JSON.parse(data);
                    if (JsonObject.state === "ok") {

                        $("#A-A-P-name").html(JsonObject.name + '<img src="images/btns/edit.png" class="img-sml" style="vertical-align: middle; margin-left: 15px" id="edit-player-name-btn">');
                        $(".avatar-name h1").html(JsonObject.name);
                        $("#over_lay_alert").remove();
                        $(".select_over_lay").remove();
                        if (Caesar.DPlayer.Player) {
                            Caesar.DPlayer.Player.name = JsonObject.name;
                            Player_profile.refresh_view();
                        } else {
                            Player_profile.getPlayerBaseData().fail(function(jqXHR) {
                                console.error("Failed to refresh player data after changing name", jqXHR.status, jqXHR.statusText);
                            });
                        }
                        alert_box.succesMessage("تم تغيير الاسم بنجاح");

                    } else if (JsonObject.state === "error_2")
                        alert_box.failMessage("يوجد لاعب يحمل نفس الاسم");
                },
                error: function(jqXHR, textStatus, errorThrown) {

                }

            });
        }

    } else if (user_for === "increase-city-util") {

        useMatrialBox(matrial);
        $("#over_lay_alert").remove();
        $("#over_lay").remove();
    }


    /* refresh city theater with matrial*/
    else if (user_for === "refresh_theater_with_mat") {


        var all_heros = "";
        var left_content = "";


        $.ajax({

            url: `${API_URL}/api/ACityHero/refreshHeroTheaterWithLetter`,
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer,
                idCity: Caesar.CurrentCity.City.id_city

            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);

                $("#over_lay_alert").remove();
                $("#over_lay").remove();
                Matrial.takeFrom(matrial, 1);
                alert_box.succesMessage("تم تحديث قائمة الابطال");
                buildingClick(cityHasType(BUILDING_TYPS.THEATER), true);
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });
    }


    /*  accelerate arriving deals*/
    else if (user_for === "acce-arriving-deal") {

        if (isNaN(other)) {
            alert_box.failMessage("تعذر تحديد كمية العنصر");
            return;
        }


        var id_deal = Number(other);
        $.ajax({

            url: `https://${WS_HOST}:${WS_PORT}/api/ACityMarket/speedUpDealTrans`,
            data: {
                idOffer: id_deal,
                idCity: Caesar.CurrentCity.City.id_city,
                token: TOKEN
            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (isJson(data)) {
                    var json_data = typeof data === "string" ? JSON.parse(data) : data;

                    Caesar.CurrentCity.City = json_data.cityRes;
                    city_profile.refresh_resource_view();
                    $("#my-comming-offers .tr[data-id-deal='" + id_deal + "']").remove();
                    $("#my-comming-offers").append('<div class="tr"></div>');
                    $(".close_select_menu").trigger("click");
                    $("#alert_container .close-alert").trigger("click");
                    Matrial.takeFrom(matrial, 1);
                } else {

                    Caesar.LBase.Error(data);
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });
    }


    /* ازالة المبنى */
    else if (user_for === "downgrade-building-lvl") {

        var building_place = other;
        var building_type = Number(Caesar.City.getCity().BuildingType[building_place]);
        if (building_type > 12) {
            alert_box.failMessage(`لا يمكنك هدم ${BuildingConstData[building_type].title} `);
            return;
        }
        $.ajax({
            url: `${API_URL}/api/ACityBuilding/explodeBuilding`,
            data: {
                buildingPlace: building_place,
                idCity: idCity,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                $("#useItemButton").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {


                    Caesar.City.getCity().BuildingType[building_place] = 0;
                    Caesar.City.getCity().BuildingLvl[building_place] = 0;
                    fillCityWithBuilding();
                    alert_box.close();
                    $('.close_select_menu').trigger("click");
                    $('.close_dialog').trigger("click");
                    alert_box.succesMessage("تمت إزالة المبنى بنجاح");
                    Matrial.takeFrom(matrial, 1);
                    Caesar.City.getCityBase(idCity).done(function() {
                        if (building_type === BUILDING_TYPS.STORE) {
                            Caesar.City.getCityStorage(idCity);
                        }
                    });

                } else if (JsonObject.state === "error_0") {
                    alert_box.failMessage('لا يوجد لديك براميل بارود كافية');
                } else if (JsonObject.state === "error_1") {
                    alert_box.failMessage("لا يمكنك هدم هذا المبنى");
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });
    }

    /*------------------------------------------------------------------------*/
    /*____________________________GOD_GATE____________________________________*/
    else if (user_for === "add-god-points") {

        GodGate.useBoxPoint(matrial);
    } else if (user_for === "open-fourth-cell") {
        GodGate.OpenFourthCell(other);
    } else if (user_for === "addArenaExp") {
        Caesar.ArenaChallange.addExpByBox(matrial);
    } else if (user_for === "addArenaAtt") {
        Caesar.ArenaChallange.addAttByBox(matrial);
    }

}



/* الفنكشن دى الى هستعملها مع كل المواد الى فى صندوق المود*/

function useMatrialBox(matrial_name) {
    var amount = parseInt($("#amount_to_use").val() || 1);
    if (amount <= 0) {

        $(".close-alert_container").trigger("click");
        alert_box.confirmMessage("عدد الاستخدام غير صالح");
        return;
    }
    if (!isInt(Number(amount))) {

        alert_box.failMessage("لا يمكن ان تكون الارقام عشرية");
        return;
    }

    if (Matrial.getPlayerAmount(matrial_name) < amount) {
        $(".close-alert_container").trigger("click");
        alert_box.confirmMessage("لا يوجد لديك عدد كافى من المواد");
        return;
    }
    if (matrial_name.indexOf("flag_") === 0 && amount !== 1) {
        alert_box.confirmMessage("يمكن استخدام علم واحد فقط في كل مرة");
        return;
    }
    if (matrial_name === "luck_play") {
        $(".close-alert_container").click();
        $(".close_dialog").click();
        $("#luck-wheel-btn").click();
        return;
    }

    /* some matrial need values before thay send to server*/
    if (SPECIAL_MATRIAL.indexOf(matrial_name) > -1) {

        switch (matrial_name) {


            case "certain_move":

                if (isNaN($("#new-city-y-coord").val()) || isNaN($("#new-city-x-coord").val())) {
                    alert_box.confirmMessage("عذرًا، عليك تحديد الموقع المراد الانتقال إليه");
                    return;
                }

                break;
        }

    }

    if (matrial_name === "beginner_back_1" && Caesar.City.getCity().BuildingLvl.palace < 2) {
        $(".close-alert_container").click();
        alert_box.failMessage("يجب ان يكون القصر مستوى 2 لتستطيع فتح الصندوق");
        return;
    } else if (matrial_name === "beginner_back_2" && Caesar.City.getCity().BuildingLvl.palace < 4) {
        $(".close-alert_container").click();
        alert_box.failMessage("يجب ان يكون القصر مستوى 4 لتستطيع فتح الصندوق");
        return;
    } else if (matrial_name === "beginner_back_3" && Caesar.City.getCity().BuildingLvl.palace < 6) {
        $(".close-alert_container").click();
        alert_box.failMessage("يجب ان يكون القصر مستوى 6 لتستطيع فتح الصندوق");
        return;
    } else if (matrial_name === "beginner_back_4" && Caesar.City.getCity().BuildingLvl.palace < 8) {
        $(".close-alert_container").click();
        alert_box.failMessage("يجب ان يكون القصر مستوى 8 لتستطيع فتح الصندوق");
        return;
    } else if (matrial_name === "beginner_back_5" && Caesar.City.getCity().BuildingLvl.palace < 10) {
        $(".close-alert_container").click();
        alert_box.failMessage("يجب ان يكون القصر مستوى 10 لتستطيع فتح الصندوق");
        return;
    } else if (GodGate.matrialUse.indexOf(matrial_name) > -1) {

        GodGate.useBoxPoint(matrial_name, amount);
        return;
    }

    if (Caesar.BaseData.Items[matrial_name])
        if ($.isFunction(Caesar.BaseData.Items[matrial_name][`UseFunc`])) {
            Caesar.BaseData.Items[matrial_name][`UseFunc`](amount).done(function(data) {
                $("#useItemButton").removeAttr("disabled");
                $("#usePlayerItemBox").removeAttr("disabled");
                if (!Caesar.LBase.isJson(data)) {
                    Caesar.LBase.Error(data);
                    return;
                }
                var response = JSON.parse(data);
                if (response.state !== "ok") {
                    if (response.state === "cancelled") {
                        return;
                    } else if (response.state === "error_invalid_flag_tag") {
                        alert_box.failMessage("يجب أن يتكون الاختصار من 3 أحرف فقط");
                    } else if (response.state === "error_same_flag") {
                        alert_box.failMessage("هذا العلم مستخدم بالفعل في المدينة");
                    } else if (response.state === "error_no_item") {
                        alert_box.failMessage("لا تمتلك هذا العلم");
                    } else {
                        alert_box.failMessage("تعذر استخدام العنصر");
                    }
                    return;
                }
                Matrial.takeFrom(matrial_name, amount);
                $("#alert_head .close-alert_container").click();
                alert_box.succesMessage(`تم  استعمال ${amount} ${Caesar.BaseData.Items[matrial_name].name} بنجاح`);
                $(".matrial_unit").each(function(el) {
                    var Mat = $(this).attr("matrial_type");
                    $(this).children(".img-inside-box").children(".player_amount").children("p").html(Matrial.getPlayerAmount(Mat))
                });
            }).fail(function() {
                $("#useItemButton").removeAttr("disabled");
                $("#usePlayerItemBox").removeAttr("disabled");
                alert_box.failMessage("تعذر الاتصال بالخادم لاستخدام العنصر");
            });
        } else {
            alert_box.failMessage("تعذر استخدام هذا العنصر");
        }
    else
        alert_box.failMessage("العنصر غير متوفر");
}


function buyMatrial(matrial, amount) {

    if (amount === undefined) {
        amount = Number($("#amount_to_buy").val()) || 1;
    }

    var itemDefinition = Caesar.BaseData.Items[matrial];
    if (!itemDefinition) {
        alert_box.failMessage("العنصر المطلوب غير متاح");
        return;
    }

    if (Number(itemDefinition.gold) <= 0) {
        alert_box.failMessage("هذا العنصر غير متاح للشراء بالذهب");
        return;
    }

    if (!isInt(Number(amount))) {

        alert_box.failMessage("لا يمكن ان تكون الارقام عشرية");
        return;
    }

    if (amount <= 0) {
        alert_box.failMessage("لا يمكن شراء هذه الكمية");
        return;
    }

    var prizeLimit = Number(itemDefinition.prizeLimit) || 0;
    var ownedAmount = Number(Matrial.getPlayerAmount(matrial)) || 0;
    if (prizeLimit > 0 && ownedAmount + Number(amount) > prizeLimit) {
        alert_box.failMessage("الكمية المتاحة للشراء من هذا العنصر هي " + getArabicNumbers(Math.max(0, prizeLimit - ownedAmount)));
        return;
    }

    if (Caesar.DPlayer.Player.gold < itemDefinition.gold * amount) {

        alert_box.showCenteredNotice("ليس لديك قطع ذهب كافية", "warning", {
            title: "رصيد الذهب غير كافٍ",
            action: {
                href: "gold_buy.php",
                label: "لشراء الذهب اضغط هنا"
            },
            duration: 5000
        });
        return;
    }


    $.ajax({

        url: `https://${WS_HOST}:${WS_PORT}/api/AItem/buyItem`,
        data: {
            item: matrial,
            amount: amount,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer

        },
        type: 'GET',
        success: function(data, textStatus, jqXHR) {
            $("#useItemButton").removeAttr("disabled");
            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);
            var JsonObject = JSON.parse(data);
            if (JsonObject.state === "ok") {

                Player_profile.refreshMatrialBox().done(function(data) {
                    $(".matrial_unit").each(function() {

                        if ($(this).attr("matrial_type") === matrial) {

                            $(this).children(".img-inside-box").children(".player_amount").children("p").html(getArabicNumbers(Matrial.getPlayerAmount(matrial)));
                        }


                    });
                });
                Player_profile.getPlayerBaseData().done(function(data) {
                    $(".budget .txt").html("لديك:" + getArabicNumbers(Caesar.DPlayer.Player.gold));
                });
                $(".close-alert_container").click();
                alert_box.succesMessage("تمت عملية الشراء بنجاح");
            } else if (JsonObject.state === "item_not_for_sale") {
                alert_box.failMessage("هذا العنصر غير متاح للشراء بالذهب");
            } else {
                Caesar.LBase.Error(data);
            }

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });
}




function successfulUse(matrial, json_obj, amount) {

    $("#dialg_box .right-content .total").html(Caesar.Item.ItemBox($("#dialg_box .right-content .total").attr("mat_table"), $("#nav-item-box-right").attr("data-current-offset")));
}




$(document).on("click", "#goToMall", function() {

    $(".menu-list").each(function() {

        if ($(this).data("show") === "matrial") {

            $(this).click();
        }

    });
});

function BoxOfMatrialToUse(matrials, use_for, amount, other) {

    var all_list = "";
    if (amount === undefined) {
        amount = 1;
    }

    for (var index in matrials) {

        all_list += `<li>
                        <div  class=" pull-L left">
                            <div class="ar_title">${Caesar.BaseData.Items[matrials[index]].name}</div>
                            <div class="quant">
                                ${getArabicNumbers(Matrial.getPlayerAmount(matrials[index]))}
                            </div>
                            <div class="image">
                                <img src="${Caesar.BaseData.Items[matrials[index]].image}"/>
                            </div>
                        </div>
                        <div class="pull-R right">
                            <div class="header">
                                <button class="full-btn full-btn-3x use_matrial_hero" use_for="${use_for}" matrial_name="${matrials[index]}" amount="${amount}" data-other="${other}"> ${Translate.Button.General.Use[UserLag.language]}</button>
                            </div> 
                            <div class="desc">
                                ${Caesar.BaseData.Items[matrials[index]].desc}
                            </div>
                        </div>
                    </li>`;
    }

    var box = `<div id="over_lay" class="select_over_lay" >
                <div id="select_from">
                    <div class="head_bar">
                        <img src="images/style/head_bar.png" class="banner">
                        <div class="title">${Translate.Button.General.Use[UserLag.language]}</div>
                        <img class="close close_select_menu" src="images/btns/close_b.png">
                    </div>
                    <p style="clear: both"></p>
                    <ul class="select_item">
                       ${all_list}
                    </ul>
                </div>
            </div>`;
    $("body").append(box);
}




function showMatrialGiftList(list) {


    var list_item = "";
    for (var iii in list) {
        list_item += `<li>
                        <div class="image">
                            <img  src="${Matrial.image(list[iii].Item)}"/>
                        </div>
                        <div class="amount stroke">
                            ${list[iii].amount} X
                        </div>
                    </li>`;
    }



    var mat_list = `<div id="over_lay">
                        <div id="select_from">
                            <div class="head_bar">
                                <img src="images/style/head_bar.png" class="banner">
                                <div class="title">قائمة المواد</div>
                                <img class="close close_use_menu" src="images/btns/close_b.png">
                            </div>
                            <p style="clear: both"></p>
                            <div id="matrial-box-gift">
                                <ul class="matrial-list">
                                    ${list_item}
                                </ul>
                            </div>
                        </div>
                    </div>`;
    $("body").append(mat_list);
}

var Matrial = {

    setPlayerAmount: function(matrial, amount) {
        var item = Caesar.BaseData.Items[matrial];
        if (!item)
            return;

        amount = Number(amount);
        item.playerAmount = Number.isFinite(amount) ? Math.max(0, amount) : 0;
        if (!Caesar.DPlayer.Items)
            Caesar.DPlayer.Items = {};
        Caesar.DPlayer.Items[matrial] = item.playerAmount;

        if (item.table) {
            if (!matrial_player[item.table])
                matrial_player[item.table] = {};
            matrial_player[item.table][matrial] = item.playerAmount;
        }
        this.refreshPlayerAmountView(matrial);
    },
    refreshPlayerAmountView: function(matrial) {
        var amount = this.getPlayerAmount(matrial);
        $(".matrial_unit").each(function() {
            if ($(this).attr("matrial_type") !== matrial)
                return;
            $(this).find(".player_amount p").html(getArabicNumbers(amount));
        });
    },
    refreshPlayerAmountViews: function() {
        $(".matrial_unit[matrial_type]").each(function() {
            var matrial = $(this).attr("matrial_type");
            $(this).find(".player_amount p").html(getArabicNumbers(Matrial.getPlayerAmount(matrial)));
        });
    },
    getPlayerAmount: function(matrial) {
        var item = Caesar.BaseData.Items[matrial];
        var amount = item ? Number(item.playerAmount) : 0;
        return Number.isFinite(amount) ? amount : 0;
    },
    getMatrial: function(matrial) {

        return Caesar.BaseData.Items[matrial];
    },
    getMatrialName: function(matrial) {
        var item = Caesar.BaseData && Caesar.BaseData.Items ? Caesar.BaseData.Items[matrial] : null;
        return (item && item.name) ? item.name : String(matrial || '');
    },
    givePlayer: function(matrial, amount) {
        if (!amount) {
            amount = 1;
        }
        if (!Caesar.BaseData.Items[matrial]) {
            return;
        }
        this.setPlayerAmount(matrial, this.getPlayerAmount(matrial) + Number(amount));
    },
    takeFrom: function(matrial, amount) {
        if (!amount) {
            amount = 1;
        }
        if (!matrial || !Caesar.BaseData.Items[matrial])
            return;
        this.setPlayerAmount(matrial, this.getPlayerAmount(matrial) - Number(amount));
    },
    takeNeedsForAttack: function(type) {

        if (WorldUnit.isAsianSquads(type)) {
            Matrial.takeFrom("truce_pack", 1);
        } else if (WorldUnit.isGangStar(type)) {
            Matrial.takeFrom("t_map", 1);
        } else if (WorldUnit.isCamp(type) || WorldUnit.isMonawrat(type)) {
            Matrial.takeFrom("necklace_4", 1);
        }

    },
    image: function(mat) {
        if (Caesar.BaseData && Caesar.BaseData.Items && Caesar.BaseData.Items[mat] && Caesar.BaseData.Items[mat].image) {
            return Caesar.BaseData.Items[mat].image;
        }
        return "images/items/" + mat + ".png";
    },
    table: function(mat) {
        return Caesar.BaseData.Items[mat].db_tab;
    },
    listOf: function(table) {

        var List = {};
        for (var ii in Caesar.BaseData.Items)
            if (Caesar.BaseData.Items[ii].table === table)
                List[ii] = Caesar.BaseData.Items[ii];
        return List;
    }

};
Matrial.prizeToString = function(PrizeList) {
    if (!Array.isArray(PrizeList) || !PrizeList.length) {
        return "";
    }
    var stringArray = [];
    for (var jjj = 0; jjj < PrizeList.length; jjj++) {
        var entry = PrizeList[jjj];
        if (!entry) continue;
        var itemKey = entry.Item || entry.prize;
        var amount = Number(entry.amount) || 1;
        if (!itemKey) continue;
        stringArray.push(` x ${getArabicNumbers(amount)} ${this.getMatrialName(itemKey)}`);
    }

    return stringArray.join(" , ");
};
Matrial.itemUnitWidget = function(Item, isMall = false) {
    var total = "";
    if (isMall) {


        total = ` <li class="pull-L">
                           <div class="pic">
                               <img src="images/icons/resource/gold.png">
                           </div>
                           <div class="num txt-shadow">${getArabicNumbers(Caesar.BaseData.Items[Item].gold)}</div>
                       </li>
                       <li class="pull-R">
                             <div class="buy_mat_btn">
                                <button class="full-btn full-btn-1x ellipsis">${Translate.Button.MenuList.Buy[UserLag.language]}</button>
                            </div>
                       </li>
`;
    }

    var list = `<li matrial_type="${Item}" class="tooltip_mat matrial_unit">
                   <div class="img-inside-box">
                       <div class="player_amount">
                            <img src="images/icons/shopQuantityBG.png"/>
                             <p>${getArabicNumbers(Matrial.getPlayerAmount(Item))}</p>
                        </div>
                        <div class="wrapper big-img" >
                            <div class="image" style="background-image: url(${Caesar.BaseData.Items[Item].image})"></div>
                        </div>
                        <div class="matrial">
                            <ul>
                                `;
    list += total + "</ul>" +
        "</div>" +
        "</div>";
    var tail = ' <div class="txt-inside-box">' +
        '<h2>' + Caesar.BaseData.Items[Item].name + '</h2>' +
        '</div>' +
        '<div  class="tooltip_desc"></div>' +
        '</li>';
    return list + tail + "";
};


$(document).on("click", "#buyNewItem", function() {
    var item = $(this).attr("data-item-name");
    $("#useItemButton").attr("disabled", true);
    buyMatrial(item);
});
