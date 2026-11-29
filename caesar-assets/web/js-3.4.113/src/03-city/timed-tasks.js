Caesar.WsLib.TimedTask = {};






Caesar.TimedTask.refreshListView = function() {
    var idCity = Number(Caesar.CurrentCity.idCity);
    var buildHtml = "";
    var studyHtml = "";
    var jopHtml = "";

    for (var iii in this.TaskList.Building) {
        var Task = this.TaskList.Building[iii];
        if (idCity !== Number(Task.id_city))
            continue;
        buildHtml += ` <div class="task-unite upgrade-task" type ="${Task.type}"  place="${Task.place}" lvl_to="${Task.lvl_to}">
                                <div class="wrapper">
                                    <div  class="prog-bar"></div>
                                    <div class="over-prog-bar">
                                        <div class="icon pull-L">
                                            <img src="images/icons/task_building_icon.png"/>
                                        </div>
                                        <div class="task-time  pull-L">
                                            <h1 class="title stroke">${BuildingConstData[Task.type].title} >lv.${Task.lvl_to}</h1>
                                            <h1 class="time_counter tc-with-prog building_counter rtl stroke" data-task-id="${Task.id}" data-city-id="${Task.id_city}" data-building-place="${Task.place}" time-end-org="${Task.time_end_org}" time-start = "${Task.time_start}" time-end="${Task.time_end}"></h1>
                                        </div>
                                        <div class="reduce-time reduce-time-for-building pull-L"  >
                                            <img src="images/btns/m_right.png" class="img-sml" data-id-task="${Task.id}"/>
                                        </div>
                                    </div>
                                </div>
                            </div>`;
    }
    for (var iii in this.TaskList.Study) {
        var Task = this.TaskList.Study[iii];
        if (idCity !== Number(Task.id_city))
            continue;
        studyHtml += ` <div class="task-unite upgrade-task" type ="${Task.study}"  place="${Task.study_in}" lvl_to="${Task.lvl_to}">
                                <div class="wrapper">
                                    <div  class="prog-bar"></div>
                                    <div class="over-prog-bar">
                                        <div class="icon pull-L">
                                            <img src="images/icons/task_tech_icon.png"/>
                                        </div>
                                        <div class="task-time  pull-L">
                                            <h1 class="title stroke">${Caesar.BaseData.Edu[Task.study].ar_title} >lv.${Task.lvl_to}</h1>
                                            <h1 class="time_counter tc-with-prog study_counter rtl stroke" time-end-org="${Task.time_end_org}" time-start = "${Task.time_start}" time-end="${Task.time_end}"></h1>
                                        </div>
                                        <div class="reduce-time reduce-time-for-study pull-L"  >
                                            <img src="images/btns/m_right.png" class="img-sml"/>
                                        </div>
                                    </div>
                                </div>
                            </div>`;
    }
    for (var iii in this.TaskList.Jop) {
        var Task = this.TaskList.Jop[iii];
        if (idCity !== Number(Task.id_city))
            continue;
        jopHtml += ` <div class="task-unite upgrade-task" type ="${Task.jop_place}"  place="${Task.jop_place}" lvl_to="${Task.lvl_to}">
                                <div class="wrapper">
                                    <div  class="prog-bar"></div>
                                    <div class="over-prog-bar">
                                        <div class="icon pull-L">
                                            <img src="images/icons/task_jop_icon.png"/>
                                        </div>
                                        <div class="task-time  pull-L">
                                            <h1 class="title stroke">${CITY_JOP_REQ[Task.jop_place.toUpperCase()].ar_title}</h1>
                                            <h1 class="time_counter tc-with-prog study_counter rtl stroke" time-end-org="${Task.time_end_org}" time-start = "${Task.time_start}" time-end="${Task.time_end}"></h1>
                                        </div>
                                        <div class="reduce-time reduce-time-for-jop pull-L"  >
                                            <img src="images/btns/m_right.png" class="img-sml" data-id-task="${Task.id}"/>
                                        </div>
                                    </div>
                                </div>
                            </div>`;
    }

    $("#build-tsk").html(buildHtml);
    $("#study-tsk").html(studyHtml);
    $("#jop-tsk").html(jopHtml);

    refreshTime();
};


