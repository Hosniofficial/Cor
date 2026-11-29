var QuestGrowth = {};
var QuestTrade = {};
var QuestDaily = {};
var ALL_AVAIL_QUEST = {};
var QUESTS_LIST = {};
var Quest = {};
const QUEST_PACKAGE_NAME = {
    promotion: "الترقية",
    infrastructure: "البنية الاساسية",
    cityPlanning: "تخطيط المدينة",
    cityManagement: "ترتيب المدينة",
    resourceProduction: "انتاج الموارد",
    civilTechnology: "التكنولوجيا المدنية",
    militaryStudy: "الدراسات العسكرية",
    cityDefence: "تحصين المدينة",
    cityHero: "ابطال المدينة",
    religion: "المعتقدات الدينية",
    warPreparation: "التجهيزات الحربية",
    dailyQuest: "مهام يومية",
    system_quest: "مهام النظام",
    expMap: "خريطة التوسعة",
    armyPacks: "حزم الاسرى",
    mnawratQuest: "جوائز المناورات",
    rebelCity: "المدينة المتمردة",
    macedonHero: "البطل المقدونى",
    lionEquip: "معدات الاسد",
    loyEquip: "معدات الولاء",
    miliEquip: "معدات حربية",
    brightEquip: "معدات ضوئية",
    fearlessEquip: "معدات جسارة"

};

const RESOURCE_AR_NAME = {
    coin: "سسترسس",
    food: "غذاء",
    wood: "خشب",
    stone: "حجارة",
    metal: "حديد",
    population: "سكان"
};


var PLAYER_QUEST_DONE = {};
















