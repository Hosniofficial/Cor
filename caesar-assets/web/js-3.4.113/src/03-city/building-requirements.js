const wall_nav_bar = [{
    "txt": "قائمة التحصينات",
    "title": "uni_sub"
}, {
    "txt": "معلومات التحديث",
    "title": "upgrade_req"
}];


var BUILDING_JSON_DATA;


function getUpgradeData(place) {

    var type = parseInt(Caesar.City.getCity().BuildingType[place]);
    var lvl = parseInt(Caesar.City.getCity().BuildingLvl[place]);
    var table = getReqTable(type, lvl);

    switch (type) {
        case 0: // مكان خالى 
            //  dialog box for empty place

            break;

        case 1: // كوخ
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث الى : كوخ مستوى' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green"> كوخ مستوى ' + getArabicNumbers(lvl + 1) + ' يتسع لحوالى ' + getArabicNumbers((lvl) * 250) + ' فرد</h1>' +
                '</div>';
            break;

        case 2: // مخزن
            // dialog box for store 
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث الى : مخزن مستوى' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green"> مخزن مستوى' + getArabicNumbers(lvl + 1) + ' يتسع لحوالى ' + getArabicNumbers(Caesar.BaseData.Building.UpgradeBinfit[BUILDING_TYPS.STORE][Math.min(lvl, 29)]) + ' من الموارد</h1>' +
                '</div>';
            break;

        case 3: // ثكنات
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث إلى: الثكنات مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">الثكنات مستوى ' +
                getArabicNumbers(lvl + 1) +
                ' تسرّع تدريب القوات بنسبة ' + getArabicNumbers(lvl < 7 ? (lvl + 1) * 5 : 30) +
                '% وتتيح جدولة ' + getArabicNumbers(lvl > 9 ? 10 : lvl + 1) +
                ' دفعات تدريب</h1>' +
                '</div>';
            break;

        case 4: // اسطبل
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث إلى: الإسطبل مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">الإسطبل مستوى ' +
                getArabicNumbers(lvl + 1) +
                ' يسرّع تدريب القوات بنسبة ' + getArabicNumbers(lvl < 7 ? (lvl + 1) * 5 : 30) +
                '% ويتيح جدولة ' + getArabicNumbers(lvl > 9 ? 10 : lvl + 1) +
                ' دفعات تدريب</h1>' +
                '</div>';
            break;

        case 5: // ورشة عمل
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث إلى: ورشة العمل مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">ورشة العمل مستوى ' +
                getArabicNumbers(lvl + 1) +
                ' تسرّع التصنيع بنسبة ' + getArabicNumbers(lvl < 7 ? (lvl + 1) * 5 : 30) +
                '% وتتيح جدولة ' + getArabicNumbers(lvl > 9 ? 10 : lvl + 1) +
                ' دفعات صنع</h1>' +
                '</div>';
            break;

        case 6: // مسرح
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث إلى: المسرح مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">المسرح مستوى ' +
                getArabicNumbers(lvl + 1) +
                ' يتيح تجنيد ' +
                getArabicNumbers(lvl > 14 ? 15 : lvl + 1) +
                ' أبطال من مستوى 1 إلى ' + getArabicNumbers((lvl + 1) * 5) + ' كل ' + getArabicNumbers(lvl > 8 ? 12 : 84 - (lvl * 12)) + ' دقيقة</h1>' +
                '</div>';
            break;


        case 7: // مركز
            var info = `<div class="upgrade-info">
                            <div class="header-1">
                                <h1>تحديث إلى: المركز مستوى ${getArabicNumbers(lvl + 1)}</h1>
                            </div>
                            <h1 class="header-2 green">المركز مستوى ${getArabicNumbers(lvl + 1)} يدعم خطوط الإمداد والتبادل بين مدنك حتى ${getArabicNumbers((lvl + 1) * 10000)} مورد</h1>
                        </div>`;
            break;

        case 8: // جامعة
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث الى :  الجامعة مستوى' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">الجامعة مستوى ' +
                getArabicNumbers(lvl + 1) +
                ' تقلل المدة الدراسية  بمقدار' +
                getArabicNumbers(lvl > 20 ? 60 : (lvl + 1) * 3) + '% وهذا  المستوى للجامعة يتيح لك دراسة التكنولوجيا المتاحة حتى مستوى ' +
                getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>';
            break;

        case 9: // اكاديمية
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث إلى: الأكاديمية مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">الأكاديمية مستوى ' +
                getArabicNumbers(lvl + 1) +
                ' تقلل مدة الدراسة بنسبة ' +
                getArabicNumbers(lvl > 20 ? 60 : (lvl + 1) * 3) + '%، وتتيح دراسة التقنيات العسكرية حتى المستوى ' +
                getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>';
            break;


        case 10: //دار مساعدة 
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث الى :  دار المساعدة مستوى' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">دار المساعدة  مستوى ' + getArabicNumbers(lvl + 1) +
                '  يزيد نسبة السكان بنسبة ' + getArabicNumbers((lvl + 1) * 2) +
                '% او يسرع من تدريب القوات بنسبة ' + getArabicNumbers((lvl + 1) * 2) +
                '% او يزيد من سرعة البناء  بنسبة ' + getArabicNumbers((lvl + 1) * 2) + '% حسب اختيار المساعد</h1>' +
                '</div>';
            break;



        case 11: // البلازا
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث الى :  البلازا  مستوى' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">البلازا مستوى ' + getArabicNumbers(lvl + 1) + ' يمكنها ارسال حتى ' + getArabicNumbers(lvl > 10 ? 10 : lvl + 1) + ' ابطال خارج المدينة</h1>' +
                '</div>';
            break;


        case 12: // القصر
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث إلى: القصر مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">القصر مستوى ' + getArabicNumbers(lvl + 1) + ' يزيد سعة السسترس، وعدد البراري المملوكة، وسرعة البناء</h1>' +
                '</div>';
            break;


        case 13: // السور
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث الى : السور مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">السور مستوى ' + getArabicNumbers(lvl + 1) +
                ' يمتلك مساحة ' + getArabicNumbers((lvl + 1) * 100000) + ' لبناء الدفاعات  ويتحمل ايضاً ' + getArabicNumbers((lvl) * (lvl + 1) * 100000) + '</h1>' +
                '</div>';

            break;


        case 14: // السوق
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث إلى: السوق مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">السوق مستوى ' + getArabicNumbers(lvl + 1) +
                ' يستطيع إرسال ' + getArabicNumbers(Math.min(lvl + 1, 10)) + ' إرساليات ويدير حتى ' + getArabicNumbers((lvl + 1) * 10000) + ' من المعاملات</h1>' +
                '</div>';

            break;


        case 15: // الغابات
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث إلى: الورشة مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">الورشة مستوى ' + getArabicNumbers(lvl + 1) +
                ' تتيح توظيف ' + getArabicNumbers((lvl + 1) * 100) + ' عاملًا في الطلب وتقلل الزمن بمقدار ' + getArabicNumbers(lvl + 1) + ' ثانية</h1>' +
                '</div>';

            break;


        case 16: // الحقل
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث إلى: الحقل مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">الحقل مستوى ' + getArabicNumbers(lvl + 1) +
                ' يتيح توظيف ' + getArabicNumbers((lvl + 1) * 100) + ' عاملًا في الطلب ويقلل الزمن بمقدار ' + getArabicNumbers(lvl + 1) + ' ثانية</h1>' +
                '</div>';

            break;


        case 17: // المنجم
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث إلى: المنجم مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">المنجم مستوى ' + getArabicNumbers(lvl + 1) +
                ' يتيح توظيف ' + getArabicNumbers((lvl + 1) * 100) + ' عاملًا في الطلب ويقلل الزمن بمقدار ' + getArabicNumbers(lvl + 1) + ' ثانية</h1>' +
                '</div>';

            break;


        case 18: // المحجر
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>تحديث إلى: المحجر مستوى ' + getArabicNumbers(lvl + 1) + '</h1>' +
                '</div>' +
                '<h1 class="header-2 green">المحجر مستوى ' + getArabicNumbers(lvl + 1) +
                ' يتيح توظيف ' + getArabicNumbers((lvl + 1) * 100) + ' عاملًا في الطلب ويقلل الزمن بمقدار ' + getArabicNumbers(lvl + 1) + ' ثانية</h1>' +
                '</div>';


            break;
        case 19: // الميناء
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>الميناء مبنى رمزي غير قابل للتطوير</h1>' +
                '</div>' +
                '<h1 class="header-2 green">لا توجد وظائف أو معارك بحرية مفعلة</h1>' +
                '</div>';

            break;
        case 20: // المنارة
            var info = '<div class="upgrade-info">' +
                '<div class="header-1">' +
                '<h1>المنارة مبنى رمزي غير قابل للتطوير</h1>' +
                '</div>' +
                '<h1 class="header-2 green">لا توجد وظائف أو معارك بحرية مفعلة</h1>' +
                '</div>';

            break;
    }

    info = lvl < 30 ? info : `<div class="upgrade-info">
                                    <div class="header-1">
                                        <h1>تحديث الى : ------</h1>
                                    </div>
                                    <h1 class="header-2 green"> لقد وصل المبنى الى اعلى مستوى ممكن لا يمكنك تطويرة الى مستوى اعلى</h1>
                                </div>`;
    return '<div class="upgrade_req_tooltip">' + info + table + '</div>';
}