Caesar.TimedTask.getCityBuildingTasks = function(idCity) {

    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;

    return $.ajax({

        url: `${API_URL}/api/ATimedTask/getCityBuildingTasks`,
        type: 'GET',
        cache: false,
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonData = JSON.parse(data);
            var activeTaskIds = {};
            for (var index in JsonData)
                activeTaskIds[JsonData[index].id] = true;

            var completedTask = false;
            for (var taskId in Caesar.TimedTask.TaskList.Building) {
                var existingTask = Caesar.TimedTask.TaskList.Building[taskId];
                if (Number(existingTask.id_city) === Number(idCity)) {
                    if (!activeTaskIds[taskId])
                        completedTask = true;
                    delete Caesar.TimedTask.TaskList.Building[taskId];
                }
            }
            for (var iii in JsonData)
                Caesar.TimedTask.TaskList.Building[JsonData[iii].id] = JsonData[iii];
            Caesar.TimedTask.refreshListView();

            if (Caesar.CurrentCity && Caesar.CurrentCity.City && Number(Caesar.CurrentCity.City.id_city) === Number(idCity)
                && Caesar.GE && typeof Caesar.GE.refreshCityBuildingAnimations === "function") {
                Caesar.GE.refreshCityBuildingAnimations();
            }

            if (completedTask) {
                Player_profile.getPlayerBaseData().fail(function(jqXHR) {
                    console.error("Failed to refresh player prestige after building completion", jqXHR.status, jqXHR.statusText);
                });
            }
        }

    });

};

Caesar.TimedTask.replaceCityTasks = function(taskType, idCity, tasks) {
    var taskList = Caesar.TimedTask.TaskList[taskType];
    var activeTaskIds = {};
    for (var index in tasks)
        activeTaskIds[tasks[index].id] = true;

    var removedStudyTasks = [];
    for (var taskId in taskList) {
        if (Number(taskList[taskId].id_city) === Number(idCity)) {
            if (taskType === "Study" && !activeTaskIds[taskId])
                removedStudyTasks.push(taskList[taskId]);
            delete taskList[taskId];
        }
    }
    for (var index in tasks)
        taskList[tasks[index].id] = tasks[index];
    Caesar.TimedTask.refreshListView();

    if (removedStudyTasks.length && !Caesar.TimedTask._expiredTaskSyncInFlight[Number(idCity)]) {
        var completedStudies = {};
        var nowSeconds = Math.floor(Date.now() / 1000);
        for (var removedIndex in removedStudyTasks) {
            var removedTask = removedStudyTasks[removedIndex];
            if (Number(removedTask.time_end) <= nowSeconds && removedTask.study) {
                completedStudies[removedTask.study] = Math.max(
                    Number(completedStudies[removedTask.study]) || 0,
                    Number(removedTask.lvl_to) || 0
                );
            }
        }

        Caesar.TimedTask.refreshCompletedStudyView(idCity, completedStudies).fail(function(jqXHR) {
            console.error("Failed to refresh education after study task completion", jqXHR.status, jqXHR.statusText);
        });
        Player_profile.getPlayerBaseData().fail(function(jqXHR) {
            console.error("Failed to refresh player prestige after study completion", jqXHR.status, jqXHR.statusText);
        });
    }
};

Caesar.TimedTask.refreshCityBuildingView = function(idCity, place) {
    return Caesar.City.getCityBuilding(idCity).then(function() {
        if (Number(Caesar.CurrentCity.City.id_city) === Number(idCity)) {
            fillCityWithBuilding();
            if (place && $("#dialg_box .box_header").attr("place") === place)
                buildingClick(place, true);
        }
        return Caesar.City.getCityBase(idCity);
    });
};