Quest = {

    dialogBoxcontent_qusets: function(section, package) {
        if (!section)
            section = "QuestGrowth";

        // Find package with remaining quests if not specified or empty
        if (!package || !ALL_AVAIL_QUEST[section] || Quest.getQuestNumberInBackage(ALL_AVAIL_QUEST[section][package]) === 0) {
            var firstP = null;
            for (var p in ALL_AVAIL_QUEST[section]) {
                if (Quest.getQuestNumberInBackage(ALL_AVAIL_QUEST[section][p]) > 0) {
                    firstP = p;
                    break;
                }
            }
            package = firstP || package;
            if (!package && ALL_AVAIL_QUEST[section]) {
                for (var p in ALL_AVAIL_QUEST[section]) { package = p; break; }
            }
        }

        // Find first incomplete quest in package
        var quest = null;
        var firstIncomplete = null;
        if (ALL_AVAIL_QUEST[section] && ALL_AVAIL_QUEST[section][package]) {
            for (var i in ALL_AVAIL_QUEST[section][package]) {
                var qId = ALL_AVAIL_QUEST[section][package][i];
                if (Number(PLAYER_QUEST_DONE[qId]) === 0 && Quest.isShowYes(qId)) {
                    if (!firstIncomplete) firstIncomplete = qId;
                    if (this.checkComplete(qId)) {
                        quest = qId;
                        break;
                    }
                }
            }
        }
        if (!quest) quest = firstIncomplete;

        var questHtml = this.completeQuestModel(quest);
        var canAccept = quest ? this.checkComplete(quest) : false;
        var btnQuestId = quest || "";

        var input = `<div class="box_content for_quest">
                        <div class="left-content">
                            <div class="top-left" id="quest_pack" data-id-section="${section}">
                                ${this.getPackageList(ALL_AVAIL_QUEST[section], package)}
                            </div>
                            <div class="bottom-left" id="sub_quest">
                                ${this.getQuestInPackageList(section, package, quest)}
                            </div>
                        </div>
                        <div class="right-content" >
                            <div id="quest-page">
                                ${questHtml}
                            </div>
                            <div class="right-content-footer" rank_for="players">  
                                <div class="buttons">  
                                    <ul style=" margin-top: 8px;">  
                                        <li  style=" float: none; width: 100px; margin: auto;">  
                                            <button data-id-quest="${btnQuestId}" class="full-btn full-btn-3x full" ${canAccept ? "" : "disabled='disabled'"}  id="accept_quest">
                                                ${Translate.Button.MenuList.AcceptReward[UserLag.language]}
                                            </button>
                                        </li>
                                    </ul>  
                                </div>  
                            </div>
                        </div>
                    </div>`;
        return input;
    },

    changeContent: function(section, package, quest) {
        if (!section) section = $("#quest_pack").attr("data-id-section") || "QuestGrowth";

        // Find package with remaining quests if not specified or empty
        if (!package || !ALL_AVAIL_QUEST[section] || Quest.getQuestNumberInBackage(ALL_AVAIL_QUEST[section][package]) === 0) {
            var foundPkg = null;
            for (var p in ALL_AVAIL_QUEST[section]) {
                if (Quest.getQuestNumberInBackage(ALL_AVAIL_QUEST[section][p]) > 0) {
                    if (this.checkForPackagePrize(ALL_AVAIL_QUEST[section][p], ALL_AVAIL_QUEST[section])) {
                        foundPkg = p;
                        break;
                    }
                    if (!foundPkg) foundPkg = p;
                }
            }
            package = foundPkg || package;
            if (!package && ALL_AVAIL_QUEST[section]) {
                for (var p in ALL_AVAIL_QUEST[section]) { package = p; break; }
            }
        }

        // Find quest: only pick incomplete quests!
        if (!quest || Number(PLAYER_QUEST_DONE[quest]) !== 0) {
            var readyQuest = null;
            var firstIncomplete = null;
            if (ALL_AVAIL_QUEST[section] && ALL_AVAIL_QUEST[section][package]) {
                for (var iii in ALL_AVAIL_QUEST[section][package]) {
                    var qCandidate = ALL_AVAIL_QUEST[section][package][iii];
                    if (Number(PLAYER_QUEST_DONE[qCandidate]) === 0 && Quest.isShowYes(qCandidate)) {
                        if (!firstIncomplete) firstIncomplete = qCandidate;
                        if (this.checkComplete(qCandidate)) {
                            readyQuest = qCandidate;
                            break;
                        }
                    }
                }
            }
            quest = readyQuest || firstIncomplete;
        }

        var questHtml = this.completeQuestModel(quest);
        var canAccept = quest ? this.checkComplete(quest) : false;

        $("#quest_pack").attr("data-id-section", section);
        $("#quest_pack").html(this.getPackageList(ALL_AVAIL_QUEST[section], package));
        $("#quest-page").html(questHtml);
        $("#sub_quest").html(this.getQuestInPackageList(section, package, quest));
        $("#accept_quest").attr("data-id-quest", quest || "");

        canAccept ? $("#accept_quest").removeAttr("disabled") : $("#accept_quest").attr("disabled", "disabled");
    },

    getPackageList: function(section, quest_pack) {

        var Qpackages = "";
        var packaCount = 0;

        for (var package in section) {

            if (Quest.getQuestNumberInBackage(section[package]) > 0) {
                packaCount++;

                if (!QUEST_PACKAGE_NAME[package]) {
                    console.error(package);
                }

                Qpackages += `  <div class="tr ellipsis ${ quest_pack === package ? "selected" : ""}" data-id-package="${package}">
                                    <span>${QUEST_PACKAGE_NAME[package]}</span>
                                   ${this.checkForPackagePrize(package, section) ? `<span class="right_mark"><lable class="img" src="images/btns/done.png" class="img-sml"></lable></span>` : `<span class="right_mark"></span>`}
                                </div>`;
            }

        }

        if (packaCount < 9) {

            for (var iii = 0; iii < 9 - packaCount; iii++) {
                Qpackages += `<div class="tr"></div>
                              `;
            }

        }
        return Qpackages;
    },
    getQuestInPackageList: function(section, package, questId) {
        var Qpackages = "";
        var packaCount = 0;

        if (ALL_AVAIL_QUEST[section] && ALL_AVAIL_QUEST[section][package]) {
            for (var idQuest in ALL_AVAIL_QUEST[section][package]) {
                var q = ALL_AVAIL_QUEST[section][package][idQuest];
                if (Quest.isShowYes(q) && Number(PLAYER_QUEST_DONE[q]) === 0) {
                    packaCount++;
                    var qTitle = QUESTS_LIST[q] ? QUESTS_LIST[q].title : q;
                    Qpackages += `  <div class="tr ellipsis ${ questId === q ? "selected" : ""}"  data-id-quest="${q}" data-id-section="${section}" data-id-package="${package}">
                                        <span>${qTitle}</span>
                                        ${this.checkComplete(q) ? `<span class="right_mark"><lable class="img" src="images/btns/done.png" class="img-sml"></lable></span>` : `<span class="right_mark"></span>`}
                                    </div>`;
                }
            }
        }
        if (packaCount < 5) {

            for (var iii = 0; iii < 5 - packaCount; iii++) {
                Qpackages += `<div class="tr"></div>
                              `;
            }

        }
        return Qpackages;
    },
    getQuestNumberInBackage(package) {

        var num = 0;

        for (var idQuest in package) {

            if (Quest.isShowYes(package[idQuest]) && Number(PLAYER_QUEST_DONE[package[idQuest]]) === 0) {
                num++;
            }

        }
        return num;
    },
    isShowYes: function(idQuest) {
        var quest = QUESTS_LIST[idQuest];

        if (!quest) {
            console.error(idQuest + "=== not found");
            return false;
        }
        var show = true;
        for (var iii in quest.showCond) {
            if (quest.showCond[iii].type === "quest") {
                show = (Number(PLAYER_QUEST_DONE[quest.showCond[iii].id_quest]) >= 1);
            }
        }
        return show;
    },
    listOfNeed: function(idQuest) {

        var done = true;
        if (!QUESTS_LIST[idQuest])
            return {
                list: "",
                done: done
            };

        var list_of_need = QUESTS_LIST[idQuest].ListOfNeed;



        var list = ``;

        for (var jjj = 0; jjj < list_of_need.length; jjj++) {

            var unit_list = list_of_need[jjj];
            if (!unit_list) continue;

            if (unit_list.type === "promotion") {
                var porm = (Caesar.DPlayer && Caesar.DPlayer.Player && Caesar.DPlayer.Player.porm !== undefined) ? Number(Caesar.DPlayer.Player.porm) : 0;
                var promObj = (Caesar.BaseData && Caesar.BaseData.Promotion && Caesar.BaseData.Promotion[unit_list.promotion]) ? Caesar.BaseData.Promotion[unit_list.promotion] : null;
                var promTitle = promObj ? promObj.Title : (unit_list.ar_title || unit_list.promotion);
                list += `<li>
                            <span> تصنيف النبيل ${promTitle}</span>
                            <span class=" state ${porm >= unit_list.promotion ? 'done">(تم)' : 'required">(لم يتم)'}</span>
                        </li>`;

                done = porm < unit_list.promotion ? false : done;

            } else if (unit_list.type === "item") {
                var currentItem = (typeof Matrial !== "undefined" && Matrial.getPlayerAmount) ? Matrial.getPlayerAmount(unit_list.item) : 0;
                var itemName = (typeof Matrial !== "undefined" && Matrial.getMatrialName) ? Matrial.getMatrialName(unit_list.item) : unit_list.item;
                done = currentItem >= unit_list.amount ? done : false;

                list += `<li class="${done ? 'done_all' : '' }">
                            <span> لديك ${(unit_list.amount)} ${itemName}</span>
                            <span class=" state ${done ? 'done">(تم)' : 'required">(لم يتم)' }</span>
                            <span>تمتلك (${currentItem}) وحدة</span>
                        </li>`;

            } else if (unit_list.type === 'building') {
                var bldLvl = (typeof Max_of !== "undefined" && Max_of.buildingTypeLvl) ? Max_of.buildingTypeLvl(unit_list.buildingType) : 0;
                var bldTitle = (typeof BuildingConstData !== "undefined" && BuildingConstData[unit_list.buildingType]) ? BuildingConstData[unit_list.buildingType].title : (typeof BUILDING_TYPS_TITLE !== "undefined" && BUILDING_TYPS_TITLE[unit_list.buildingType] ? BUILDING_TYPS_TITLE[unit_list.buildingType] : unit_list.buildingType);
                list += `  <li class="done_all">
                                <span> ${bldTitle} مستوى ${unit_list.lvl}</span>
                                <span class=" state ${bldLvl >= unit_list.lvl ? 'done">(تم)' : 'required">(لم يتم)'}</span>
                            </li>`;
                done = bldLvl >= unit_list.lvl ? done : false;

            } else if (unit_list.type === 'prestige') {
                var prestige = (Caesar.DPlayer && Caesar.DPlayer.Player && Caesar.DPlayer.Player.prestige !== undefined) ? Number(Caesar.DPlayer.Player.prestige) : 0;
                list += `<li class="done_all">
                        <span>نقاط البرستيج ${unit_list.amount}</span>
                        <span class=" state ${prestige >= unit_list.amount ? 'done">(تم)' : 'required">(لم يتم)'}</span>
                    </li>`;
                done = prestige >= unit_list.amount ? done : false;

            } else if (unit_list.type === 'resource') {
                /*   resource of city */
                var currentRes = (Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City[unit_list.resourceType] !== undefined)
                    ? Number(Caesar.CurrentCity.City[unit_list.resourceType])
                    : 0;
                var resName = (typeof RESOURCE_AR_NAME !== "undefined" && RESOURCE_AR_NAME[unit_list.resourceType]) ? RESOURCE_AR_NAME[unit_list.resourceType] : unit_list.resourceType;
                list += `<li class="done_all">
                        <span>  ${resName} ${unit_list.amount}</span>
                        <span class=" state ${currentRes >= unit_list.amount ? 'done">(تم)' : 'required">(لم يتم)'}</span>
                    </li>`;
                done = currentRes >= unit_list.amount ? done : false;


            } else if (unit_list.type === "population") {

                var currentPop = (Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City.pop !== undefined)
                    ? Number(Caesar.CurrentCity.City.pop)
                    : 0;
                list += `<li class="done_all">
                        <span>  عدد السكان وصل الى  ${unit_list.amount}</span>
                        <span class=" state ${currentPop >= unit_list.amount ? 'done">(تم)' : 'required">(لم يتم)'}</span>
                    </li>`;
                done = currentPop >= unit_list.amount ? done : false;

            } else if (unit_list.type === "playerState") {

                var stateVal = (Caesar.DPlayer && Caesar.DPlayer.PlayerState && Caesar.DPlayer.PlayerState[unit_list.stateFor] !== undefined)
                    ? Number(Caesar.DPlayer.PlayerState[unit_list.stateFor])
                    : 0;
                var stateTitle = (Caesar.BaseData && Caesar.BaseData.PlayerStateData && Caesar.BaseData.PlayerStateData[unit_list.stateFor])
                    ? Caesar.BaseData.PlayerStateData[unit_list.stateFor].title
                    : unit_list.stateFor;
                list += `<li class="done_all">
                        <span>تفعيل ${stateTitle} </span>
                        <span class=" state ${stateVal >= $.now() / 1000 ? 'done">(تم)' : 'required">(لم يتم)'}</span>
                    </li>`;
                done = stateVal >= $.now() / 1000 ? done : false;

            }

        }
        return list;

    },

    completeQuestModel: function(idQuest) {
        if (!idQuest || !QUESTS_LIST[idQuest]) {
            return `<div class="quest">
                        <div class="quest-header banner-red">
                            تم إنجاز كافة مهام هذا القسم
                        </div>
                        <div class="quest-desc">
                            <p style="text-align: center; padding: 25px 0; font-size: 15px; color: #4cd137;">
                                تهانينا! لقد أتممت جميع المهام في هذه الفئة بنجاح، وجمعت كافة المكافآت.
                            </p>
                        </div>
                    </div>`;
        }

        var title = "-----------";
        var listOfNeed = "-----------";
        var desc = "-----------";
        var reword = "-----------";

        if (QUESTS_LIST[idQuest]) {
            title = QUESTS_LIST[idQuest].title;
            desc = QUESTS_LIST[idQuest].desc;
            listOfNeed = this.listOfNeed(idQuest);
            reword = this.rewordToString(idQuest);
        }

        var quest = `<div class="quest">
                        <div class="quest-header banner-red">
                            ${title}
                        </div>
                        <div class="quset-req">
                            <div class="quest-expl-head quest-section-heading">
                                <img src="images/icons/quest.png">
                                <span>متطلبات المهمة</span>
                            </div>
                            <ol>
                                ${listOfNeed}

                            </ol>
                        </div>
                        <hr/>
                        <div class="quest-expl">
                            <div class="quest-expl-head ">
                                <img src="images/icons/quest.png">
                                <span>
                                    شرح المهمة
                                </span>
                            </div>
                            <p>
                                ${desc}
                            </p>
                        </div>
                        <hr/>
                        <div class="quest-reward">
                            <div class="quest-expl-head ">
                                <img src="images/style/matrial-box.png">
                                <span>
                                     مكافأة المهام
                                </span>
                            </div>
                            <p>
                                ${reword}
                            </p>
                        </div>
                    </div>
                `;
        return quest;
    },

    checkComplete: function(idQuest) {

        var done = true;
        if (!QUESTS_LIST || !QUESTS_LIST[idQuest])
            return false;

        if (typeof PLAYER_QUEST_DONE === "undefined" || !PLAYER_QUEST_DONE || Number(PLAYER_QUEST_DONE[idQuest]) !== 0) {
            return false;
        }

        var list_of_need = QUESTS_LIST[idQuest].ListOfNeed;
        if (!list_of_need || !Array.isArray(list_of_need)) {
            return false;
        }

        for (var jjj = 0; jjj < list_of_need.length; jjj++) {

            var unit_list = list_of_need[jjj];
            if (!unit_list) continue;

            if (unit_list.type === "promotion") {
                var porm = (Caesar.DPlayer && Caesar.DPlayer.Player && Caesar.DPlayer.Player.porm !== undefined) ? Number(Caesar.DPlayer.Player.porm) : 0;
                done = porm < unit_list.promotion ? false : done;
            } else if (unit_list.type === "item") {

                done = (typeof Matrial !== "undefined" && Matrial.getPlayerAmount) ? (Matrial.getPlayerAmount(unit_list.item) >= unit_list.amount ? done : false) : false;

            } else if (unit_list.type === 'building') {

                done = (typeof Max_of !== "undefined" && Max_of.buildingTypeLvl) ? (Max_of.buildingTypeLvl(unit_list.buildingType) >= unit_list.lvl ? done : false) : false;

            } else if (unit_list.type === 'prestige') {

                var prestige = (Caesar.DPlayer && Caesar.DPlayer.Player && Caesar.DPlayer.Player.prestige !== undefined) ? Number(Caesar.DPlayer.Player.prestige) : 0;
                done = prestige >= unit_list.amount ? done : false;

            } else if (unit_list.type === 'resource') {
                /*   resource of city */
                var currentRes = (Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City[unit_list.resourceType] !== undefined)
                    ? Number(Caesar.CurrentCity.City[unit_list.resourceType])
                    : 0;
                done = currentRes >= unit_list.amount ? done : false;

            } else if (unit_list.type === "population") {

                var currentPop = (Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City.pop !== undefined)
                    ? Number(Caesar.CurrentCity.City.pop)
                    : 0;
                done = currentPop >= unit_list.amount ? done : false;

            } else if (unit_list.type === "playerState") {

                var stateVal = (Caesar.DPlayer && Caesar.DPlayer.PlayerState && Caesar.DPlayer.PlayerState[unit_list.stateFor] !== undefined)
                    ? Number(Caesar.DPlayer.PlayerState[unit_list.stateFor])
                    : 0;
                done = stateVal >= $.now() / 1000 ? done : false;

            }

        }

        return done;
    },

    checkForPackagePrize: function(package, Quest) {

        for (var iii in Quest[package]) {
            /*  make sure quest has prize  and quest is not done*/
            if (this.checkComplete(Quest[package][iii])) {
                return true;
            }
        }
        return false;
    },

    getCompletedSections: function(sec) {
        var completeCount = 0;
        for (var backage in sec) {
            for (var quest in sec[backage]) {
                completeCount = Quest.checkComplete(sec[backage][quest]) && Quest.isShowYes(sec[backage][quest]) ? completeCount + 1 : completeCount;
            }
        }
        return completeCount;
    },
    refrehQuestNotif: function() {

        if (!Caesar.CurrentCity || !Caesar.CurrentCity.City || !Caesar.DPlayer || !Caesar.DPlayer.Player) {
            return;
        }
        if (typeof ALL_AVAIL_QUEST === "undefined" || !ALL_AVAIL_QUEST) {
            return;
        }

        var c_1 = ALL_AVAIL_QUEST.QuestGrowth ? Quest.getCompletedSections(ALL_AVAIL_QUEST.QuestGrowth) : 0;
        var c_2 = ALL_AVAIL_QUEST.QuestDaily ? Quest.getCompletedSections(ALL_AVAIL_QUEST.QuestDaily) : 0;
        var c_3 = ALL_AVAIL_QUEST.QuestTrade ? Quest.getCompletedSections(ALL_AVAIL_QUEST.QuestTrade) : 0;

        var total = c_1 + c_2 + c_3;
        $("#Quests-ready-notif").html(total > 0 ? total : '');
        $("#Quest-growth-notif").html(c_1 || '');
        $("#Quest-daily-notif").html(c_2 || '');
        $("#Quest-trade-notif").html(c_3 || '');

    },
    givePrize: function(reward) {

        for (var iii in reward) {

            if (reward[iii].type === "item") {

                Matrial.givePlayer(reward[iii].item, reward[iii].amount)

            } else if (reward[iii].type === "prestige") {

                if (Caesar.DPlayer && Caesar.DPlayer.Player) {
                    Caesar.DPlayer.Player.prestige = Number(Caesar.DPlayer.Player.prestige || 0) +
                        Number(reward[iii].amount);
                    Player_profile.refresh_view();
                    Player_profile.refresh_player_data();
                }

            } else if (reward[iii].type === "resource") {

                if (Caesar.CurrentCity && Caesar.CurrentCity.City) {
                    Caesar.CurrentCity.City[reward[iii].resourceType] =
                        Number(Caesar.CurrentCity.City[reward[iii].resourceType] || 0) +
                        Number(reward[iii].amount);
                    city_profile.refresh_resource_view();
                }

            } else if (reward[iii].type === "population") {

                if (Caesar.CurrentCity && Caesar.CurrentCity.City) {
                    Caesar.CurrentCity.City.pop = Number(Caesar.CurrentCity.City.pop || 0) + Number(reward[iii].amount || 0);
                    city_profile.refresh_resource_view();
                }

            } else if (reward[iii].type === "equip") {

                Caesar.Equip.getPlayerEquip();

            } else if (reward[iii].type === "jop") {

                Jop.addLabor(reward[iii].jop_for, reward[iii].amount);
                city_profile.refresh_resource_view();

            } else if (reward[iii].type === "promotion") {

                if (Caesar.DPlayer && Caesar.DPlayer.Player) {
                    Caesar.DPlayer.Player.porm = Number(Caesar.DPlayer.Player.porm || 0) + 1;
                    Player_profile.refresh_view();
                    Player_profile.getPlayerBaseData();
                }

            }


        }

    },
    takeNeeds: function(listOfNeed) {

        for (var jjj = 0; jjj < listOfNeed.length; jjj++) {

            var unit_list = listOfNeed[jjj];
            if (unit_list.type === "item") {

                Matrial.takeFrom(unit_list.item, unit_list.amount);

            } else if (unit_list.type === 'resource') {
                Caesar.CurrentCity.City[unit_list.resourceType] -= Number(unit_list.amount);

            }



        }
    },
    isPackageAvailable: function(Package) {
        var counter = 0;
        for (var one in Package) {
            if (Package[one].DB_name && Number(PLAYER_QUEST[Package[one].DB_name]) === 0) {
                return true;
            }
        }

        return false;
    },

    rewordToString: function(idQuest) {

        if (!QUESTS_LIST[idQuest])
            return "";
        var questPrize = QUESTS_LIST[idQuest].Reword;


        return this.prizeArrayToString(questPrize);
    },

    prizeArrayToString: function(questPrize) {


        var prizeString = "";
        for (var iii in questPrize) {

            if (questPrize[iii].type === "item") {

                prizeString += ` ${questPrize[iii].amount} * ${Matrial.getMatrialName(questPrize[iii].item)}, `;

            } else if (questPrize[iii].type === "prestige") {

                prizeString += ` ${questPrize[iii].amount} * برستيج، `;

            } else if (questPrize[iii].type === "resource") {

                prizeString += ` ${questPrize[iii].amount} * ${RESOURCE_AR_NAME[questPrize[iii].resourceType]}, `;

            } else if (questPrize[iii].type === "population") {

                prizeString += ` ${questPrize[iii].amount} * سكان, `;

            } else if (questPrize[iii].type === "equip") {

                const equipLevel = questPrize[iii].lvl || 1;
                const equipName = Equipment.getName(questPrize[iii].equip, questPrize[iii].part, equipLevel);
                prizeString += ` ${questPrize[iii].amount} * <span class="equip-unit" data-equi-type="${questPrize[iii].equip}" data-equi-part="${questPrize[iii].part}" data-equi-lvl="${equipLevel}">${equipName}</span>, `;

            } else if (questPrize[iii].type === "jop") {
                const jf = (questPrize[iii].jop_for || questPrize[iii].jopFor || 'farm').toUpperCase();
                const jobKey = jf === 'FOOD' ? 'FARM' : (jf === 'METAL' ? 'MINE' : jf);
                const job = typeof CITY_JOP_REQ !== 'undefined' ? CITY_JOP_REQ[jobKey] : null;
                prizeString += ` ${questPrize[iii].amount} * ${(job ? job.ar_title : 'عمال')}, `;

            } else if (questPrize[iii].type === "promotion") {

                prizeString += ` ${Caesar.BaseData.Promotion[Math.min(Number(Caesar.DPlayer.Player.porm) + 1, 29)].Title} `;

            } else {
                prizeString += "ERROR_NOT_FOUND";
            }
        }

        return prizeString.replace(/, +$/g, '');
    },

};