function getReqTable(type, lvl) {

    var LvlReq = Caesar.Building.BuildingData[type].lvlRequirment[Math.min(lvl, 29)];
    var wood = lvl < 30 ? LvlReq.wood : "---";
    var food = lvl < 30 ? LvlReq.food : "---";
    var stone = lvl < 30 ? LvlReq.stone : "---";
    var metal = lvl < 30 ? LvlReq.metal : "---";
    var coin = lvl < 30 ? LvlReq.coin : "---";
    var condetions = Caesar.Building.verfiyCondetion(type, lvl);
    var time = lvl < 30 ? LvlReq.time : "---";

    var all_con = "";
    var enough = "";

    for (var ii in condetions) {
        enough = "";
        if (condetions[ii].verfied)
            enough = "enough";
        else
            enough = "not-enough";

        all_con += `<li class="${enough}">` + condetions[ii].Txt + "</li>";
    }

    all_con = lvl < 30 ? all_con : `<li class="not-enough">-------</li>`;

    var table = `<div class="req_table_container">
                     <table class="req_table" border="0">   
                        <thead>      
                            <tr>     
                                <td colspan="2" style="direction: rtl">             
                                    <ol>               
                                        ${all_con}
                                    </ol>  
                                </td>    
                            </tr>   
                        </thead>   
                        <tbody>      
                            <tr>     
                                <td>   
                                    <img src="images/icons/resource/food.png">
                                    <div class="amount ${Caesar.CurrentCity.City.food < Number(food) ? "not_enough" : ""}">         
                                           ${food}
                                    </div>      
                                </td>        
                                <td>          
                                    <img src="images/icons/resource/metal.png">
                                    <div class="amount ${Caesar.CurrentCity.City.metal < Number(metal) ? "not_enough" : ""}">           
                                           ${metal}
                                    </div>       
                                </td>       
                            </tr>  
                            <tr>       
                                <td>      
                                    <img src="images/icons/resource/wood.png">
                                    <div class="amount ${Caesar.CurrentCity.City.wood < Number(wood) ? "not_enough" : ""}">               
                                          ${ wood}
                                    </div>       
                                </td>
                                <td>            
                                    <img src="images/icons/resource/stone.png">
                                    <div class="amount ${Caesar.CurrentCity.City.stone < Number(stone) ? "not_enough" : ""}">           
                                           ${stone}
                                    </div>          
                                </td> 
                            </tr>     
                            <tr>      
                                <td>   
                                    <img src="images/icons/resource/coin.png">
                                    <div class="amount ${Caesar.CurrentCity.City.coin < Number(coin) ? "not_enough" : ""}">             
                                           ${coin}
                                    </div>      
                                </td>     
                                <td>    
                                    <img src="images/style/wait.png">       
                                    <div class="amount">        
                                           ${changeTimeFormat(time)}
                                    </div>   
                                </td>      
                            </tr> 
                        </tbody>
                    </table>
                </div>`;
    return table;
}