Caesar.TimedTask.refreshExpiredBuildingTask = function(task) {
    if (task._syncing || Date.now() - (task._lastSyncAttemptAt || 0) < 5000)
        return;

    task._syncing = true;
    task._lastSyncAttemptAt = Date.now();
    $.ajax({
        url: `${API_URL}/api/ATimedTask/getCityBuildingTasks`,
        type: 'GET',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: task.id_city
        },
        cache: false,
        success: function(data) {
            if (!Caesar.LBase.isJson(data)) {
                Caesar.LBase.Error(data);
                task._syncing = false;
                return;
            }

            var tasks = JSON.parse(data);
            var lastSyncAttemptAt = task._lastSyncAttemptAt;
            for (var taskId in Caesar.TimedTask.TaskList.Building) {
                if (Number(Caesar.TimedTask.TaskList.Building[taskId].id_city) === Number(task.id_city))
                    delete Caesar.TimedTask.TaskList.Building[taskId];
            }
            for (var index in tasks) {
                if (Number(tasks[index].id) === Number(task.id))
                    tasks[index]._lastSyncAttemptAt = lastSyncAttemptAt;
                Caesar.TimedTask.TaskList.Building[tasks[index].id] = tasks[index];
            }
            Caesar.TimedTask.refreshListView();
            if (!Caesar.TimedTask.TaskList.Building[task.id]) {
                Player_profile.getPlayerBaseData().fail(function(jqXHR) {
                    console.error("Failed to refresh player prestige after building completion", jqXHR.status, jqXHR.statusText);
                });
            }
            Caesar.TimedTask.refreshCityBuildingView(task.id_city, task.place).fail(function(jqXHR) {
                console.error("Failed to refresh completed building state", jqXHR.status, jqXHR.statusText);
                if (!Caesar.TimedTask.TaskList.Building[task.id])
                    Caesar.TimedTask.TaskList.Building[task.id] = task;
                task._syncing = false;
                Caesar.TimedTask.refreshListView();
            });
        },
        error: function(jqXHR) {
            task._syncing = false;
            console.error("Failed to refresh completed building tasks", jqXHR.status, jqXHR.statusText);
        }
    });
};

Caesar.TimedTask._expiredTaskSyncAt = {};
Caesar.TimedTask._expiredTaskSyncInFlight = {};
Caesar.TimedTask.refreshCompletedStudyView = function(idCity, completedStudies) {
    completedStudies = completedStudies || {};
    var applyCompletedStudies = function() {
        Caesar.DPlayer.PlayerEdu = Caesar.DPlayer.PlayerEdu || {};
        for (var studyName in completedStudies) {
            var completedLevel = Number(completedStudies[studyName]);
            if (studyName && Number.isFinite(completedLevel) && completedLevel > 0) {
                Caesar.DPlayer.PlayerEdu[studyName] = Math.max(
                    Number(Caesar.DPlayer.PlayerEdu[studyName]) || 0,
                    completedLevel
                );
            }
        }
    };

    var refreshVisibleStudyList = function() {
        var studyBox = $("#dialg_box .for_building_box");
        var category = studyBox.attr("category");
        if (category === "study_uni")
            $("#dialg_box .uni_tech .left-content .total").replaceWith(edu.getUniTech());
        else if (category === "study_acad")
            $("#dialg_box .acad_tech .left-content .total").replaceWith(edu.getAcadTech());
    };

    applyCompletedStudies();
    refreshVisibleStudyList();

    return Player_profile.getPlayerEdu().then(function() {
        applyCompletedStudies();
        refreshVisibleStudyList();
    });
};

