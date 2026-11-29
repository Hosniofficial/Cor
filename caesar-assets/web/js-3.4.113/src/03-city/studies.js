var study_lvl;





var edu = {

    isUpInOntherCity: function(study) {

        for (var iii in Caesar.TimedTask.TaskList.Study) {
            if (Caesar.TimedTask.TaskList.Study[iii].study === study) {
                return true;
            }
        }
        return false;

    },

    getUniTech: function() {

        var studyTask = {};

        if (isBusyNow("uni") !== false) {
            studyTask = isBusyNow("uni");
        }



        var total_study = "<ul class='total'>";
        for (var tech in Caesar.BaseData.Edu) {
            if (Caesar.BaseData.Edu[tech].StudyPlace !== "uni")
                continue;

            if (this.isUpgradable(tech, Caesar.DPlayer.PlayerEdu[tech]) === false || (isBusyNow("uni") !== false && isBusyNow("uni").study !== tech) || this.isUpInOntherCity(tech)) {

                var disabled = "disabled = 'disabled'";
                var permit = '<div class="permit-layer"></div>';

            } else {
                var disabled = "";
                var permit = "";
            }

            var button = "";
            if (studyTask.study === tech) {

                button = `  <button class="speed-up-btn full-btn full-btn-3x edu_acce" data-id-task="${studyTask.id}">
                                تسريع
                            </button>
                            <button data-tech="${tech}" class="cancel-study cancel-btn"></button>`;

            } else {

                button = `<button data-tech="${tech}" class="full-btn full-btn-2x edu_study study_btn"  ${disabled}>${Translate.Button.Building.Study[UserLag.language]}</button>`;

            }


            total_study += ` <li class="study_unite uni_std"  type="${tech}" lvl="${Caesar.DPlayer.PlayerEdu[tech]}">
                                
                                <div class="img-inside-box">
                                    <div class="current_lvl_study">${Caesar.DPlayer.PlayerEdu[tech]}</div>
                                    <img src="${Caesar.BaseData.Edu[tech].image}" class="big-img">
                                    ${permit}
                                </div> 
                                <div class="txt-inside-box">
                                    <h2>${Caesar.BaseData.Edu[tech].ar_title}</h2>
                                </div>
                                <div class="btn-wrapper">
                                    ${button}
                                </div>
                               <div class="study_req_tooltip_con"></div>
                            </li>`;
        }
        total_study += "</ul>";
        return total_study;
    },

    getAcadTech: function() {


        var studyTask = {};

        if (isBusyNow("acad") !== false) {
            studyTask = isBusyNow("acad");
        }



        var total_study = "<ul class='total'>";
        for (var tech in Caesar.BaseData.Edu) {
            if (Caesar.BaseData.Edu[tech].StudyPlace !== "acad")
                continue;

            if (this.isUpgradable(tech, Caesar.DPlayer.PlayerEdu[tech]) === false ||
                (isBusyNow("acad") !== false && isBusyNow("acad").study !== tech) ||
                this.isUpInOntherCity(tech)) {

                var disabled = "disabled = 'disabled'";
                var permit = '<div class="permit-layer"></div>';

            } else {
                var disabled = "";
                var permit = "";
            }

            var button = "";
            if (studyTask.study === tech) {

                button = `  <button class="speed-up-btn full-btn full-btn-3x edu_acce" data-id-task="${studyTask.id}">
                                تسريع
                            </button>
                            <button data-tech="${tech}" class="cancel-study cancel-btn"></button>`;

            } else {

                button = `<button data-tech="${tech}" class="full-btn full-btn-2x edu_study study_btn"  ${disabled}>${Translate.Button.Building.Study[UserLag.language]}</button>`;

            }


            total_study += ` <li class="study_unite uni_std"  type="${tech}" lvl="${Caesar.DPlayer.PlayerEdu[tech]}">
                                
                                <div class="img-inside-box">
                                    <div class="current_lvl_study">${Caesar.DPlayer.PlayerEdu[tech]}</div>
                                    <img src="${Caesar.BaseData.Edu[tech].image}" class="big-img">
                                    ${permit}
                                </div> 
                                <div class="txt-inside-box">
                                    <h2>${Caesar.BaseData.Edu[tech].ar_title}</h2>
                                </div>
                                <div class="btn-wrapper">
                                    ${button}
                                </div>
                               <div class="study_req_tooltip_con"></div>
                            </li>`;
        }
        total_study += "</ul>";
        return total_study;
    },

    getReqTable: function(type, lvl) {

        var food = EDUCATION_REQ[type].lvl_req[lvl].food;
        var wood = EDUCATION_REQ[type].lvl_req[lvl].wood;
        var stone = EDUCATION_REQ[type].lvl_req[lvl].stone;
        var metal = EDUCATION_REQ[type].lvl_req[lvl].metal;
        var coin = EDUCATION_REQ[type].lvl_req[lvl].coin;
        var time = EDUCATION_REQ[type].time_req[lvl];

        // get condetion list item
        var condetion_list = "";
        var obj = Caesar.BaseData.Edu[type];

        var condetions = obj.getCondetion(lvl);

        for (var one in condetions) {

            if (condetions[one].con_type === "building") {

                condetion_list += ` <li class="${Building.BuildingWithMaxLvl(condetions[one].building_type) >= condetions[one].building_lvl ? "enough" : "not_enough" }">
                                        ${condetions[one].title}
                                    </li>`;

            } else if (condetions[one].con_type === "matrial") {

                condetion_list += ` <li class="${Matrial.getPlayerAmount(condetions[one].matrial) >= condetions[one].amount ? "enough" : "not_enough" }">
                                        ${condetions[one].title}
                                    </li>`;

            }


        }



        var content = ` <table class="req_table" border="0">
                            <thead>
                                <tr>                 
                                    <td colspan="2" style="direction: rtl">                    
                                        <ol>               
                                            ${condetion_list}             
                                        </ol>              
                                    </td>            
                                </tr>       
                            </thead>       
                            <tbody>             
                                <tr>                 
                                    <td>                  
                                        <img src="images/icons/resource/food.png">
                                        <div class="amount ${Caesar.CurrentCity.City.food < Number(food) ? "not_enough" : ""}">
                                            ${lvl >= 30 ? "--" : food}
                                        </div>                  
                                    </td>                    
                                    <td>                          
                                        <img src="images/icons/resource/stone.png">
                                        <div class="amount ${Caesar.CurrentCity.City.stone < Number(stone) ? "not_enough" : ""}">
                                            ${lvl >= 30 ? "--" : stone}
                                        </div>                   
                                    </td>               
                                </tr>          
                                <tr>                
                                    <td>                 
                                        <img src="images/icons/resource/wood.png">
                                        <div class="amount ${Caesar.CurrentCity.City.wood < Number(wood) ? "not_enough" : ""}">
                                            ${lvl >= 30 ? "--" : wood}
                                        </div>                   
                                    </td>            
                                    <td>                  
                                        <img src="images/icons/resource/metal.png">
                                        <div class="amount ${Caesar.CurrentCity.City.metal < Number(metal) ? "not_enough" : ""}">
                                            ${lvl >= 30 ? "--" : metal}
                                        </div>                      
                                    </td>         
                                </tr>             
                                <tr>                  
                                    <td>                   
                                        <img src="images/icons/resource/coin.png">
                                            <div class="amount ${Caesar.CurrentCity.City.coin < Number(coin) ? "not_enough" : ""}">
                                                ${lvl >= 30 ? "--" : coin}
                                            </div>                  
                                    </td>               
                                    <td>                    
                                        <img src="images/style/wait.png">                       
                                        <div class="amount">${lvl >= 30 ? "--" : changeTimeFormat(time)}</div>             
                                    </td>              
                                </tr>     
                            </tbody>
                        </table>  `;
        return content;
    },

    getReqBox: function(study_type, lvl) {
        switch (study_type) {

            case "farming": // 
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: علم الزراعة مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                               <h1 class="header-2 green">علم الزراعة مستوى ${lvl >= 30 ? "---" : lvl + 1 } يزيد من إنتاج المحاصيل بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 7)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "wooding": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: علم الأخشاب مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">علم الأخشاب مستوى ${lvl >= 30 ? "---" : lvl + 1 } يزيد من إنتاج الأخشاب بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 7)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "stoning": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: علم الأحجار مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">علم الأحجار مستوى ${lvl >= 30 ? "---" : lvl + 1 } يزيد من إنتاج الأحجار بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 7)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "mining": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: علم التعدين مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">علم التعدين مستوى ${lvl >= 30 ? "---" : lvl + 1 } يزيد من إنتاج الحديد بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 7)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "accounting": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: المحاسبة مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">المحاسبة مستوى ${lvl >= 30 ? "---" : lvl + 1 } تزيد  (عائدات الضرائب) بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 7)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "storing":
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: علم التخزين مستوى ${lvl >= 30 ? "---" : lvl + 1}</h1>
                                    </div>
                                <h1 class="header-2 green">التخزين مستوى ${lvl >= 30 ? "---" : lvl + 1 } يزيد من سعة التخزين بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 5)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "building": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: الهندسة المعمارية مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">الهندسة المعمارية مستوى ${lvl >= 30 ? "---" : lvl + 1 } تزيد من متانة السور  ونوبات الحراسة  بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 10)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "scholership": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: المنح الدراسية مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">المنح الدراسية مستوى ${lvl >= 30 ? "---" : lvl + 1 } تقلل متطلبات الخبرة وتزيد الخبرة المكتسبة بمقدار ${lvl >= 30 ? "---" : ((lvl + 1))}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;


            case "maintenace": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: علم الصيانة مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">علم الصيانة مستوى ${lvl >= 30 ? "---" : lvl + 1 } يزيد من قوة ومتانة التحصينات  بمقدار  ${lvl >= 30 ? "---" : ((lvl + 1) * 100)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "infantry": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: المشاة مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">المشاة مستوى ${lvl >= 30 ? "---" : lvl + 1 } تزيد من قوة وصلابة المشاة والمدرّعين بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 3)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "riding": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: الفروسية مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">الفروسية مستوى ${lvl >= 30 ? "---" : lvl + 1 } تزيد من قوة وصلابة الفرسان والجواسيس  بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 3)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "army": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: الجيش مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">الجيش مستوى ${lvl >= 30 ? "---" : lvl + 1 } يزيد من قوة المقاليع والرماة والمنجنيق بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 3)}%</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "spying": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: الاستخبارات مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">كلما ارتفع مستوى الاستخبارات زادت قوة الجواسيس ومنحتك تقارير استطلاع أدق.</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "leader": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: القيادة مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green"> القيادة  مستوى ${lvl >= 30 ? "---" : lvl + 1 } تزيد من قدرة الابطال على  التحكم وفرض السيطرة بين القوات بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 3)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "safe": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: الأمن مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">الأمن مستوى ${lvl >= 30 ? "---" : lvl + 1 } يزيد من القدرة الدفاعية لدى القوات بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 3)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "medicine": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: الطب مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">الطب مستوى ${lvl >= 30 ? "---" : lvl + 1 } يزيد من متانة القوات وسلامتها بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 5)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "logistic": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: الدعم اللوجستي مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">اللوجستية مستوى ${lvl >= 30 ? "---" : lvl + 1 } يزيد من قوة التعبئة والدعم اللوجستى بالمواد بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 5)}%!</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "navigating": //
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: الملاحة مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">الملاحة بمستوى ${lvl >= 30 ? "---" : lvl + 1 } تزيد من سرعة و ايقاع القوات بنسبة ${lvl >= 30 ? "---" : ((lvl + 1) * 5)}%</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;

            case "supplying": // الامداد
                var box = ` <div class="study_req_tooltip">
                                <div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث إلى: الإمداد مستوى ${lvl >= 30 ? "---" : lvl + 1 }</h1>
                                    </div>
                                <h1 class="header-2 green">الامداد مستوى ${lvl >= 30 ? "---" : lvl + 1 } يقلل من استهلاك الغذاء بمقدار ${lvl >= 30 ? "---" : ((lvl + 1) * 3)}%</h1>
                            </div>
                            ${this.getReqTable(study_type, lvl)}
                        </div>`;
                return box;
                break;
        }
    },
    checkCondetions: function(study_type, lvl) {

        var obj = Caesar.BaseData.Edu[study_type];

        var condetions = obj.getCondetion(lvl);

        for (var one in condetions) {

            if (condetions[one].con_type === "building") {
                if (Building.BuildingWithMaxLvl(condetions[one].building_type) < condetions[one].building_lvl) {
                    return false;
                }

            } else if (condetions[one].con_type === "matrial") {

                if (Matrial.getPlayerAmount(condetions[one].matrial) < condetions[one].amount) {
                    return false;
                }

            }
        }

        return true;
    },

    isUpgradable: function(study, lvl) {
        if (Number(lvl) >= 30) {
            return false;
        } else if (Caesar.CurrentCity.City.food < this.calResource.food(study, lvl)) {
            return false;
        } else if (Caesar.CurrentCity.City.wood < this.calResource.wood(study, lvl)) {
            return false;
        } else if (Caesar.CurrentCity.City.stone < this.calResource.stone(study, lvl)) {
            return false;
        } else if (Caesar.CurrentCity.City.metal < this.calResource.metal(study, lvl)) {
            return false;
        } else if (Caesar.CurrentCity.City.coin < this.calResource.coin(study, lvl)) {
            return false;
        } else if (!this.checkCondetions(study, lvl)) {
            return false;
        } else {
            return true;
        }
    },
    calResource: {

        food: function(study, lvl) {
            if (!EDUCATION_REQ[study].lvl_req[lvl]) {

            }
            return EDUCATION_REQ[study].lvl_req[lvl].food;
        },
        wood: function(study, lvl) {
            return EDUCATION_REQ[study].lvl_req[lvl].wood;
        },
        stone: function(study, lvl) {
            return EDUCATION_REQ[study].lvl_req[lvl].stone;
        },
        metal: function(study, lvl) {
            return EDUCATION_REQ[study].lvl_req[lvl].metal;
        },
        coin: function(study, lvl) {
            return EDUCATION_REQ[study].lvl_req[lvl].coin;
        }
    }
};