function cityHasType(building_type) {
    for (var building in Caesar.City.getCity().BuildingType) {
        if (Number(Caesar.City.getCity().BuildingType[building]) === building_type && building !== "id_city" && building !== "id_player") {
            return building;
        }

    }
    return false;
}

var BUILDING_CONSTRUCTION_TYPES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 14];
var BUILDING_SINGLE_INSTANCE_TYPES = [6, 7, 8, 9, 10, 11, 14];

function getNewBuildingAvailability(type) {
    var buildingData = Caesar.Building && Caesar.Building.BuildingData;
    var definition = buildingData && buildingData[type];
    var requirement = definition && definition.lvlRequirment && definition.lvlRequirment[0];
    var city = Caesar.CurrentCity && Caesar.CurrentCity.City;
    var result = {
        ready: Boolean(requirement && city),
        requirement: requirement || null,
        blockers: []
    };

    if (!requirement || !city) {
        result.blockers.push("تعذر تحميل متطلبات البناء");
        return result;
    }

    Caesar.Building.verfiyCondetion(Number(type), 0).forEach(function(condition) {
        if (!condition.verfied) {
            result.ready = false;
            result.blockers.push(condition.Txt);
        }
    });

    var resourceLabels = {
        food: "الغذاء",
        wood: "الخشب",
        stone: "الحجر",
        metal: "الحديد",
        coin: "السسترس"
    };
    Object.keys(resourceLabels).forEach(function(resource) {
        var amount = Number(requirement[resource]) || 0;
        var met = Number(city[resource]) >= amount;
        if (!met) {
            result.ready = false;
            result.blockers.push(`تحتاج ${resourceLabels[resource]} ${getArabicNumbers(amount)}`);
        }
    });

    if (BUILDING_SINGLE_INSTANCE_TYPES.indexOf(Number(type)) !== -1 && cityHasType(Number(type)) !== false) {
        result.ready = false;
        result.blockers.push(`لا يمكن بناء أكثر من ${BuildingConstData[Number(type)].title} واحد في المدينة`);
    }

    return result;
}