Caesar.TimedTask.refreshExpiredTaskState = function(idCity) {
    idCity = Number(idCity);
    if (!Number.isSafeInteger(idCity) || idCity <= 0)
        return;

    var now = Date.now();
    var nowSeconds = Math.floor(now / 1000);
    if (Caesar.TimedTask._expiredTaskSyncInFlight[idCity])
        return;

    var hasExpiredStudyTask = false;
    var completedStudies = {};
    for (var studyTaskId in Caesar.TimedTask.TaskList.Study) {
        var studyTask = Caesar.TimedTask.TaskList.Study[studyTaskId];
        if (Number(studyTask.id_city) === idCity && Number(studyTask.time_end) <= nowSeconds) {
            hasExpiredStudyTask = true;
            if (studyTask.study)
                completedStudies[studyTask.study] = Number(studyTask.lvl_to);
        }
    }
    if (!hasExpiredStudyTask && now - (Caesar.TimedTask._expiredTaskSyncAt[idCity] || 0) < 5000)
        return;
    Caesar.TimedTask._expiredTaskSyncAt[idCity] = now;
    Caesar.TimedTask._expiredTaskSyncInFlight[idCity] = true;

    var taskRefresh = Player_profile.getPlayerBaseData()
        .then(function() {
            return Caesar.City.getCityBase(idCity);
        })
        .then(function() {
            return $.when(
                Caesar.TimedTask.getCityBuildingTasks(idCity),
                Caesar.TimedTask.getCityStudyTasks(idCity),
                Caesar.TimedTask.getCityArmyTasks(idCity),
                Caesar.TimedTask.getCityJopTasks(idCity)
            );
        });
    if (hasExpiredStudyTask) {
        taskRefresh = $.when(
            taskRefresh,
            Caesar.TimedTask.refreshCompletedStudyView(idCity, completedStudies)
        );
    }
    taskRefresh.fail(function(jqXHR) {
        console.error("Failed to refresh completed task state", jqXHR.status, jqXHR.statusText);
    }).always(function() {
        delete Caesar.TimedTask._expiredTaskSyncInFlight[idCity];
    });
};

Caesar.TimedTask.refreshExpiredTasks = function() {
    var now = Math.floor(Date.now() / 1000);
    var taskTypes = ["Building", "Study", "Army", "Jop"];
    for (var typeIndex = 0; typeIndex < taskTypes.length; typeIndex++) {
        var type = taskTypes[typeIndex];
        var tasks = Caesar.TimedTask.TaskList[type];
        if (!tasks)
            continue;
        for (var taskId in tasks) {
            var task = tasks[taskId];
            var taskEnd = Number(task.time_end);
            if (!Number.isFinite(taskEnd) || taskEnd > now)
                continue;

            if (type === "Building")
                Caesar.TimedTask.refreshExpiredBuildingTask(task);
            else
                Caesar.TimedTask.refreshExpiredTaskState(task.id_city);
        }
    }
};

Caesar.TimedTask.getCityStudyTasks = function(idCity) {

    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;

    return $.ajax({

        url: `${API_URL}/api/ATimedTask/getCityStudyTasks`,
        type: 'GET',
        cache: false,
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonData = JSON.parse(data);
            Caesar.TimedTask.replaceCityTasks("Study", idCity, JsonData);
        }

    });

};

Caesar.TimedTask.getCityArmyTasks = function(idCity) {

    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;

    return $.ajax({

        url: `${API_URL}/api/ATimedTask/getCityArmyTasks`,
        type: 'GET',
        cache: false,
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonData = JSON.parse(data);
            Caesar.TimedTask.replaceCityTasks("Army", idCity, JsonData);
        }

    });

};

Caesar.TimedTask.getCityJopTasks = function(idCity) {

    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;

    return $.ajax({

        url: `${API_URL}/api/ATimedTask/getCityJopTasks`,
        type: 'GET',
        cache: false,
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonData = JSON.parse(data);
            Caesar.TimedTask.replaceCityTasks("Jop", idCity, JsonData);
        }

    });

};

const JOP_AVAIL_PLACE = [
    10, 30, 60, 100, 150, 200,
    300, 500, 750, 1000, 1200, 1250,
    1300, 1350, 1400, 1450, 1500, 1550,
    1600, 1650, 1700, 1750, 1800, 1850,
    1900, 1950, 2000, 2050, 2100, 2150
];

