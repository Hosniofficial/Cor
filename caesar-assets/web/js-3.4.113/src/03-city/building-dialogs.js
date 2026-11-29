var Building = {

    dialogBox: function(title, header, nav_bar, content, nav_right) {
        var head_bar = `<div class="head_bar">
                                    <img src="images/style/head_bar.png">
                                    <div class="title">
                                    ${title}
                                    </div>
                                </div>`;
        var nav_bar_list = `<div class="nav_bar">
                            
                                     <div class="left-nav">
                                         <ul>`;
        var nav_list = "";
        nav_bar.forEach(function(one) {
            nav_list += `<li head_title = '${one["title"]}'>
                                      ${one["title_"+UserLag.language] }
                                 </li>`;
        });

        var right_nav = "";



        nav_bar_list += nav_list + `</ul>
                                   </div>
                                 <div class="right-nav">
                                </div>
                                </div>`;

        if (nav_bar.length === 0) {
            nav_bar_list = "";
        }
        return "<div id='dialg_box' class='for_building'>" + head_bar + header + nav_bar_list + content + "</div>";
    },

    returnDiallogBox: function(place) {
        /*
         *    GET object that holds the detail of each building 
         */
        var building_obj = BuildingConstData[Caesar.City.getCity().BuildingType[place]];

        /*
         *  image holds jpg image in header 
         * 
         */
        var icon = building_obj.icon;
        if (place === "wall") {
            icon = building_obj.getIcon();
        }

        /*
         * title in  the header  of building
         */
        var paragraph = building_obj.functionDesc;


        /*if  the  building is empty place i will not  show upgrade data*/

        if (parseInt(Caesar.City.getCity().BuildingType[place]) !== 0) {

            /*  see if its upgradale  or not*/
            var Upgradable = this.isUpgradable(Caesar.City.getCity().BuildingType[place], Caesar.City.getCity().BuildingLvl[place]);

            // Seaport (19) and lighthouse (20) are placeholders; naval combat, sea transport, and scouting are not implemented.
            if (parseInt(Caesar.City.getCity().BuildingType[place]) === BUILDING_TYPS.LIGHTHOUSE || parseInt(Caesar.City.getCity().BuildingType[place]) === BUILDING_TYPS.SEAPORT) {

                Upgradable = false;
            }

            /*  get the  complete header  after the icon added and also th paragraph*/
            var header = Building.dialogBoxHeader(icon, Caesar.City.getCity().BuildingType[place], Caesar.City.getCity().BuildingLvl[place], paragraph, Upgradable, place);

            /* upgrade table will be addad*/
            header += getUpgradeData(place);

        } else {
            var header = `<div class="box_header">
                            <div class="close_dialog">
                               <img src="images/btns/close_b.png">
                           </div>
                           
                       </div>`;
        }



        var title = building_obj.title;

        return Building.dialogBox(title, header, building_obj.nav_bar, "<div class='box_content for_building_box'></div>");
    },
    showDialogBox: function(place, fast) {
        var dialog_box = Building.returnDiallogBox(place);
        if (fast) {
            $("#dialg_box").replaceWith(dialog_box);
            getContentForBuilding(place);
            $(".for_building .left-nav ul li:first").addClass("selected");
        } else {

            dialogBoxShow(dialog_box, function() {
                getContentForBuilding(place);
                $(".for_building .left-nav ul li:first").addClass("selected");
            });

        }


    },

    dialogBoxContent_forpalace: function() {

        var all_workers = "";

        for (var iii in Caesar.TimedTask.TaskList.Building) {
            var Task = Caesar.TimedTask.TaskList.Building[iii];
            if (Number(Task.id_city) !== Number(Caesar.CurrentCity.City.id_city))
                continue;
            all_workers += `<div class="worker_1 worker" type="${Task.type}" place="${Task.place}">
                                    <div class="being_upgrade">
                                        <img  src="${BuildingConstData[Task.type].icon}"/>
                                    </div>
                                    <div class="building-data">
                                        <h2>
                                            مستوى ${getArabicNumbers(Task.lvl_to)}
                                        </h2>
                                        <h3> 
                                            جارى التطوير
                                        </h3>
                                    </div>
                                    <div class="right-all">
                                         <div class="time-rest">
                                            <h4> الوقت المتبقى :</h4>
                                            <span class="time_counter counter_worker_in_palace" time-end="${Task.time_end}">
                                                ${changeTimeFormat(Task.time_end - parseInt(Date.now() / 1000))}
                                            </span>
                                        </div>
                                        <div class="acce-btn">
                                            <div class="btn-wrapper">
                                                <button class="cancel-study cancel-btn"></button>
                                                <button class="acce-building-from-palace speed-up-btn edu_acce" data-id-task="${Task.id}">
                                                  <h6> تسريع </h6>
                                                </button>
                                                
                                            </div>
                                        </div>
                                    </div>
                                </div>`;
        }


        var motiv = "";

        if (parseInt(Caesar.DPlayer.PlayerState.motiv) > Date.now() / 1000) {

            motiv = `<p>
                        في الوقت الحالي تستطيع المدينة بناء مبانٍ أسرع مع توافر ثلاثة بنائين لإدارتها.
                    </p>
                    <div class="btn_2">
                        <button class="full-btn full-btn-2x full" id="add-motiv-palace" title="تجديد المدة">
                            تجديد المدة
                        </button>
                    </div>
                    <div>
                        <span class="time_counter counter_worker_in_palace" time-end="${Caesar.DPlayer.PlayerState.motiv}" style="display: block;text-align: center;margin-top: 15px;font-size: 16px;">
                            ${changeTimeFormat(Caesar.DPlayer.PlayerState.motiv - $.now() / 1000)}
                        </span>
                    </div>`;

        } else {

            motiv = `<p>
                        يمكنك زيادة عدد عمال البناء إلى ثلاثة عمال فى كل المدن
                        من خلال استخدام الخطب التحفيزية فى صندوق الموارد
                    </p>
                    <div class="btn_2">
                        <button class="full-btn full-btn-2x full" id="add-motiv-palace" title="${Translate.Button.Building.ContractBuilders[UserLag.language]}">${Translate.Button.Building.ContractBuilders[UserLag.language]}</button>
                    </div>`;

        }

        var output = `<div class="box_content" id="palace_content">
                            <div class="left-content ">
                                <h1>توظيف المزيد من البنائين</h1>
                                ${motiv}
                            </div>
                            <div class="right-content">
                                ${all_workers}

                            </div>
                        </div>`;
        return output;
    },

    dialogBoxHeader: function(icon, type, lvl, paragraph, upgradable, place) {

        var UpgradeTask = isUpgradingNow(place);

        if (upgradable === false && UpgradeTask === false) {
            var disabled = "disabled";
        } else {
            var disabled = "";
        }


        var header = `<div class="box_header" type="${type}" lvl="${lvl}" place ="${place}">
        
                            <div class="close_dialog">
                               <img src="images/btns/close_b.png">
                           </div>
                           <div class="${UpgradeTask !== false ? "acce-upgrade-btn" : "upgrade-btn"} big-btn ${disabled}" ${UpgradeTask !== false ? `data-id-task="${UpgradeTask.id}"` : ""} >
                               <button class="full-btn ${disabled}" ${disabled}>
                                   ${UpgradeTask !== false ? "تسريع" : Translate.Button.General.Upgrade[UserLag.language]}
                               </button>
                           </div>
                           <div class="desc flex">
                               <p class="functionDesc ellipsis">
                                  ${paragraph}
                               </p>
                                <div id="upgrade-action">
                                    ${UpgradeTask !== false ? `<div  id="cansel-building-upgrade" data-id-task="${UpgradeTask.id}"></div>` : `<div  id="building-lvl-down"></div>`}
                                </div>
                           </div>
                           <div class="building-img">
                                <div id="building-lvl-inheader">${getArabicNumbers(lvl)}</div>
                               <img src="${icon}"/>  
                           </div>
                       </div>`;
        return header;
    },

    dialogBoxContent_forUni: function(type, lvl, place) { //<div class="box_content building_theater for_building_box" >
        var uni_content = `<div class="box_content uni_tech for_building_box" category="study_uni" data-building-type="${type}" data-building-place="${place}" data-building-lvl="${lvl}">
                                <div class="left-content  full">
                               ${edu.getUniTech()}
                                </div>
                            </div>`;
        return uni_content;
    },
    dialogBoxContent_for_acad: function(type, lvl, place) {
        var acad_content = `<div class="box_content acad_tech for_building_box" category="study_acad" data-building-type="${type}" data-building-place="${place}" data-building-lvl="${lvl}">
                                <div class="left-content  full">
                                ${edu.getAcadTech()}
                                 </div>
                            </div>`;
        return acad_content;
    },
    militrayProduction: {
        left: function(place) {



            var left_content = `<div class="left-content">
                                    <div class="header-2">
                                        <h2>الزمن الكلى</h2>
                                        <h3 id="total-time-pro" class="time_counter" time-end="0">0</h3>
                                    </div>
                                        <h2 class="roof-decor">  </h2>
                                    <div class="total-work"></div>
                                </div>`;

            $("#A_A_mill_LEFT").replaceWith(left_content);
            $(".mili_building  .total-work").niceScroll(SCROLL_BAR_PROP);

            this.RefreshLeft(place);
        },
        RefreshLeft: function(place) {






            if (!place)
                place = $(".box_content").attr("data-building-place");



            var content = "";
            var total_time = 0;
            var end = 0;
            var c = 0;

            for (var OneTask in Caesar.TimedTask.TaskList.Army) {
                var Task = Caesar.TimedTask.TaskList.Army[OneTask];
                if (Task.place != place)
                    continue;
                if (Number(Task.id_city) != Number(Caesar.CurrentCity.City.id_city))
                    continue;


                if (c === 0) {
                    var counter = "time_counter";
                } else {
                    var counter = "";
                }

                content += `<div class="current-working" id_work = "${Task.id}">
                                           <div class="soldier type_1">
                                               <img src="${Caesar.BaseData.Army[Task.army_type].image}"/>
                                               <div class="amount">${getArabicNumbers(Task.amount)}</div>
                                               <div class="title">${Caesar.BaseData.Army[Task.army_type].ar_title}</div>
                                           </div>
                                           <div class="current-unite nl-b">
                                               <div class="time-rest header-2">
                                                   <span class="counter ${counter}" time-end="${Task.time_end}">
                                                    ${counter === "" ? changeTimeFormat(Task.time_end - Task.time_start) : changeTimeFormat(Task.time_end - Date.now() / 1000) }
                                                    </span>
                                                </div>
                                                <div class="acce-btn">
                                                    <button class="speed-up-btn full-btn full-btn-3x ${Number(Task.acce) === 1 ? "acced" : "acce-army-build"}" ${parseInt(Task.acce) === 1 ? "disabled" : ""} data-id-task="${Task.id}"> تسريع</button>
                                                    <img src="images/btns/close_b.png" class="cancel-army-build">
                                                </div>
                                           </div>
                                        </div>`;


                end = Math.max(Task.time_end, end);

                c++;
            };

            total_time = Math.floor(end - Date.now() / 1000);

            $(".total-work").html(content);
            $("#total-time-pro").html(changeTimeFormat(total_time));
            $("#total-time-pro").addClass("time_counter");
            $("#total-time-pro").attr("time-end", end);

        },

        middle: function(army_type) {
            var middle_content = '    <div class="middle-content">';
            for (var iii = 0; iii < army_type.length; iii++) {
                middle_content += '        <div class="soldier sol-2-build"  army_type="' + army_type[iii].type + '">' +
                    '            <img src="' + army_type[iii].image + '"/>' +
                    '            <div class="amount">' + getArabicNumbers(army_type[iii].amount) + '</div>' +
                    '            <div class="title">' + army_type[iii][(UserLag.language + "_title")] + '</div>' +
                    '        </div>';
            }
            middle_content += '    </div>';
            return middle_content;
        },

        right: function() {
            var right_content = `          <div class="rightOfRight">
                                                <div class="header-2 th" id="max_num_army">
                                                    <h1 class="nl-b "> العدد الكلى للقوات</h1>
                                                    <span></span>
                                                </div>
                                                <div class="header-2">
                                                    <input type="text" min="0" step="0" max="0" class="sol-2-build-amount only_num input numeric pull-L"/>
                                                    <div class="number-arrow-wrapper pull-L">
                                                        <label class="number-arrow up"></label>
                                                        <label class="number-arrow down"></label>
                                                    </div>
                                                </div>
                                                <div id="select-production">
                                                    <select>
                                                        <option value="none">بدون تقسيم</option>
                                                        <option value="time">حسب الوقت</option>
                                                        <option value="amount">حسب الكمية</option>
                                                    </select>
                                                </div>
                                                <div class="btn_2">
                                                    <button class="full-btn full-btn-2x build_army">${Translate.Button.Building.Produce[UserLag.language]}</button>
                                                </div>
                                            </div>
                                            <div class="leftOfRight">
                                                <h1 class="header-2 th">الشروط الاساسية للتدريب</h1>
                                                <div class="army_req_table">
                                                    <table border="0" class="req_table x-2"> 
                                                        <thead> 
                                                            <tr> 
                                                               <td colspan="2" style="direction: rtl"> 
                                                                    <ol id="army-condtions"> 
                                                                        <li> 
                                                                            ----------
                                                                        </li> 
                                                                    </ol> 
                                                                </td> 
                                                            </tr> 
                                                        </thead> 
                                                        <tbody> 
                                                            <tr> 
                                                                <td > 
                                                                    <img src="images/icons/resource/food.png"/>
                                                                    <div class="amount sol-food"> 
                                                                       --- 
                                                                    </div> 
                                                                </td> 
                                                                <td> 
                                                                    <img src="images/icons/resource/stone.png"/>
                                                                    <div class="amount sol-stone"> 
                                                                        ---- 
                                                                    </div> 
                                                                </td> 
                                                            </tr> 
                                                            <tr> 
                                                                <td> 
                                                                    <img src="images/icons/resource/wood.png"/>
                                                                    <div class="amount sol-wood"> 
                                                                        --- 
                                                                    </div> 
                                                                </td> 
                                                                <td> 
                                                                    <img src="images/icons/resource/metal.png"/>
                                                                    <div class="amount sol-metal"> 
                                                                        --- 
                                                                    </div> 
                                                                </td> 
                                                            </tr> 
                                                            <tr> 
                                                                <td> 
                                                                    <img src="images/icons/resource/coin.png"/>
                                                                    <div class="amount sol-coin"> 
                                                                        ---- 
                                                                    </div> 
                                                                </td> 
                                                                <td> 
                                                                    <img src="images/icons/army/pop.png"/>
                                                                    <div class="amount sol-people"> 
                                                                        ----
                                                                    </div> 
                                                                </td> 
                                                            </tr> 
                                                            <tr> 
                                                                <td colspan="2"> 
                                                                    <img src="images/style/wait.png"/> 
                                                                    <div class="amount sol-time"> 
                                                                        ---- 
                                                                    </div> 
                                                                </td>
                                                            </tr> 
                                                        </tbody> 
                                                    </table> 
                                                </div>
                                            </div>
                                        </div>`;
            return right_content;
        }
    },
    dialogBoxContent_forMili: function(army_type, place) {

        /*   refresh resource in case you need to build army*/
        city_profile.refresh_city_resources();

        var mili_contetnt = `<div class="box_content mili_building for_building_box"
                                data-building-type="${Caesar.City.getCity().BuildingType[place]}" data-building-place="${place}"
                                data-building-lvl="${Caesar.City.getCity().BuildingLvl[place]}">
                                <div id="A_A_mill_LEFT" class="left-content"></div>
                                ${this.militrayProduction.middle(army_type)}
                                <div class="right-content">
                                    <div id="mili-inner-nav" class="inner_nav">
                                        <div class="nav-title" data-inner-nav="army-dismiss">${Translate.Button.Hero.Dismiss[UserLag.language]}</div>
                                        <div class="nav-title" data-inner-nav="army-data">
                                            بيانات
                                       </div>
                                        <div class="nav-title selected" data-inner-nav="army-train">
                                            تدريب القوات
                                       </div>
                                    </div>
                                ${this.militrayProduction.right()}
                                </div>
                            </div>`;

        this.militrayProduction.left(place);
        return mili_contetnt;
    },
    dialogBoxContnet_forworship: function(place) {
        var desc = "";
        var helper = "";
        if (parseInt(Caesar.CurrentCity.City.helper) === 0) {

            helper = `<ul id="helper-choose">
                                <li index="0" helper-type="1" class="selected">
                                    <div class="image">
                                        <img src="images/city/Jupiter.jpg"/>
                                    </div>
                                    <div class="helper-title-wrapper">
                                        <h1 class="header">
                                            المساعد الاول
                                        </h1>
                                    </div>
                                </li>
                                <li index="1" helper-type="2">
                                    <div class="image">
                                        <img src="images/city/Junon.jpg"/>
                                    </div>
                                    <div class="helper-title-wrapper">
                                        <h1 class="header">
                                            المساعد الثانى
                                        </h1>
                                    </div>
                                </li>
                                <li index="2" helper-type="3">
                                    <div class="image">
                                        <img src="images/city/Minerva.jpg"/>
                                    </div>
                                    <div class="helper-title-wrapper">
                                        <h1 class="header">
                                            المساعد الثالث
                                        </h1>
                                    </div>
                                </li>
                            </ul>`;


            desc = `<div id="helper-desc">
                                المساعد الاول :>   يقصر المدة الزمنية اللازمة للبناء وتطوير المبانى   فى المدينة
                            </div>
                            <div id="confirmChoose">
                                <button class="full-btn full-btn-3x" helper-type="1">${Translate.Button.Building.ChooseDeity[UserLag.language]}</button>
                            </div> `;
        } else {

            helper = `<div id="choosen-helper">
                        <div class="header">
                            ${BuildingConstData[BUILDING_TYPS.WORSHIP].helpers[Caesar.CurrentCity.City.helper - 1].title}
                        </div>
                        <div class="image">
                            <img src="${BuildingConstData[BUILDING_TYPS.WORSHIP].helpers[Caesar.CurrentCity.City.helper - 1].image}">
                        </div>
                        <div id="changeChoose">
                            <button class="full-btn full-btn-3x">
                                تغيير المساعد
                            </button>
                        </div> 
                    </div>`;
            desc = ` <div id="helper-desc">
                         ${BuildingConstData[BUILDING_TYPS.WORSHIP].helpers[Caesar.CurrentCity.City.helper - 1].title} :>   ${BuildingConstData[BUILDING_TYPS.WORSHIP].helpers[Caesar.CurrentCity.City.helper - 1].desc}
                    </div>`;
        }


        var content = `<div class="box_content building_worship for_building_box" data-building-type="${Caesar.City.getCity().BuildingType[place]}" data-building-place="${place}"
                                data-building-lvl="${Caesar.City.getCity().BuildingLvl[place]}">
                        <div class="left-content ">
                            ${helper}
                        </div>
                        <div class="right-content ">
                              ${desc}
                        </div>

                    </div>`;

        return content;
    },

    dialogBoxContnet_forblaza: function(place) {

        var city = Caesar.City.getCity();
        if (place === undefined || place === null || place === "") {
            place = Object.keys(city.BuildingType || {}).find(function(buildingPlace) {
                return Number(city.BuildingType[buildingPlace]) === BUILDING_TYPS.HOSPITAL;
            });
        }
        if (place === undefined) {
            console.error("Cannot render plaza infirmary without a plaza building place");
            return;
        }

        var wounded_army;

        Caesar.City.getCityWounded().done(function(data) {
            var content = `     <div class="box_content building_blaza for_building_box " data-building-type="${Caesar.City.getCity().BuildingType[place]}" data-building-place="${place}"
                                            data-building-lvl="${Caesar.City.getCity().BuildingLvl[place]}">
                                        <div class="left-content ">
                                                    <h1> معالجة القوات </h1>
                                                    <p>10% من القوات التي تفقدها في المعركة<br>
                                                        يتم تحويلها تلقائيًا إلى المشفى الموجود في المدينة
                                                        <br>
                                                        يمكنك زيادة نسبة الجنود المصابين من خلال تفعيل نصب الطب 
                                                        أو تمثال الطب لرفع النسبة إلى 60%
                                                        <br>
                                                        تتم المعالجة باستخدام العملات فقط   
                                                    </p>

                                        </div>
                                        <div class="right-content ">
                                            <ol id="wounded_list">

                                                <li>

                                                    <div class="image">
                                                        <img src="images/tech/soldier_1.jpg"/>
                                                    </div>
                                                    <div class="amount">${Caesar.CurrentCity.Wounded.army_a}</div>
                                                    <div class="cure" army_type="army_a"  amount="${Caesar.CurrentCity.Wounded.army_a}">
                                                        <button class="full-btn full-btn-1x ellipsis therapy pull-L">مداواة</button>
                                                        <button class="full-btn full-btn-1x ellipsis fire-wounded pull-R">${Translate.Button.Hero.Dismiss[UserLag.language]}</button>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div class="image">
                                                        <img src="images/tech/soldier_2.jpg"/>
                                                    </div>
                                                    <div class="amount">${getArabicNumbers(Caesar.CurrentCity.Wounded.army_b)}</div>
                                                    <div class="cure" army_type="army_b" amount="${Caesar.CurrentCity.Wounded.army_b}">
                                                        <button class="full-btn full-btn-1x ellipsis therapy pull-L">مداواة</button>
                                                        <button class="full-btn full-btn-1x ellipsis fire-wounded pull-R">${Translate.Button.Hero.Dismiss[UserLag.language]}</button>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div class="image">
                                                        <img src="images/tech/soldier_3.jpg"/>
                                                    </div>
                                                    <div class="amount">${getArabicNumbers(Caesar.CurrentCity.Wounded.army_c)}</div>
                                                    <div class="cure" army_type="army_c" amount="${Caesar.CurrentCity.Wounded.army_c}">
                                                        <button class="full-btn full-btn-1x ellipsis therapy pull-L">مداواة</button>
                                                        <button class="full-btn full-btn-1x ellipsis fire-wounded pull-R">${Translate.Button.Hero.Dismiss[UserLag.language]}</button>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div class="image">
                                                        <img src="images/tech/soldier_4.jpg"/>
                                                    </div>
                                                    <div class="amount">${getArabicNumbers(Caesar.CurrentCity.Wounded.army_d)}</div>
                                                    <div class="cure" army_type="army_d" amount="${Caesar.CurrentCity.Wounded.army_d}">
                                                        <button class="full-btn full-btn-1x ellipsis therapy pull-L">مداواة</button>
                                                        <button class="full-btn full-btn-1x ellipsis fire-wounded pull-R">${Translate.Button.Hero.Dismiss[UserLag.language]}</button>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div class="image">
                                                        <img src="images/tech/soldier_5.jpg"/>
                                                    </div>
                                                    <div class="amount">${getArabicNumbers(Caesar.CurrentCity.Wounded.army_e)}</div>
                                                    <div class="cure"  army_type="army_e" amount="${Caesar.CurrentCity.Wounded.army_e}">
                                                        <button class="full-btn full-btn-1x ellipsis therapy pull-L">مداواة</button>
                                                        <button class="full-btn full-btn-1x ellipsis fire-wounded pull-R">${Translate.Button.Hero.Dismiss[UserLag.language]}</button>
                                                    </div>
                                                </li>
                                                 <li>
                                                    <div class="image">
                                                        <img src="images/tech/soldier_6.jpg"/>
                                                    </div>
                                                    <div class="amount">${getArabicNumbers(Caesar.CurrentCity.Wounded.army_f)}</div>
                                                    <div class="cure" army_type="army_f" amount="${Caesar.CurrentCity.Wounded.army_f}">
                                                        <button class="full-btn full-btn-1x ellipsis therapy pull-L">مداواة</button>
                                                        <button class="full-btn full-btn-1x ellipsis fire-wounded pull-R">${Translate.Button.Hero.Dismiss[UserLag.language]}</button>
                                                    </div>
                                                </li>
                                            </ol>  
                                        </div>
                                    </div>`;

            $(".box_content").replaceWith(content);
        });




    },
    dialogBoxContent_forResidenceArmy: function(place, offset) {
        var city = Caesar.City.getCity();
        if (place === undefined || place === null || place === "") {
            place = Object.keys(city.BuildingType || {}).find(function(buildingPlace) {
                return Number(city.BuildingType[buildingPlace]) === BUILDING_TYPS.HOSPITAL;
            }) || "";
        }
        var garrison = Array.isArray(city.Garrison)
            ? city.Garrison.filter(function(hero) { return hero.isAlly === true; })
            : [];
        var pageSize = 7;
        offset = Number.isFinite(Number(offset)) ? Math.max(0, Math.floor(Number(offset) / pageSize) * pageSize) : 0;
        var pageCount = Math.max(1, Math.ceil(garrison.length / pageSize));
        var currentPage = Math.floor(offset / pageSize);
        var rows = garrison.slice(offset, offset + pageSize).map(function(hero, index) {
            var heroName = escapeHtml(hero.HeroName || hero.name || "");
            var lordName = escapeHtml(hero.LordName || "");
            var status = hero.status || "stationed";
            var statusLabel = status === "returning" ? "في طريق العودة"
                : status === "engaged" ? "مشارك في معركة"
                    : status === "stationed" ? "متمركز"
                        : "غير متاح";
            var troopCount = Number(hero.troop_count) || 0;
            var heroId = Number(hero.id_hero) || 0;
            var avatar = Caesar.BaseData.HeroAvatar[hero.avatar] || "";
            var canRepatriate = status === "stationed" && heroId > 0;

            return `<li class="tr" data-offset="${offset + index}">
                        <div class="td_1 ellipsis" title="${heroName}">
                            <div class="hero-avatar" style="background-image: url(${avatar})"></div>
                            <span>${heroName}</span>
                        </div>
                        <div class="td_2 ellipsis" title="${lordName}">${lordName}</div>
                        <div class="td_3">${getArabicNumbers(troopCount)}</div>
                        <div class="td_4">${statusLabel}</div>
                        <div class="td_5">
                            <button class="full-btn-3x remove-hero-city-garrison"
                                data-hero-name="${heroName}" data-id-hero="${heroId}"
                                ${canRepatriate ? "" : "disabled"}>طرد</button>
                            <button class="full-btn-3x plaza-residence-army-review"
                                data-id-hero="${heroId}">فحص</button>
                        </div>
                    </li>`;
        }).join("");

        if (!rows) {
            rows = '<li class="tr plaza-residence-army-empty"><div class="td_1">لا توجد جيوش متمركزة في هذه المدينة</div></li>';
        }

        var safePlace = escapeHtml(String(place || ""));
        return `<div class="box_content building_residence_army for_building_box"
                    data-building-type="${BUILDING_TYPS.HOSPITAL}"
                    data-building-place="${safePlace}"
                    data-building-lvl="${city.BuildingLvl[place] || 0}">
                    <div class="left-content">
                        <h1>إقامة الجيوش</h1>
                        <p>عرض الأبطال والقوات المتمركزة في المدينة. يمكن إعادة البطل إلى مدينته الأصلية إذا لم يكن مشاركًا في معركة أو في طريق العودة.</p>
                    </div>
                    <div class="right-content">
                        <div class="th">
                            <div class="td_1">البطل</div>
                            <div class="td_2">اللاعب</div>
                            <div class="td_3">القوات</div>
                            <div class="td_4">الحالة</div>
                            <div class="td_5">الإجراء</div>
                        </div>
                        <ol id="plaza-residence-army-list" class="territory-card-list">${rows}</ol>
                        <div class="right-content-footer">
                            <button type="button" class="plaza-residence-army-page plaza-residence-army-nav"
                                data-building-place="${safePlace}" data-offset="${Math.max(0, offset - pageSize)}"
                                aria-label="السابق" title="السابق"
                                ${currentPage === 0 ? "disabled" : ""}><img src="images/btns/left.png" alt=""/></button>
                            <span>${currentPage + 1}/${pageCount}</span>
                            <button type="button" class="plaza-residence-army-page plaza-residence-army-nav"
                                data-building-place="${safePlace}" data-offset="${offset + pageSize}"
                                aria-label="التالي" title="التالي"
                                ${currentPage + 1 >= pageCount ? "disabled" : ""}><img src="images/btns/right.png" alt=""/></button>
                        </div>
                    </div>
                </div>`;
    },
    // content  dialogbox of empty places 
    contentfor_emptyPlace: function() {
        var options = BUILDING_CONSTRUCTION_TYPES.filter(function(type) {
            return BUILDING_SINGLE_INSTANCE_TYPES.indexOf(type) === -1 || cityHasType(type) === false;
        }).map(renderNewBuildingOption).join("");
        var content = `<div class="left-content full building-construction">
                           <ul class="total">${options}</ul>
                       </div>`;
        return content;
    },
    /**/

    dialogBoxContent_forjop: function(building_type, place) {

        city_profile.refresh_city_resources();
        building_type = parseInt(building_type);
        if (building_type === undefined) {
            building_type = 15;
        }

        var content = `<div class="box_content for_city_jop for_building_box " data-building-type="${Caesar.City.getCity().BuildingType[place]}" data-building-place="${place}"
                                            data-building-lvl="${Caesar.City.getCity().BuildingLvl[place]}">
                            <div class="left-content">
                                <table id="job-typs">
                                    <tbody>
                                        <tr>
                                            <td class="${building_type === 16 ? "selected" : ""}" building_type="16" place="farm">
                                                <div class="select-layer">
                                                    <div class="fram">
                                                        <div class="over-text" style="background-image: url(images/building/building18.jpg)">
                                                            <h1 class="stroke"> وظائف الحقل</h1>
                                                            <h2>${getArabicNumbers(Caesar.City.getCity().Jop.food)}</h2>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td class="${building_type === 15 ? "selected" : ""}" building_type="15" place="wood">
                                                <div class="select-layer">
                                                    <div class="fram">
                                                        <div class="over-text" style="background-image: url(images/building/building19.jpg)">
                                                            <h1 class="stroke"> وظائف الغابات</h1>
                                                            <h2>${getArabicNumbers(Caesar.City.getCity().Jop.wood)}</h2>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td class="${building_type === 18 ? "selected" : ""}" building_type="18" place="stone">
                                                <div class="select-layer">
                                                    <div class="fram">
                                                        <div class="over-text" style="background-image: url(images/building/building20.jpg)">
                                                            <h1 class="stroke"> وظائف المحجر</h1>
                                                            <h2>${getArabicNumbers(Caesar.City.getCity().Jop.stone)}</h2>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td class="${building_type === 17 ? "selected" : ""}" building_type="17" place="mine">
                                                <div class="select-layer">
                                                    <div class="fram">
                                                        <div class="over-text" style="background-image: url(images/building/building21.jpg)">
                                                            <h1 class="stroke"> وظائف المناجم</h1>
                                                            <h2>${getArabicNumbers(Caesar.City.getCity().Jop.metal)}</h2>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div class="right-content">
                                <div id="pay-for-jop">
                                    <h1 id="jop-title">
                                        انشاء وظائف ${BuildingConstData[building_type].title} فى المدينة
                                    </h1>
                                    <div id="jop_req_table">
                                        <table class="req_table" border="0">            
                                            <tbody>       
                                                <tr>        
                                                    <td>     
                                                        <img src="images/icons/resource/food.png">
                                                        <div class="amount food">
                                                            ${getArabicNumbers(BuildingConstData[building_type].res_for_jop.food)}
                                                        </div>     
                                                    </td>                
                                                    <td>                 
                                                        <img src="images/icons/resource/metal.png">
                                                        <div class="amount metal">
                                                            ${getArabicNumbers(BuildingConstData[building_type].res_for_jop.metal)}
                                                        </div>    
                                                    </td>            
                                                </tr>       
                                                <tr>          
                                                    <td>          
                                                        <img src="images/icons/resource/wood.png">
                                                        <div class="amount wood">
                                                            ${getArabicNumbers(BuildingConstData[building_type].res_for_jop.wood)}
                                                        </div>     
                                                    </td>  
                                                    <td>         
                                                        <img src="images/icons/resource/stone.png">
                                                        <div class="amount stone">
                                                            ${getArabicNumbers(BuildingConstData[building_type].res_for_jop.stone)}
                                                        </div>    
                                                    </td>      
                                                </tr>           
                                                <tr>            
                                                    <td>           
                                                        <img src="images/icons/resource/coin.png">
                                                        <div class="amount">
                                                            ----
                                                        </div>    
                                                    </td>      
                                                    <td>        
                                                        <img src="images/style/wait.png">    
                                                        <div class="amount time">
                                                            ${changeTimeFormat(BuildingConstData[building_type].res_for_jop.time)}
                                                        </div>  
                                                    </td>     
                                                </tr>     
                                            </tbody>
                                        </table>
                                    </div>
                                    <h1 class="header-2">أقصى عدد للوظائف في المدينة: <span>${getArabicNumbers(Max_of.city_jop(CITY_JOP_REQ[place.toUpperCase()], place))}</span></h1>
                                    <div id="jop-num-input">
                                        <span>
                                            المبلغ المطلوب
                                        </span>
                                        <input  type="text" step="${Max_of.city_jop(CITY_JOP_REQ[place.toUpperCase()], place)}" max="${Max_of.city_jop(CITY_JOP_REQ[place.toUpperCase()], place)}" min="0" class="only_num input numeric pull-L" value="0"/>
                                        <div class="number-arrow-wrapper pull-L">
                                            <label class="number-arrow up"></label>
                                            <label class="number-arrow down"></label>
                                        </div>
                                    </div>
                                </div>
                                <div id="jop_desc">
                                    <p>
                                        يوضّح الجدول المقابل الموارد والمدة المطلوبة لتوظيف عدد محدد من العمال في مرافق الإنتاج.
                                        كلما توفر عدد كافٍ من السكان وزادت الوظائف المتاحة ارتفع إنتاج موارد المدينة.
                                        وإذا قلّ السكان عن عدد الوظائف المتاحة انخفض الإنتاج؛ ويمكنك تعديل نسب التشغيل من القصر.
                                    </p>
                                    <div id="hire-btn">
                                        <button class="full-btn full-btn-2x ">${Translate.Button.Building.CreatJops[UserLag.language]}</button>
                                    </div>
                                    <div id="FIRE-EMPLOYEE">
                                        <button class="full-btn full-btn-3x"> ${Translate.Button.Hero.Dismiss[UserLag.language]}</button>
                                    </div>
                                </div>

                            </div>
                        </div>`;

        return content;
    },
    /**
     * 
     * @param {string} header
     * @param {int} food
     * @param {int} wood
     * @param {int} stone
     * @param {int} metal
     * @param {int} coin
     * @param {text} time
     * @param {text} condtion
     * @returns {String}
     */
    upgradeReqTable: function(header, type, lvl, time, condtion) {
        var right_content = '<div class="right-content ">' +
            '<h1 class="header-1">' +
            header +
            '</h1>' +
            getReqTable(type, lvl) +
            '</div>';
        return right_content;
    },

    isUpgradable: function(type, lvl) {

        var condetions = Caesar.Building.verfiyCondetion(type, lvl);
        for (var ii in condetions) {

            if (!condetions[ii].verfied)
                return false;

        }
        if (Number(lvl) > 29) {

            return false;
        } else if (Caesar.CurrentCity.City.food < this.calResource.food(type, lvl)) {
            return false;
        } else if (Caesar.CurrentCity.City.wood < this.calResource.wood(type, lvl)) {
            return false;
        } else if (Caesar.CurrentCity.City.stone < this.calResource.stone(type, lvl)) {
            return false;
        } else if (Caesar.CurrentCity.City.metal < this.calResource.metal(type, lvl)) {
            return false;
        } else {
            return true;
        }
    },
    calResource: {

        food: function(type, lvl) {

            return lvl < 30 ? BUILDING_JSON_DATA[type]["lvl_req"][lvl]["food"] : "--";
        },
        wood: function(type, lvl) {

            return lvl < 30 ? BUILDING_JSON_DATA[type]["lvl_req"][lvl]["wood"] : "--";
        },
        stone: function(type, lvl) {

            return lvl < 30 ? BUILDING_JSON_DATA[type]["lvl_req"][lvl]["stone"] : "--";
        },
        metal: function(type, lvl) {

            return lvl < 30 ? BUILDING_JSON_DATA[type]["lvl_req"][lvl]["metal"] : "--";
        }
    }

};