function renderNewBuildingOption(type) {
    var buildingData = Caesar.Building && Caesar.Building.BuildingData;
    var definition = buildingData && buildingData[type];
    var title = BuildingConstData[type].title;
    var image = definition && definition.image
        ? definition.image
        : `images/building/building${type < 10 ? "0" + type : type}.jpg`;
    var availability = getNewBuildingAvailability(type);
    var action = availability.ready
        ? `<button type="button" class="full-btn full-btn-2x construct_building" data-building="${type}">${Translate.Button.Building.Erect[UserLag.language]}</button>`
        : "";

    return `<li class="building-option" data-building-option="${type}" tabindex="0">
                <img src="${escapeHtml(image)}" class="big-img" alt="">
                <div class="txt-inside-box"><h2>${escapeHtml(title)}</h2></div>
                ${action}
                ${renderNewBuildingRequirementTooltip(type)}
            </li>`;
}

function renderNewBuildingRequirementTooltip(type) {
    var availability = getNewBuildingAvailability(type);
    var title = BuildingConstData[type].title;
    if (!availability.requirement) {
        return `<div class="upgrade_req_tooltip building-construction-tooltip" role="tooltip">
                    <div class="upgrade-info">
                        <div class="header-1"><h1>إنشاء ${escapeHtml(title)} مستوى 1</h1></div>
                        <h1 class="header-2 green">تعذر تحميل متطلبات البناء.</h1>
                    </div>
                </div>`;
    }

    return `<div class="upgrade_req_tooltip building-construction-tooltip" role="tooltip">
                <div class="upgrade-info">
                    <div class="header-1"><h1>إنشاء ${escapeHtml(title)} مستوى 1</h1></div>
                    <h1 class="header-2 green">متطلبات إنشاء المبنى</h1>
                </div>
                ${getReqTable(Number(type), 0)}
            </div>`;
}