const CITY_JOP_REQ = {

    FARM: {
        food: 10,
        wood: 20,
        stone: 30,
        metal: 15,
        time: 31,
        pop: 1,
        produce: "food",
        ar_title: "وظائف الحقل"
    },
    WOOD: {
        food: 15,
        wood: 10,
        stone: 20,
        metal: 30,
        time: 31,
        pop: 1,
        produce: "wood",
        ar_title: "وظائف الاخشاب"
    },
    STONE: {
        food: 30,
        wood: 15,
        stone: 10,
        metal: 20,
        time: 31,
        pop: 1,
        produce: "stone",
        ar_title: "وظائف المحجر"
    },
    MINE: {
        food: 20,
        wood: 30,
        stone: 15,
        metal: 10,
        time: 31,
        pop: 1,
        produce: "metal",
        ar_title: "وظائف المنجم"
    }

};




$(document).on("keyup change", "#jop-num-input input", function() {


    var current_val = $(this).val() || 0;
    var jop = $("#job-typs .selected").attr("place");


    $("#jop_req_table .food").html(Math.max(CITY_JOP_REQ[jop.toUpperCase()].food * current_val, CITY_JOP_REQ[jop.toUpperCase()].food));
    $("#jop_req_table .wood").html(Math.max(CITY_JOP_REQ[jop.toUpperCase()].wood * current_val, CITY_JOP_REQ[jop.toUpperCase()].wood));
    $("#jop_req_table .metal").html(Math.max(CITY_JOP_REQ[jop.toUpperCase()].metal * current_val, CITY_JOP_REQ[jop.toUpperCase()].metal));
    $("#jop_req_table .stone").html(Math.max(CITY_JOP_REQ[jop.toUpperCase()].stone * current_val, CITY_JOP_REQ[jop.toUpperCase()].stone));
    $("#jop_req_table .time").html(changeTimeFormat(Math.max(CITY_JOP_REQ[jop.toUpperCase()].time * current_val, CITY_JOP_REQ[jop.toUpperCase()].time)));

});


/*____________________________________________________________________________*/
/*_____________________START TIMing___________________________________________*/
function refreshTime() {
    if (Caesar.TimedTask && Caesar.TimedTask.TaskList)
        Caesar.TimedTask.refreshExpiredTasks();

    var now = Date.now() / 1000;
    $(".time_counter").each(function() {
        var $el = $(this);
        var timeEnd = parseInt($el.attr("time-end"));
        var time_diff = Math.floor((timeEnd - now));

        if (time_diff > 0) {
            var formatted = changeTimeFormat(time_diff);
            if (typeof this.innerHTML === "string") {
                if (this.innerHTML !== formatted) {
                    this.innerHTML = formatted;
                }
            } else {
                $el.html(formatted);
            }

            if ($el.hasClass("tc-with-prog")) {
                var timeStart = Number($el.attr("time-start"));
                var timeEndOrg = Number($el.attr("time-end-org"));
                var denom = timeEndOrg - timeStart;
                var progWidth = denom ? (((timeEndOrg - timeEnd) + (now - timeStart)) / denom) * 100 : 0;
                var clampedW = Math.max(0, Math.min(100, progWidth)).toFixed(2) + "%";
                var $progBar = $el.parents(".task-unite").children(".wrapper").children(".prog-bar");
                var progBarEl = $progBar[0];
                if (progBarEl && progBarEl.style) {
                    if (progBarEl.style.width !== clampedW) {
                        progBarEl.style.width = clampedW;
                    }
                } else {
                    $progBar.width(progWidth + "%");
                }
            }

        } else {

            if ($(this).hasClass("building_counter") || $(this).hasClass("study_counter")) {
                if ($(this).hasClass("building_counter")) {
                    var taskId = Number($(this).attr("data-task-id"));
                    var task = Caesar.TimedTask.TaskList.Building[taskId];
                    if (task) {
                        $(this).html("جارٍ تحديث البناء");
                        $(this).parents(".task-unite").find(".reduce-time-for-building").hide();
                        Caesar.TimedTask.refreshExpiredBuildingTask(task);
                    } else {
                        $(this).parents(".task-unite").remove();
                    }
                } else {
                    $(this).parents(".task-unite").remove();
                }
            } else if ($(this).hasClass("refresh_hero_counter")) {
                $(this).html(changeTimeFormat(0));
                buildingClick(cityHasType(BUILDING_TYPS.THEATER), true);
            } else if ($(this).hasClass("counter_worker_in_palace")) {
                $(this).html(changeTimeFormat(0));
                buildingClick(cityHasType(BUILDING_TYPS.PALACE), true);
            } else if ($(this).hasClass("battle-arrival-counter")) {
                $(this).html("المعركة جارية");
                $(this).removeClass("battle-arrival-counter");
                $(this).closest(".tr").find(".battel_hero_back").remove();
            } else if ($(this).hasClass("battle-panel-arrival-counter")) {
                $(this).html("المعركة جارية");
                $(this).removeClass("battle-panel-arrival-counter");
                $("#JOIN_DEFENCE_SIDE, #JOIN_ATTACK_SIDE").prop("disabled", true);
            } else if ($(this).hasClass("battle-return-counter")) {
                $(this).html("المعركة جارية");
                $(this).removeClass("battle-return-counter");
            } else if ($(this).hasClass("inner_market_nav")) {
                $(this).html(changeTimeFormat(0));
                $("#transport-res-inner-nav .selected").click();
            } else {
                $(this).html(changeTimeFormat(0));
            }

        }



    });
}