edu.refreshStudyLvl = function() {
    return Player_profile.getPlayerEdu();
};



$(document).on("mouseover", ".study_unite .img-inside-box", function() {

    var study_type = $(this).parent(".study_unite").attr("type");
    var study_lvl = $(this).parent(".study_unite").attr("lvl");

    if (!$(this).hasClass("hover")) {
        $(this).parent(".study_unite").children(".study_req_tooltip_con").html(edu.getReqBox(study_type, parseInt(study_lvl)));
        $(this).addClass("hover");
    }
});

$(document).on("mouseleave", ".study_unite .img-inside-box", function() {
    $(this).parent(".study_unite").children(".study_req_tooltip_con").empty();
    $(this).removeClass("hover");

});



$(document).on("click", ".edu_study", function() {

    var study_type = $(this).attr("data-tech");
    var sLvl = Number(Caesar.DPlayer.PlayerEdu[study_type]);
    var category = $(".for_building_box").attr("category");
    var self_ = $(this);
    var buildingPlace = $("#dialg_box .box_header").attr("place");

    if (!category) {
        alert_box.failMessage("نوع الدراسة غير معروف");
        return;
    }

    if (typeof sLvl === undefined || !category || !study_type) {
        alert_box.failMessage("حدث خطأ في المبنى، أغلق النافذة وأعد فتحها");
        return;
    }





    if (!$(this).hasClass("disabled") && edu.isUpgradable(study_type, sLvl)) {

        var idCity = Number(Caesar.CurrentCity.idCity);
        var studyTitle = Caesar.BaseData.Edu[study_type] && Caesar.BaseData.Edu[study_type].ar_title
            ? Caesar.BaseData.Edu[study_type].ar_title
            : "الدراسة";
        var refreshAfterStudyFailure = function(message) {
            var stateRefresh = $.when(
                Player_profile.getPlayerEdu(),
                Caesar.City.getCityBase(idCity),
                Caesar.TimedTask.getCityStudyTasks(idCity)
            );
            stateRefresh.fail(function(jqXHR) {
                console.error("Failed to refresh study prerequisites after rejection", jqXHR.status, jqXHR.statusText);
            }).always(function() {
                buildingClick(buildingPlace, true);
                alert_box.studyFailure(studyTitle, message);
            });
        };
        $.ajax({

            url: `${API_URL}/api/APlayerEdu/upgradeStudyLvl`,
            data: {
                idStudy: study_type,
                idCity: idCity,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {
                waitCursor();
                self_.attr("disabled", "disabled");
            },
            success: function(data, textStatus, jqXHR) {

                self_.removeAttr("disabled");
                unwaitCursor();

                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);

                if (JsonObject.state === "ok") {
                    Caesar.City.getCity(idCity).City = JsonObject.cityRes;
                    city_profile.refresh_resource_view();
                    Caesar.TimedTask.refreshListView();

                    for (var iii in Caesar.TimedTask.TaskList.Study)
                        if (Number(Caesar.TimedTask.TaskList.Study[iii].id_city) === idCity)
                            delete(Caesar.TimedTask.TaskList.Study[iii]);
                    for (var iii in JsonObject.list)
                        Caesar.TimedTask.TaskList.Study[JsonObject.list[iii].id] = JsonObject.list[iii];

                    buildingClick(buildingPlace, true);
                    Caesar.TimedTask.refreshListView();
                } else {
                    var stateMessages = {
                        error_max_lvl: "الدراسة وصلت للحد الأقصى",
                        error_cond: "مستوى مبنى الجامعة أو الأكاديمية غير كافٍ",
                        error_item: "لا تتوفر المواد المطلوبة للدراسة",
                        error_res: "الموارد المتوفرة بالمدينة غير كافية للبحث",
                        error_city: "المدينة غير صالحة لبدء الدراسة",
                        error_city_owner: "لا تملك هذه المدينة"
                    };
                    refreshAfterStudyFailure(
                        JsonObject.msg || stateMessages[JsonObject.state] || "تعذر بدء الدراسة"
                    );
                }




            },
            error: function(jqXHR, textStatus, errorThrown) {
                self_.removeAttr("disabled");
                unwaitCursor();
                console.error("Failed to start study", jqXHR.status, jqXHR.statusText, errorThrown);
                var message = "تعذر بدء الدراسة، حاول مرة أخرى";
                if (jqXHR.responseText && Caesar.LBase.isJson(jqXHR.responseText)) {
                    var errorResponse = JSON.parse(jqXHR.responseText);
                    if (errorResponse && typeof errorResponse === "object" && errorResponse.msg)
                        message = errorResponse.msg;
                }
                refreshAfterStudyFailure(message);

            }

        });

    } else {

        alert_box.confirmMessage("لا يمكنك تطوير هذه الدراسة");

    }

});