// get content acording to  building type

function getContentForBuilding(place) {

    var type = parseInt(Caesar.City.getCity().BuildingType[place]);
    var lvl = parseInt(Caesar.City.getCity().BuildingLvl[place]);

    switch (type) {
        case 0: // مكان خالى 
            //  dialog box for empty place
            var content = `<div class="box_content empty_place for_building_box" data-building-type="${type}" data-building-place="${place}" data-building-lvl="${lvl}">
                                ${Building.contentfor_emptyPlace()}
                            </div>`;
            $(".box_content").replaceWith(content);
            break;

        case BUILDING_TYPS.COTTAGE: // كوخ
            // dialog box for coach
            var left_content = `<div class="left-content ">${upgradeBenefits(type, Caesar.City.getCity().BuildingLvl[place])}</div>`;


            var right_content = Building.upgradeReqTable(`يتطلب التحديث الى المستوى ${getArabicNumbers(lvl)}`, 1, lvl, changeTimeFormat(BUILDING_JSON_DATA[type].time_req[lvl]), `الكوخ مستوى ${getArabicNumbers(lvl)}`);

            var content = `<div class="box_content building_cottage for_building_box"
                                data-building-type="${type}" data-building-place="${place}"
                                data-building-lvl="${lvl}">` + left_content + right_content + '</div>';
            $(".box_content").replaceWith(content);

            break;

        case BUILDING_TYPS.STORE: // مخزن
            // dialog box for store 
            var left_content = `<div class="left-content ">${upgradeBenefits(type, Caesar.City.getCity().BuildingLvl[place])}</div>`;

            var right_content = Building.dialogBoxContent_forstore(place);

            var content = `<div class="box_content building_store for_building_box"
                                data-building-type="${type}" data-building-place="${place}"
                                data-building-lvl="${lvl}">` + left_content + right_content + '</div>';

            $(".box_content").replaceWith(content);
            break;

        case BUILDING_TYPS.BARRACKS: // ثكنات
            var thknat_army = [{
                type: "army_a",
                amount: Caesar.CurrentCity.City.army_a,
                image: "images/tech/soldier01.jpg",
                title: "مشاة",
                ar_title: "مشاة",
                en_title: "Hastatus(i)"
            }, {
                type: "army_d",
                amount: Caesar.CurrentCity.City.army_d,
                image: "images/tech/soldier04.jpg",
                title: "رماة",
                ar_title: "رماة",
                en_title: "Segittarius(i)"
            }, {
                type: "army_c",
                amount: Caesar.CurrentCity.City.army_c,
                image: "images/tech/soldier03.jpg",
                title: "مدرعين",
                ar_title: "مدرعين",
                en_title: "Principes"
            }];
            var content = Building.dialogBoxContent_forMili(thknat_army, place);
            $(".box_content").replaceWith(content);
            Building.militrayProduction.left(place);
            $("#dialg_box .mili_building .middle-content .sol-2-build").first().trigger("click");
            var max_count = 0;
            var index = 0;

            for (var obj in Caesar.City.getCity().BuildingType) {
                if (obj !== "id_player" && obj !== "id_city" && Number(Caesar.City.getCity().BuildingType[obj]) === BUILDING_TYPS.BARRACKS) {
                    if (obj === place) {
                        index = max_count;
                    }
                    max_count++;

                }
            }

            var right_nav = `<div class="right-nav" data-current-index="${index}" data-building-type="${type}">
                                <div class="wrapper flex">
                                    <div class="nav-building">
                                        <button class="GO_L_1" id="go-building-left"></button>
                                    </div>
                                    <div class="nav-building">
                                        ${max_count}/${index + 1}
                                    </div>
                                    <div class="nav-building">
                                        <button class="GO_R_1"  id="go-building-right"></button>
                                    </div>
                                </div>
                            </div>`;

            $(".right-nav").replaceWith(right_nav);


            break;

        case BUILDING_TYPS.STABL: // اسطبل
            var stabl_army = [{
                type: "spies",
                amount: Caesar.CurrentCity.City.spies,
                image: "images/items/item027.jpg",
                title: "الجواسيس",
                ar_title: "الجواسيس",
                en_title: "Speculatores(i)"
            }, {
                type: "army_b",
                amount: Caesar.CurrentCity.City.army_b,
                image: "images/tech/soldier02.jpg",
                title: "فرسان",
                ar_title: "فرسان",
                en_title: "Equites"
            }];
            var content = Building.dialogBoxContent_forMili(stabl_army, place);
            $(".box_content").replaceWith(content);
            Building.militrayProduction.left(place);
            $("#dialg_box .mili_building .middle-content .sol-2-build").first().trigger("click");
            var max_count = 0;
            var index = 0;

            for (var obj in Caesar.City.getCity().BuildingType) {
                if (obj !== "id_player" && obj !== "id_city" && Number(Caesar.City.getCity().BuildingType[obj]) === BUILDING_TYPS.STABL) {
                    if (obj === place) {
                        index = max_count;
                    }
                    max_count++;

                }
            }

            var right_nav = `<div class="right-nav" data-current-index="${index}" data-building-type="${type}">
                                <div class="wrapper flex">
                                    <div class="nav-building">
                                        <button class="GO_L_1" id="go-building-left"></button>
                                    </div>
                                    <div class="nav-building">
                                        ${max_count}/${index + 1}
                                    </div>
                                    <div class="nav-building">
                                        <button class="GO_R_1"  id="go-building-right"></button>
                                    </div>
                                </div>
                            </div>`;

            $(".right-nav").replaceWith(right_nav);
            break;

        case BUILDING_TYPS.WORKSHOP: // ورشة عمل
            var workshop_army = [{
                type: "army_e",
                amount: Caesar.CurrentCity.City.army_e,
                image: "images/tech/soldier05.jpg",
                title: "مقاليع",
                ar_title: "مقاليع",
                en_title: "Ballistae"
            }, {
                type: "army_f",
                amount: Caesar.CurrentCity.City.army_f,
                image: "images/tech/soldier06.jpg",
                title: "منجنيق",
                ar_title: "منجنيق",
                en_title: "Onagers"
            }];
            var content = Building.dialogBoxContent_forMili(workshop_army, place);
            $(".box_content").replaceWith(content);
            Building.militrayProduction.left(place);
            $("#dialg_box .mili_building .middle-content .sol-2-build").first().trigger("click");

            var max_count = 0;
            var index = 0;

            for (var obj in Caesar.City.getCity().BuildingType) {
                if (obj !== "id_player" && obj !== "id_city" && Number(Caesar.City.getCity().BuildingType[obj]) === BUILDING_TYPS.WORKSHOP) {
                    if (obj === place) {
                        index = max_count;
                    }
                    max_count++;

                }
            }

            var right_nav = `<div class="right-nav" data-current-index="${index}" data-building-type="${type}">
                                <div class="wrapper flex">   
                                    <div class="nav-building">
                                        <button class="GO_L_1" id="go-building-left"></button>
                                    </div>
                                    <div class="nav-building">
                                        ${max_count}/${index + 1}
                                    </div>
                                    <div class="nav-building">
                                        <button class="GO_R_1" id="go-building-right"></button>
                                    </div>
                                </div>
                            </div>`;

            $(".right-nav").replaceWith(right_nav);

            break;

        case BUILDING_TYPS.THEATER: // مسرح

            var all_heros = "";
            var left_content = "";
            Caesar.Building.Theater.RefreshTheaterListView(place);

            Caesar.City.getCityHeroTheater().done(function() {
                Caesar.Building.Theater.RefreshTheaterListView(place);
            });
            break;


        case BUILDING_TYPS.STATION: // مركز
            $(".box_content").replaceWith(TradeCenter.TradeListContent(TradeCenter.currentList));
            waitCursor();
            TradeCenter.getTradeList(0).done(function() {
                $(".box_content").replaceWith(TradeCenter.TradeListContent(TradeCenter.currentList));
                unwaitCursor();
            });
            break;

        case BUILDING_TYPS.UNIVERSITY: // جامعة

            city_profile.refresh_city_resources();
            var content = Building.dialogBoxContent_forUni(type, lvl, place);
            $(".box_content").replaceWith(content);

            break;

        case BUILDING_TYPS.ACADEMY: // اكاديمية

            city_profile.refresh_city_resources();
            var content = Building.dialogBoxContent_for_acad(type, lvl, place);
            $(".box_content").replaceWith(content);
            break;


        case BUILDING_TYPS.WORSHIP: //دار مساعدة 
            // var left_content = `<div class="left-content ">${upgradeBenefits(type ,Caesar.City.getCity().BuildingLvl[place] )}</div>`;


            // var right_content = building.upgradeReqTable(`يتطلب التحديث الى المستوى ${getArabicNumbers(lvl+1)}`  ,10 , Caesar.City.getCity().BuildingLvl[place],"20د",`دار المساعدة مستوى ${getArabicNumbers(lvl)}`);

            // return '<div class="box_content building_cottage">' + left_content + right_content + '</div>';
            var content = Building.dialogBoxContnet_forworship(place);
            $(".box_content").replaceWith(content);
            break;



        case BUILDING_TYPS.HOSPITAL: // البلازا
            Caesar.City.getCityGarrison().done(function() {
                $(".box_content").replaceWith(Building.dialogBoxContent_forResidenceArmy(place));
            }).fail(function(jqXHR) {
                console.error("Failed to load plaza stationed armies", jqXHR.status, jqXHR.statusText);
                alert_box.failMessage("تعذر تحميل الجيوش المتمركزة");
            });

            break;
        case BUILDING_TYPS.PALACE: // palace 

            var content = Building.dialogBoxContent_forpalace();
            $(".box_content").replaceWith(content);

            break;

        case 13: // wall

            var wall_army = [{
                type: "wall_a",
                amount: Caesar.CurrentCity.City.wall_a,
                image: "images/tech/defense01.jpg",
                ar_title: "كمائن"
            }, {
                type: "wall_b",
                amount: Caesar.CurrentCity.City.wall_b,
                image: "images/tech/defense02.jpg",
                ar_title: "ابراج"
            }, {
                type: "wall_c",
                amount: Caesar.CurrentCity.City.wall_c,
                image: "images/tech/defense03.jpg",
                ar_title: "احجار"
            }];
            var content = Building.dialogBoxContent_forMili(wall_army, place);
            $(".box_content").replaceWith(content);
            Building.militrayProduction.left(place);
            $("#dialg_box .mili_building .middle-content .sol-2-build").first().trigger("click");

            break;

        case BUILDING_TYPS.MARKET: // market 

            var content = Market.dialogBoxContent();
            $(".box_content").replaceWith(content);
            Market.innerNav_myOffers();
            Market.innerNav_TradingStatus();
            Market.dealsList("food");

            break;
        case 15: // wood 

            var content = Building.dialogBoxContent_forjop(type, place);
            $(".box_content").replaceWith(content);
            break;

        case 16: // farm 

            var content = Building.dialogBoxContent_forjop(type, place);
            $(".box_content").replaceWith(content);
            break;
        case 17: // mine 

            var content = Building.dialogBoxContent_forjop(type, place);
            $(".box_content").replaceWith(content);
            break;
        case 18: // stone 

            var content = Building.dialogBoxContent_forjop(type, place);
            $(".box_content").replaceWith(content);
            break;
        case 19: // sea port 
            var content = '<div class="box_content coming-soon-building">' +
                '<div class="text">مبنى رمزي؛ لا توجد وظائف بحرية مفعلة</div></div>';
            $(".box_content").replaceWith(content);
            break;
        case 20: // lighthouse 
            var content = '<div class="box_content coming-soon-building">' +
                '<div class="text">مبنى رمزي؛ لا توجد وظائف بحرية مفعلة</div></div>';
            $(".box_content").replaceWith(content);
            break;
    }
}