Caesar.WsLib.TimedTask.Army = function(data) {

    Caesar.City.getCity(data.City.id_city).City = data.City;
    Caesar.DPlayer.Player.prestige = Number(Caesar.DPlayer.Player.prestige) + data.prestige;






    $(".middle-content .soldier").each(function() {

        $(this).children(".amount").html((Caesar.CurrentCity.City[$(this).attr("army_type")]));

    });

    var id_console = Caesar.CurrentCity.City.console;
    if (id_console) {
        var hero = getHeroById(id_console);
        hero.exp = Number(hero.exp) + Number(data.prestige) * 2;
        $("#dialg_box[type='hero'] .hero-profile").replaceWith(army.middle_content(hero));
    }


    Player_profile.refresh_view();
    city_profile.refresh_army_view();
    city_profile.refresh_resource_view();
    delete(Caesar.TimedTask.TaskList.Army[data.Task.id]);
    Caesar.TimedTask.refreshListView();
    Building.militrayProduction.RefreshLeft();


};

Caesar.WsLib.TimedTask.Building = function(data) {

    // Crafty.audio.play("upgrade_done");

    Caesar.City.getCity(data.Task.id_city).BuildingLvl[data.Task.place] = data.Task.lvl_to;

    fillCityWithBuilding();


    $("#palace_content .right-content .worker").each(function() {
        if ($(this).attr("place") === data.Task.place && Number(Caesar.CurrentCity.City.id_city) === Number(data.Task.id_city)) {
            $(this).remove();
        }

    });


    /* increment the cild atteched lvl panel*/

    if (Number(Caesar.CurrentCity.City.id_city) === Number(data.Task.id_city)) {

        if (Number(data.Task.type) === BUILDING_TYPS.COTTAGE) {

            Caesar.City.getCityBase();

        } else if (Number(data.Task.type) === BUILDING_TYPS.STORE) {

            Caesar.City.getCityBase();
            Caesar.City.getCityStorage();

        } else if (Number(data.Task.type) === BUILDING_TYPS.PALACE) {
            Caesar.City.getCityBase();
        } else if (Number(data.Task.type) === BUILDING_TYPS.WORSHIP) {
            Caesar.City.getCityBase();
        } else if (Number(data.Task.type) === BUILDING_TYPS.WALL) {
            Caesar.City.getCityBase();

        }

    }








    city_profile.refresh_city_resources();
    delete(Caesar.TimedTask.TaskList.Building[data.Task.id]);
    Caesar.TimedTask.refreshListView();
    fillCityWithBuilding();

    if ($("#dialg_box .box_header").attr("place") === data.Task.place && Number(Caesar.CurrentCity.City.id_city) === Number(data.Task.id_city)) {
        buildingClick(data.Task.place, true);
    }

    var id_console = Caesar.CurrentCity.City.console;

    if (data.prestige) {
        Caesar.DPlayer.Player.prestige = Number(Caesar.DPlayer.Player.prestige) + Number(data.prestige);
        Player_profile.refresh_view();
    }

    var hero = getHeroById(id_console);
    if (hero) {
        hero.exp = Number(hero.exp) + Number(data.prestige) * 2;
        $("#dialg_box[type='hero'] .middle-content").replaceWith(army.middle_content(hero));
    }

};