Quest.getPlayerQuestState = function() {

    return $.ajax({
        url: `${API_URL}/api/APlayerQuest/getPlayerQuest`,
        data: {
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'GET',
        success: function(data, textStatus, jqXHR) {
            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);
            for (var iii in JsonObject) {
                PLAYER_QUEST_DONE[JsonObject[iii].id_quest] = JsonObject[iii].done
            }
        }
    });

};








$(document).on("PlayerReady", "html", function() {
    $.getJSON(`${API_URL}/js${Caesar.Config.JsVersion}/json/questBase.json`, function(questList) {
        QUESTS_LIST = questList;
        QuestGrowth.promotion = [
            "prom_1", "prom_2", "prom_3", "prom_4",
            "prom_5", "prom_6", "prom_7", "prom_8",
            "prom_9", "prom_10", "prom_11", "prom_12",
            "prom_13", "prom_14", "prom_15", "prom_16",
            "prom_17", "prom_18", "prom_19", "prom_20",
            "prom_21", "prom_22", "prom_23", "prom_24",
            "prom_25", "prom_26", "prom_27", "prom_28",
            "prom_29"
        ];

        QuestGrowth.infrastructure = [
            "cottage_1", "cottage_2", "cottage_3", "cottage_4", "cottage_5",
            "store_1", "store_2", "store_3", "store_4", "store_5",
            "palace_2", "palace_3", "palace_4", "palace_5"
        ];

        QuestGrowth.cityPlanning = [
            "pop_1", "pop_2", "pop_3", "pop_4"
        ];

        QuestGrowth.cityManagement = [
            "jop_1", "jop_2"
        ];

        QuestGrowth.resourceProduction = [
            "farm_2", "wood_2"
        ];

        QuestGrowth.civilTechnology = [
            "uni_1", "uni_2", "uni_3", "uni_4", "uni_5"
        ];

        QuestGrowth.militaryStudy = [
            "acad_1", "acad_2", "acad_3", "acad_4", "acad_5"
        ];

        QuestGrowth.cityDefence = [
            "wall_1", "wall_2", "wall_3", "wall_4", "wall_5"
        ];

        QuestGrowth.cityHero = [
            "theat_1", "theat_2", "theat_3", "theat_4", "theat_5"
        ];

        QuestGrowth.religion = [
            "worship_1", "worship_2", "worship_3", "worship_4", "worship_5"
        ];

        QuestGrowth.warPreparation = [
            "barracks_1", "barracks_2", "barracks_3", "barracks_4", "barracks_5",
            "stabl_1", "stabl_2", "stabl_3", "stabl_4", "stabl_5",
            "workshop_1", "workshop_2", "workshop_3", "workshop_4", "workshop_5"
        ];


        QuestDaily.dailyQuest = [
            "lucky", "t_map", "repel_trumpet", "copper_medal"
        ];

        QuestTrade.expMap = ["exp_map"];

        QuestTrade.armyPacks = [
            "army_s_1",
            "army_s_3",
            "army_m_1",
            "army_m_3",
            "army_l_1",
            "army_l_3"
        ];

        QuestTrade.mnawratQuest = [
            "m1_x20",
            "m2_x20",
            "m3_x20",
            "mr_x10",
            "mr_x2",
            "mr_x4",
            "mr_x300",
            "mb_x1"
        ];
        QuestTrade.rebelCity = [
            "pres_20k",
            "pres_80k",
            "union_era",
            "free_help",
            "motiv_60",
            "helper_chng"
        ];
        QuestTrade.macedonHero = [
            "pres_5k",
            "pres_50k",
            "pres_100k",
            "pres_400k",
            "pres_500k"
        ];
        QuestTrade.loyEquip = [
            "loy_boot",
            "loy_shield",
            "loy_helmet",
            "loy_armor",
            "loy_sword"
        ];

        QuestTrade.lionEquip = [
            "lion_boot",
            "lion_shield",
            "lion_helmet",
            "lion_armor",
            "lion_sword"
        ];
        QuestTrade.fearlessEquip = [
            "fearless_boot",
            "fearless_shield",
            "fearless_helmet",
            "fearless_armor",
            "fearless_sword"
        ];
        QuestTrade.miliEquip = [
            "mili_boot",
            "mili_shield",
            "mili_helmet",
            "mili_armor",
            "mili_sword"
        ];
        QuestTrade.brightEquip = [
            "bright_boot",
            "bright_shield",
            "bright_helmet",
            "bright_armor",
            "bright_sword"
        ];


        ALL_AVAIL_QUEST = {

            QuestTrade: QuestTrade,
            QuestDaily: QuestDaily,
            QuestGrowth: QuestGrowth

        };

        $.getJSON(`${API_URL}/js${Caesar.Config.JsVersion}/json/quest/${UserLag.language}.json`, function(QL) {
            for (var iii in QUESTS_LIST) {

                if (QL[iii]) {
                    QUESTS_LIST[iii].title = QL[iii].title;
                    QUESTS_LIST[iii].header = QL[iii].header;
                    QUESTS_LIST[iii].desc = QL[iii].desc;
                }


            }
        });

        Quest.getPlayerQuestState().done(function() {
            Fixed.refreshPlayerNotif();
        });


    });
});