/*
 * 
 * @param {number} building_Type
 * @returns {number}
 */
Building.countOf = function(building_Type) {

    building_Type = Number(building_Type);
    var total = 0;

    for (var index in Caesar.City.getCity().BuildingType) {

        if (Number(Caesar.City.getCity().BuildingType[index]) === building_Type &&
            index !== "id_player" &&
            index !== "id_city") {

            total++;

        }

    }
    return total;

};


Building.dialogBoxContent_forstore = function(place) {

    var box_content = `<div class="right-content">
                    <div class="stat-table">
                        <div class="th">
                            <div class="td_1 ellipsis" style="width: 25%;">${Translate.Title.TH.Resource[UserLag.language]}</div>
                            <div class="td_2 ellipsis" style="width: 25%;">${Translate.Title.TH.YouHave[UserLag.language]}</div>
                            <div class="td_3 ellipsis" style="width: 25%;">${Translate.Title.TH.StorageCapacity[UserLag.language]}</div>
                            <div class="td_4 ellipsis" style="width: 25%;">${Translate.Title.TH.StorageRatio[UserLag.language]}</div>
                        </div>
                        <ul>
                            <li class="store-row">
                                <div class="resource-icon">
                                    <img src="images/icons/resource/food.png"/>
                                </div>
                                <div class="resource-qun">
                                    ${Math.floor(Caesar.CurrentCity.City.food)}
                                </div>
                                <div class="stor-cap">
                                    ${Caesar.CurrentCity.City.food_cap}
                                </div>
                                <div class="stor-percent">
                                    <input type="text" class="only_num input numeric pull-L" max="100" step="1"  min="0" value="${Caesar.CurrentCity.Storage.food_storage_ratio}" id="cap-food-input"/>
                                    <div class="number-arrow-wrapper pull-L" >
                                        <label class="number-arrow up"></label>
                                        <label class="number-arrow down"></label>
                                    </div>
                                </div>
                            </li>
                            <li class="store-row">
                                <div class="resource-icon">
                                    <img src="images/icons/resource/wood.png"/>
                                </div>
                                <div class="resource-qun">
                                    ${Math.floor(Caesar.CurrentCity.City.wood)}
                                </div>
                                <div class="stor-cap">
                                    ${Caesar.CurrentCity.City.wood_cap}
                                </div>
                                <div class="stor-percent">
                                    <input type="text" class="only_num input numeric pull-L" max="100" step="1"  min="0" value="${Caesar.CurrentCity.Storage.wood_storage_ratio}" id="cap-wood-input"/>
                                    <div class="number-arrow-wrapper pull-L" >
                                        <label class="number-arrow up"></label>
                                        <label class="number-arrow down"></label>
                                    </div>
                                </div>
                            </li>
                            <li class="store-row">
                                <div class="resource-icon">
                                    <img src="images/icons/resource/stone.png"/>
                                </div>
                                <div class="resource-qun">
                                    ${Math.floor(Caesar.CurrentCity.City.stone)}
                                </div>
                                <div class="stor-cap">
                                    ${Caesar.CurrentCity.City.stone_cap}
                                </div>
                                <div class="stor-percent">
                                    <input type="text" class="only_num input numeric pull-L" max="100" step="1" min="0" value="${Caesar.CurrentCity.Storage.stone_storage_ratio}" id="cap-stone-input"/>
                                    <div class="number-arrow-wrapper pull-L" >
                                        <label class="number-arrow up"></label>
                                        <label class="number-arrow down"></label>
                                    </div>
                                </div>
                            </li>
                            <li class="store-row">
                                <div class="resource-icon">
                                    <img src="images/icons/resource/metal.png"/>
                                </div>
                                <div class="resource-qun">
                                    ${Math.floor(Caesar.CurrentCity.City.metal)}
                                </div>
                                <div class="stor-cap">
                                    ${Caesar.CurrentCity.City.metal_cap}
                                </div>
                                <div class="stor-percent">
                                    <input type="text" class="only_num input numeric pull-L" max="100" step="1" min="0" value="${Caesar.CurrentCity.Storage.metal_storage_ratio}"  id="cap-metal-input"/>
                                    <div class="number-arrow-wrapper pull-L" >
                                        <label class="number-arrow up"></label>
                                        <label class="number-arrow down"></label>
                                    </div>
                                </div>
                            </li>
                           <li class="store-row total-storage">
                                اجمالى  سعة التخزين: ${Caesar.CurrentCity.Storage.total_cap}  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; اجمالى المساحة الفارغة: ${
            Math.floor(Math.max(0, (Caesar.CurrentCity.Storage.total_cap -
                    Math.min(Caesar.CurrentCity.City.food, Caesar.CurrentCity.City.food_cap) -
                    Math.min(Caesar.CurrentCity.City.wood, Caesar.CurrentCity.City.wood_cap) -
                    Math.min(Caesar.CurrentCity.City.stone, Caesar.CurrentCity.City.stone_cap) -
                    Math.min(Caesar.CurrentCity.City.metal, Caesar.CurrentCity.City.metal_cap))))}
                            </li>
                        </ul>
                        
                        <div id="accept-store-new-val">
                            <button class="full-btn full-btn-2x">${Translate.Button.Building.Confirm[UserLag.language]}</button>
                        </div>
                    </div>
                </div>
                `;
    return box_content;
};