Caesar.WsLib.TimedTask.Jop = function(data) {



    Caesar.DPlayer.Player.prestige = Number(Caesar.DPlayer.Player.prestige) + data.prestige;





    $("#job-typs .selected").click();
    city_profile.refresh_city_resources();
    delete(Caesar.TimedTask.TaskList.Jop[data.Task.id]);
    Caesar.TimedTask.refreshListView();
    Player_profile.refresh_view();
    Caesar.City.getCityBase();
    Caesar.City.getCityJop();

    var id_console = Caesar.CurrentCity.City.console;

    var hero = getHeroById(id_console);
    if (hero) {
        hero.exp = Number(hero.exp) + Number(data.prestige) * 2;
        $("#dialg_box[type='hero'] .middle-content").replaceWith(army.middle_content(hero));
    }


};


Caesar.WsLib.TimedTask.Study = function(data) {



    //Crafty.audio.play("upgrade_done");
    var prestigeGain = Number(data.prestige);
    if (Number.isFinite(prestigeGain) && prestigeGain !== 0) {
        Caesar.DPlayer.Player.prestige =
            (Number(Caesar.DPlayer.Player.prestige) || 0) + prestigeGain;
    }
    var completedTask = data.Task || Caesar.TimedTask.TaskList.Study[data.Task && data.Task.id] || {};
    var taskId = Number(completedTask.id);
    var storedTask = taskId > 0 ? Caesar.TimedTask.TaskList.Study[taskId] : null;
    storedTask = storedTask || completedTask;
    var completedStudy = storedTask.study || storedTask.item_id || completedTask.study || completedTask.item_id;
    var completedLevel = Number(storedTask.lvl_to || completedTask.lvl_to);
    var completedStudies = {};
    if (completedStudy && Number.isFinite(completedLevel) && completedLevel > 0)
        completedStudies[completedStudy] = completedLevel;



    city_profile.refresh_city_resources();
    delete(Caesar.TimedTask.TaskList.Study[taskId]);
    Caesar.TimedTask.refreshListView();
    Player_profile.refresh_view();
    Caesar.TimedTask.refreshCompletedStudyView(
        Number(storedTask.id_city || completedTask.id_city || Caesar.CurrentCity.idCity),
        completedStudies
    );

    var id_console = Caesar.CurrentCity.City.console;
    var hero = getHeroById(id_console);
    if (hero) {
        hero.exp = Number(hero.exp) + Number(data.prestige) * 2;
        $("#dialg_box[type='hero'] .middle-content").replaceWith(army.middle_content(hero));
    }
};








function changeTimeFormat(time_diff) {
    if (isNaN(time_diff))
        return "---";
    time_diff = parseInt(time_diff);
    var days = Math.floor(time_diff / (60 * 60 * 24));
    var hours = Math.floor((time_diff % (60 * 60 * 24)) / (60 * 60));
    var minutes = Math.floor((time_diff % (60 * 60)) / (60));
    var seconds = Math.floor((time_diff % (60)) / 1);
    return (getArabicNumbers(seconds) + "&nbsp;ث&nbsp;" + (minutes > 0 ? getArabicNumbers(minutes) +
        "&nbsp;د&nbsp;" : "") + (hours > 0 ? getArabicNumbers(hours) +
        "&nbsp;س&nbsp;" : "") + (days > 0 ? getArabicNumbers(days) +
        "&nbsp;ى&nbsp;" : " "));
}