$(document).on("click", "#sub_quest .tr", function() {

    var section = $(this).data("id-section");
    var package = $(this).data("id-package");
    var idQuest = $(this).data("id-quest");


    Quest.changeContent(section, package, idQuest);

});



$(document).on("click", "#quest_pack .tr", function() {


    var sectionId = $("#quest_pack").attr("data-id-section");
    var package = $(this).attr("data-id-package");

    Quest.changeContent(sectionId, package);

});


$(document).on("click", "#accept_quest", function() {

    var idQuest = $(this).attr("data-id-quest");

    if (!Quest.checkComplete(idQuest)) {
        alert_box.confirmMessage("تأكد من تحقق شروط المهمة");
        return;
    }
    var idCity = Caesar.CurrentCity.City.id_city;

    $.ajax({

        url: `${API_URL}/api/APlayerQuest/acceptQuest`,
        data: {
            idCity: idCity,
            idQuest: idQuest,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer

        },
        type: 'POST',
        beforeSend: function(xhr) {
            waitCursor();
            $("#accept_quest").attr("disabled", "disabled");
        },
        success: function(data, textStatus, jqXHR) {
            unwaitCursor();
            $("#accept_quest").removeAttr("disabled");
            if (isJson(data)) {
                var jsonData = typeof data === "string" ? JSON.parse(data) : data;
                if (jsonData.state === "ok") {

                    alert_box.succesMessage(Quest.prizeArrayToString(QUESTS_LIST[idQuest].Reword));
                    PLAYER_QUEST_DONE[idQuest] = 1;

                    var curSection = $("#quest_pack").attr("data-id-section") || "QuestGrowth";
                    var curPackage = $("#quest_pack .selected").attr("data-id-package");

                    Quest.takeNeeds(QUESTS_LIST[idQuest].ListOfNeed);
                    city_profile.refresh_resource_view();
                    Quest.givePrize(QUESTS_LIST[idQuest].Reword);
                    Quest.getPlayerQuestState().done(function() {
                        Quest.changeContent(curSection, curPackage);
                        Quest.refrehQuestNotif();
                        Fixed.refreshPlayerNotif();
                    }).fail(function(jqXHR) {
                        console.error("Failed to refresh quest progress after claiming a reward", jqXHR.status, jqXHR.statusText);
                        Quest.changeContent(curSection, curPackage);
                        Quest.refrehQuestNotif();
                        Fixed.refreshPlayerNotif();
                    });

                } else if (jsonData.state === "error_1") {

                    alert_box.failMessage("لا توجد هذة المهمة فى الوقت الحالى ");

                } else if (jsonData.state === "error_2") {

                    alert_box.failMessage("لا يمكنك قبول المهمة مرتين فى يوم واحد");

                } else if (jsonData.state === "error_3") {

                    alert_box.failMessage("لم يتم التحقق من شروط المهمة");

                } else if (jsonData.state === "error_4") {
                    alert_box.failMessage("شروط المهمة غير مكتملة");
                } else if (jsonData.state === "error_resource_limit") {
                    alert_box.failMessage(jsonData.msg || "وصلت موارد المدينة إلى الحد الأقصى");
                }



            } else {

                Caesar.LBase.Error(data);

            }
            Quest.refrehQuestNotif();
        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });



});

function isUpgradingNow(place) {
    for (var obj in Caesar.TimedTask.TaskList.Building) {

        if (Number(Caesar.TimedTask.TaskList.Building[obj].id_city) === Number(Caesar.CurrentCity.City.id_city)) {
            if (Caesar.TimedTask.TaskList.Building[obj].place === place) {
                return Caesar.TimedTask.TaskList.Building[obj];
            }
        }

    }
    return false;
}