Building.BuildingWithMaxLvl = function(type) {

    var max_lvl = 0;

    for (var building in Caesar.City.getCity().BuildingLvl) {

        if (Number(Caesar.City.getCity().BuildingType[building]) === Number(type) &&
            Caesar.City.getCity().BuildingLvl[building] > max_lvl &&
            building !== "id_player" &&
            building !== "id_city") {
            max_lvl = Number(Caesar.City.getCity().BuildingLvl[building]);
        }

    }

    return max_lvl;


};


Caesar.Building.lvlFunc = function(type, lvl, thirdPar, forthPar, fifthPar, sixthPar) {

    lvl = Number(lvl);
    var Building = BuildingConstData[type];
    var func = BuildingConstData[type].func;

    func = func.replace(/\{1\}/g, Building.title);
    func = func.replace(/\{0\}/g, lvl);
    func = func.replace(/\{2\}/g, thirdPar);
    if (forthPar) {
        func = func.replace(/\{3\}/g, forthPar);
    }
    if (fifthPar) {
        func = func.replace(/\{4\}/g, fifthPar);
    }
    if (sixthPar) {
        func = func.replace(/\{5\}/g, sixthPar);
    }


    return `<p>${func}<br></p>`;
};

function upgradeBenefits(type, lvl) {
    var building_type = parseInt(type);
    lvl = Number(lvl);
    switch (type) {
        case 0: // empty place 
            break;
        case BUILDING_TYPS.COTTAGE: // cottage

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, (lvl) * 250)}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, (lvl + 1) * 250)}`;
            break;
        case BUILDING_TYPS.STORE: // stores

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, Caesar.BaseData.Building.UpgradeBinfit[BUILDING_TYPS.STORE][Math.min(lvl - 1 , 29)])}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, Caesar.BaseData.Building.UpgradeBinfit[BUILDING_TYPS.STORE][Math.min(lvl , 29)])}`;
            break;
        case BUILDING_TYPS.BARRACKS: // thaknat

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, lvl * 3 , Math.min(lvl, 10))}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, (lvl + 1) * 3 , Math.min(lvl + 1, 10))}`;
            break;
        case BUILDING_TYPS.STABL: // stabl

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, lvl * 3 , Math.min(lvl, 10))}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, (lvl + 1) * 3 , Math.min(lvl + 1, 10))}`;
            break;
        case BUILDING_TYPS.WORKSHOP: // workshop 

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, lvl * 3 , Math.min(lvl, 10))}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, (lvl + 1) * 3 , Math.min(lvl + 1, 10))}`;
            break;
        case BUILDING_TYPS.THEATER: // theater

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, Math.min(lvl, 10) , (lvl) * 5)}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, Math.min(lvl + 1, 10) , (lvl + 1) * 5)}`;
            break;
        case BUILDING_TYPS.STATION: // station

            var benefit = ` <h1>المستوى الحالى </h1>`;
            var benefit_next = `<h1>المستوى التالى </h1>`;
            break;
        case BUILDING_TYPS.UNIVERSITY: // univeisty

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, lvl * 3, lvl )}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl, (lvl + 1) * 3, lvl + 1 )}`;
            break;
        case BUILDING_TYPS.ACADEMY: // acadmy   

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, lvl * 3, lvl )}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl, (lvl + 1) * 3, lvl + 1 )}`;
            break;
        case BUILDING_TYPS.WORSHIP: //  warship place

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl)}`;
            var benefit_next = `<h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl)}`;
            break;
        case BUILDING_TYPS.HOSPITAL: // hospital

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, Math.min(lvl, 20))}`;
            var benefit_next = `<h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, Math.min(lvl, 20))}`;
            break;
        case BUILDING_TYPS.PALACE: // palace 

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, (lvl * 2 + 3),(lvl > 10 ? 10 : lvl),(lvl * 20000000), (lvl * 2))}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, ((lvl + 1)* 2 + 3),(lvl + 1 > 10 ? 10 : lvl + 1),((lvl + 1) * 20000000), ((lvl + 1) * 2))}`;

            break;
        case 13: // wall

            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, (lvl * 10000), (lvl * 1000000))}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, ((lvl + 1) * 10000), ((lvl + 1) * 1000000))}`;

            break;
        case 14: // market
            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, (lvl * 10000), Math.min(lvl , 10))}`;
            var benefit_next = `<h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, ((lvl + 1)* 10000), Math.min(lvl + 1 , 10))}`;
            break;

        case 15: // wood  الغابات
            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, (lvl * 100) , lvl)}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, ((lvl + 1) * 100), lvl + 1)}`;
            break;

        case 16: // farm  المزارع
            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, (lvl * 100) , lvl)}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, ((lvl + 1) * 100), lvl + 1)}`;
            break;

        case 17: // mine  المناجم
            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, (lvl * 100) , lvl)}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, ((lvl + 1) * 100), lvl + 1)}`;
            break;

        case 18: // stone  المحجر
            var benefit = ` <h1>المستوى الحالى </h1>${Caesar.Building.lvlFunc(type, lvl, (lvl * 100) , lvl)}`;
            var benefit_next = ` <h1>المستوى التالى </h1>${Caesar.Building.lvlFunc(type, lvl + 1, ((lvl + 1) * 100), lvl + 1)}`;
            break;

    }

    benefit_next = lvl < 30 ? benefit_next : `<h1>المستوى التالى </h1>
                            <p>لا يوجد مستوى تالى المستوى الحالى اعلى مستوى للمبنى</p>`;
    return benefit + benefit_next;
}