function upgradeStudy(index) {

}


function isBusyNow(study_place) {

    var return_ = false;
    var idCity = Number(Caesar.CurrentCity.idCity);

    for (var iii in Caesar.TimedTask.TaskList.Study) {
        if (idCity !== Number(Caesar.TimedTask.TaskList.Study[iii].id_city))
            continue;
        if (Caesar.BaseData.Edu[Caesar.TimedTask.TaskList.Study[iii].study].StudyPlace !== study_place)
            continue;
        return Caesar.TimedTask.TaskList.Study[iii];

    }

    return return_;
}


$(document).on("click", ".edu_acce", function() {

    var idTask = $(this).attr("data-id-task");
    var matrial_to_use = [
        "archim_a",
        "archim_b",
        "archim_c",
        "archim_d"
    ];

    BoxOfMatrialToUse(matrial_to_use, "study_acce", 1, idTask);

});

$(document).on("click", ".reduce-time-for-study img", function() {
    var place = $(this).parents(".task-unite").attr("place");

    if (place === "U") {

        for (var key in Caesar.City.getCity().BuildingType) {

            if (parseInt(Caesar.City.getCity().BuildingType[key]) === 8) {
                buildingClick(key);

            }

        }


    } else if (place === "A") {

        for (var key in Caesar.City.getCity().BuildingType) {

            if (parseInt(Caesar.City.getCity().BuildingType[key]) === 9) {
                buildingClick(key);

            }

        }


    }


    var sleep = setTimeout(function() {
        $(".edu_acce").trigger("click");
    }, 120);
});