function lastSeen(last_seen) {
    var time_diff = Math.floor($.now() / 1000 - last_seen);

    if (time_diff < 60) {
        return `منذ ${Math.floor(time_diff)} ثانية`;
    } else if (time_diff < 60 * 11) {
        return `منذ ${Math.floor(time_diff / 60)} دقائق`;
    } else if (time_diff < 60 * 60) {
        return `منذ ${Math.floor(time_diff / 60)} دقيقة`;
    } else if (time_diff < 60 * 60 * 11) {
        return `منذ ${Math.floor(time_diff / (60 * 60))} ساعات`;
    } else if (time_diff < 60 * 60 * 24) {
        return `منذ ${Math.floor(time_diff / (60 * 60))} ساعة`;
    } else if (time_diff < 60 * 60 * 24 * 7) {
        return `منذ ${Math.floor(time_diff / (60 * 60 * 24))} يوم`;
    } else {
        return "منذ فترة طويلة";
    }
}

function checkTimeFinish(time, place, type, lvl, time_end, el) {
    if ((time - Date.now()) < 1) {

    }
}

Max_of = {

    city_jop: function(jop, building_place) {

        return Math.min(
            Math.floor(Caesar.CurrentCity.City.pop),
            Math.floor(Caesar.CurrentCity.City.food / jop.food),
            Math.floor(Caesar.CurrentCity.City.wood / jop.wood),
            Math.floor(Caesar.CurrentCity.City.stone / jop.stone),
            Math.floor(Caesar.CurrentCity.City.metal / jop.metal),
            JOP_AVAIL_PLACE[Caesar.City.getCity().BuildingLvl[building_place] - 1]

        );


    },
    buildingTypeLvl: function(buiding_type) {
        var max = -1;
        for (var index in Caesar.City.getCity().BuildingType) {

            if (index !== "id_player" && index !== "id_player" && Number(Caesar.City.getCity().BuildingType[index]) === Number(buiding_type)) {
                if (Caesar.City.getCity().BuildingLvl[index] > max) {
                    max = Number(Caesar.City.getCity().BuildingLvl[index]);
                }
            }

        }
        return max;

    }

};



function dateTimeFormat(time) {

    var monthNames = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];


    return `${time.getUTCDate()} ${monthNames[time.getUTCMonth()]} ${time.getUTCFullYear()}  \u00A0 \u00A0 \u00A0 \u00A0 ${time.getUTCHours()}:${time.getUTCMinutes()}:${time.getUTCSeconds()}`;

}

function dateTimeFormatShort(time) {

    var monthNames = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];


    return `${time.getUTCDate()} ${monthNames[time.getUTCMonth()]} ${time.getUTCFullYear()} ${time.getUTCHours()}:${time.getUTCMinutes()}`;

}

var SERVER_CLOCK = $("#server-name .time");
var SERVER_CLOCK_EL = SERVER_CLOCK.length ? SERVER_CLOCK[0] : null;
var LAST_SERVER_CLOCK_TEXT = "";

setInterval(function() {
    if (!SERVER_CLOCK_EL || !SERVER_CLOCK_EL.isConnected) {
        SERVER_CLOCK_EL = document.querySelector("#server-name .time");
    }
    if (!SERVER_CLOCK_EL) {
        return;
    }
    var nextClockText = dateTimeFormat(new Date(Date.now()));
    if (nextClockText !== LAST_SERVER_CLOCK_TEXT) {
        LAST_SERVER_CLOCK_TEXT = nextClockText;
        SERVER_CLOCK_EL.textContent = nextClockText;
    }
}, 1000); /* global Caesar.CurrentCity.City, alert_box */

$.ajax({
    url: "js" + JS_VERSION + "/json/building.json",
    data: {
        get_matrial: true,
        id_player: ID_PLAYER,
        token: TOKEN
    },
    type: 'POST',
    beforeSend: function(xhr) {

    },
    success: function(data, textStatus, jqXHR) {

        BUILDING_JSON_DATA = data;

    },
    error: function(jqXHR, textStatus, errorThrown) {
        console.error(errorThrown);
    }
});



