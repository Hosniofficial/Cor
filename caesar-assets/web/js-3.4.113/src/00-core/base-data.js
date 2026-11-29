Caesar.BaseData.Promotion = [{
        Title: "مواطن"
    },
    {
        Title: "عريف"
    },
    {
        Title: "رقيب"
    },
    {
        Title: "قسطور"
    },
    {
        Title: "قسطور اعلى"
    },
    {
        Title: "نائب"
    },
    {
        Title: "قاضى"
    },
    {
        Title: "موفد"
    },
    {
        Title: "ديكتاتور"
    },
    {
        Title: "قائد الفيلق الخامس"
    },
    {
        Title: "قائد الفيلق الرابع"
    },
    {
        Title: "قائد الفيلق الثالث"
    },
    {
        Title: "قائد الفيلق الثانى"
    },
    {
        Title: "قائد الفيلق الاول"
    },
    {
        Title: "لواء"
    },
    {
        Title: "فريق"
    },
    {
        Title: "فريق درجة 1"
    },
    {
        Title: "فريق درجة 2"
    },
    {
        Title: "فريق درجة 3"
    },
    {
        Title: "مارشال"
    },
    {
        Title: "رقيب درجة 9"
    },
    {
        Title: "رقيب درجة 8"
    },
    {
        Title: "رقيب درجة 7"
    },
    {
        Title: "رقيب درجة 6"
    },
    {
        Title: "رقيب درجة 5"
    },
    {
        Title: "رقيب درجة 4"
    },
    {
        Title: "رقيب درجة 3"
    },
    {
        Title: "رقيب درجة 2"
    },
    {
        Title: "رقيب درجة 1"
    },
    {
        Title: "قيصر"
    }
];

function getPromotionTitle(porm) {
    if (porm === null || porm === undefined || porm === "") {
        return "غير متاح";
    }

    var promotionIndex = Number(porm);
    var promotions = Caesar.BaseData.Promotion;
    if (!Number.isInteger(promotionIndex)
        || !Array.isArray(promotions)
        || !promotions[promotionIndex]
        || typeof promotions[promotionIndex].Title !== "string") {
        return "غير متاح";
    }

    return promotions[promotionIndex].Title;
}


Caesar.BaseData.Building = {};


Caesar.BaseData.HeroAvatar = [
    "images/hero/faceA1.jpg",
    "images/hero/faceA2.jpg",
    "images/hero/faceA3.jpg",
    "images/hero/faceA4.jpg",
    "images/hero/faceA5.jpg",
    "images/hero/faceA6.jpg",
    "images/hero/faceA7.jpg",
    "images/hero/faceA8.jpg",
    "images/hero/faceA9.jpg",
    "images/hero/faceA10.jpg",
    "images/hero/faceB1.jpg",
    "images/hero/faceB2.jpg",
    "images/hero/faceB3.jpg",
    "images/hero/faceB4.jpg",
    "images/hero/faceB5.jpg",
    "images/hero/faceB6.jpg",
    "images/hero/faceB7.jpg",
    "images/hero/faceB8.jpg",
    "images/hero/faceB9.jpg",
    "images/hero/faceB9.jpg"
];


const BUILDING_TYPS = {
    SPACE: 0, // 
    COTTAGE: 1, //
    STORE: 2, //
    BARRACKS: 3, //
    STABL: 4, //
    WORKSHOP: 5, //
    THEATER: 6, //
    STATION: 7, //
    UNIVERSITY: 8, //
    ACADEMY: 9, //
    WORSHIP: 10, //
    HOSPITAL: 11, //
    PALACE: 12, //
    WALL: 13, //
    MARKET: 14, //
    WOOD: 15, //
    FARM: 16, //
    MINE: 17, //
    STONE: 18, //
    SEAPORT: 19, //
    LIGHTHOUSE: 20 //
};

Caesar.BaseData.Items = {};



$(document).on("PlayerReady", "html", function() {


    $.ajax({
        url: `${API_URL}/js${Caesar.Config.JsVersion}/json/ItemLang/${Caesar.Config.UserLang}.json`,
        success: function(Items, textStatus, jqXHR) {
            $.ajax({
                url: API_URL + "/js" + Caesar.Config.JsVersion + "/json/itemBase.json",
                success: function(ItemBase, textStatus, jqXHR) {
                    $.ajax({
                        url: `${API_URL}/api/AItem/getAllItemPrice`,
                        data: {
                            token: Caesar.Config.AuthToken,
                            server: Caesar.Config.idServer
                        },
                        success: function(ItemPrize, textStatus, jqXHR) {
                            if (!Caesar.LBase.isJson(ItemPrize))
                                return Caesar.LBase.Error(ItemPrize);
                            var ItemArr = JSON.parse(ItemPrize);

                            for (var itemKey in Items) {
                                if (!Object.prototype.hasOwnProperty.call(Items, itemKey)) continue;
                                var baseEntry = ItemBase && ItemBase[itemKey];
                                if (baseEntry) {
                                    if (!Items[itemKey].image && baseEntry.image)
                                        Items[itemKey].image = baseEntry.image;
                                    if (!Items[itemKey].Texture2D && baseEntry.Texture2D)
                                        Items[itemKey].Texture2D = baseEntry.Texture2D;
                                    if (!Items[itemKey].use && baseEntry.use)
                                        Items[itemKey].use = baseEntry.use;
                                    if (!Items[itemKey].Key && baseEntry.Key)
                                        Items[itemKey].Key = baseEntry.Key;
                                }
                            }

                            var adminTabToMatrialTable = {
                                main: "matrial_main",
                                speed_up: "matrial_acce",
                                production: "matrial_product",
                                chest: "matrial_box",
                                luxury: "matrial_luxury",
                                event_zone: "matrial_flags"
                            };

                            for (var iii in ItemArr) {
                                var priceRow = ItemArr[iii];
                                if (priceRow && Items[priceRow.id_item]) {
                                    Items[priceRow.id_item].gold = priceRow.gold;
                                    if (priceRow.prizeLimit !== undefined)
                                        Items[priceRow.id_item].prizeLimit = priceRow.prizeLimit;
                                    var mappedTable = adminTabToMatrialTable[priceRow.tab] || priceRow.tab;
                                    if (!Items[priceRow.id_item].table && mappedTable)
                                        Items[priceRow.id_item].table = mappedTable;
                                    if (!Items[priceRow.id_item].db_tab && mappedTable)
                                        Items[priceRow.id_item].db_tab = mappedTable;
                                }
                            }

                            Caesar.BaseData.Items = Items;
                            Player_profile.refreshMatrialBox();

                            Caesar.Item.useItemFunc();
                            Caesar.Item.useItemBoxFunc();
                            Caesar.Item.useArmyBackFunc();
                        }
                    });


                }
            });

        }
    });


});

Caesar.BaseData.HeroToCity = {
    "0": 0,
    "1": "army_a",
    "2": "army_b",
    "3": "army_c",
    "4": "army_d",
    "5": "army_e",
    "6": "army_f"
};

Caesar.BaseData.ArmyPower = {
    0: {
        "attack": 0,
        "def": 0,
        "vit": 0,
        "dam": 0,
        "break": 0,
        "anti_break": 0,
        "strike": 0,
        "immunity": 0,
        "res_cap": 0
    },
    "army_a": {
        "attack": 8,
        "def": 8,
        "vit": 60,
        "dam": 3,
        "break": 1,
        "anti_break": 1,
        "strike": 3,
        "immunity": 1,
        "res_cap": 100
    },
    "army_b": {
        "attack": 30,
        "def": 20,
        "vit": 250,
        "dam": 35,
        "break": 5,
        "anti_break": 2,
        "strike": 2,
        "immunity": 2,
        "res_cap": 200
    },
    "army_c": {
        "attack": 25,
        "def": 30,
        "vit": 400,
        "dam": 40,
        "break": 10,
        "anti_break": 10,
        "strike": 10,
        "immunity": 10,
        "res_cap": 220
    },
    "army_d": {
        "attack": 9,
        "def": 5,
        "vit": 45,
        "dam": 3,
        "break": 1,
        "anti_break": 1,
        "strike": 4,
        "immunity": 1,
        "res_cap": 75
    },
    "army_e": {
        "attack": 19,
        "def": 25,
        "vit": 100,
        "dam": 19,
        "break": 2,
        "anti_break": 2,
        "strike": 12,
        "immunity": 2,
        "res_cap": 35
    },
    "army_f": {
        "attack": 40,
        "def": 20,
        "vit": 600,
        "dam": 70,
        "break": 12,
        "anti_break": 10,
        "strike": 10,
        "immunity": 10,
        "res_cap": 75
    },
    "spies": {
        "attack": 0,
        "def": 0,
        "vit": 0,
        "dam": 0,
        "break": 0,
        "anti_break": 0,
        "strike": 0,
        "immunity": 0,
        "res_cap": 75
    },
    "wall_a": {
        "attack": 20,
        "def": 10,
        "vit": 300,
        "dam": 10,
        "break": 5,
        "anti_break": 4,
        "strike": 15,
        "immunity": 5,
        "res_cap": 75
    },
    "wall_b": {
        "attack": 19,
        "def": 25,
        "vit": 400,
        "dam": 35,
        "break": 5,
        "anti_break": 4,
        "strike": 15,
        "immunity": 5,
        "res_cap": 75
    },
    "wall_c": {
        "attack": 40,
        "def": 20,
        "vit": 600,
        "dam": 70,
        "break": 5,
        "anti_break": 4,
        "strike": 15,
        "immunity": 5,
        "res_cap": 75
    }
};

Caesar.BaseData.Army = {
    "0": {
        food: 0,
        wood: 0,
        stone: 0,
        metal: 0,
        coin: 0,
        people: 0,
        time: 0,
        condetion: [

        ],
        ar_title: "جواسيس",
        image: "images/tech/no_army.png",
        desc: `أسرع الوحدات الخفيفة؛ يُنصح بعدم المبالغة في إرسالها إلا عند الحاجة.`,
        vit: 0,
        attack: 0,
        defence: 0,
        damage: 0,
        "break": 0,
        anti_break: 0,
        strike: 0,
        immunity: 0,
        eating: 0,
        speed: 0,
        capacity: 0,
        dismess: {
            food: 0,
            wood: 0,
            stone: 0,
            metal: 0
        }
    },
    "spies": { // جواسيس
        food: 600,
        wood: 150,
        stone: 0,
        metal: 350,
        coin: 90,
        people: 1,
        time: 60,
        condetion: {
            place: BUILDING_TYPS.STABL,
            place_lvl: 1,
            study: "riding",
            lvl: 1
        },
        ar_title: "جواسيس",
        image: "images/items/item027.jpg",
        desc: `الجواسيس سلاح الاستخبارات لجمع الأخبار عن مدن الخصوم؛ وتزداد دقة تقاريرهم بارتفاع مستوى الاستخبارات.`,
        vit: 80,
        attack: 10,
        defence: 12,
        damage: "6-9",
        "break": 0,
        anti_break: 0,
        strike: 0,
        immunity: 0,
        eating: 6,
        speed: 200,
        capacity: 1,
        dismess: {
            food: 180,
            wood: 45,
            stone: 0,
            metal: 105
        }
    },
    "army_a": { // مشاه
        food: 150,
        wood: 500,
        stone: 0,
        metal: 100,
        coin: 18,
        people: 1,
        time: 50,
        condetion: {
            place: BUILDING_TYPS.BARRACKS,
            place_lvl: 1,
            study: 'infantry',
            lvl: 1
        },
        ar_title: "مشاه",
        image: "images/tech/soldier01.jpg",
        desc: `أكثر أنواع القوات انتشارًا في الإمبراطورية الرومانية لسهولة تدريبها وتسليحها وكفاءتها في القتال.`,
        vit: 60,
        attack: 8,
        defence: 8,
        damage: "3-6",
        "break": 1,
        anti_break: 1,
        strike: 3,
        immunity: 2,
        eating: 4,
        speed: 300,
        capacity: 40,
        dismess: {
            food: 45,
            wood: 150,
            stone: 0,
            metal: 30
        }
    },
    "army_b": { // اسطبل
        food: 1500,
        wood: 800,
        stone: 0,
        metal: 750,
        coin: 500,
        people: 3,
        time: 300,
        condetion: {
            place: BUILDING_TYPS.STABL,
            place_lvl: 5,
            study: "riding",
            lvl: 3
        },
        ar_title: "فرسان",
        image: "images/tech/soldier02.jpg",
        desc: `سلاح الفرسان هو نموذج الفارس الممتاز في الجيش الروماني من حيث تسليحه عالي المستوى. يخيف هجوم سلاح الفرسان الخصم غير المستعدّ على الرغم من أنهم ليسوا أسرع القوات. مشكلتهم تكلفة صيانتهم لما يتوجب على من يدرّبهم من رصدٍ لطعام الفارس وفرسه.`,
        vit: 250,
        attack: 30,
        defence: 20,
        damage: "33-38",
        "break": 10,
        anti_break: 4,
        strike: 1,
        immunity: 2,
        eating: 18,
        speed: 900,
        capacity: 100,
        dismess: {
            food: 450,
            wood: 240,
            stone: 0,
            metal: 225
        }
    },
    "army_c": { // مدرعين
        food: 2000,
        wood: 500,
        stone: 0,
        metal: 2500,
        coin: 600,
        people: 6,
        time: 500,
        condetion: {
            place: BUILDING_TYPS.BARRACKS,
            place_lvl: 9,
            study: 'infantry',
            lvl: 6
        },
        ar_title: "مدرعين",
        image: "images/tech/soldier03.jpg",
        desc: `المدرّعون عماد القوات الرومانية؛ يتميزون بتسليحهم المتين وتدريبهم المكثف وصلابتهم العالية، وإن استغرق تدريبهم وقتًا أطول.`,
        vit: 400,
        attack: 25,
        defence: 30,
        damage: "40-60",
        "break": 10,
        anti_break: 5,
        strike: 10,
        immunity: 5,
        eating: 36,
        speed: 600,
        capacity: 120,
        dismess: {
            food: 600,
            wood: 150,
            stone: 0,
            metal: 750
        }
    },
    "army_d": { // رماه
        food: 300,
        wood: 350,
        stone: 0,
        metal: 300,
        coin: 30,
        people: 1,
        time: 120,
        condetion: {
            place: BUILDING_TYPS.BARRACKS,
            place_lvl: 2,
            study: 'infantry',
            lvl: 2
        },
        ar_title: "رماه",
        image: "images/tech/soldier04.jpg",
        desc: `الرماة عماد الضربات البعيدة في الجيش الروماني؛ قوتهم في الهجوم وإحداث الإصابات البالغة، بينما يضعفون في الدفاع القريب.`,
        vit: 45,
        attack: 9,
        defence: 5,
        damage: "3-5",
        "break": 2,
        anti_break: 2,
        strike: 3,
        immunity: 2,
        eating: 5,
        speed: 250,
        capacity: 25,
        dismess: {
            food: 90,
            wood: 105,
            stone: 0,
            metal: 90
        }
    },
    "army_e": { // مقاليع
        food: 1000,
        wood: 1200,
        stone: 0,
        metal: 800,
        coin: 120,
        people: 4,
        time: 180,
        condetion: {
            place: BUILDING_TYPS.WORKSHOP,
            place_lvl: 3,
            study: 'army',
            lvl: 1
        },
        ar_title: "مقاليع",
        image: "images/tech/soldier05.jpg",
        desc: `تُجسّد المقاليع التقدم الهندسي والعسكري الروماني، وتُلحق أضرارًا جسيمة بصفوف الأعداء وتشتّت تجمعاتهم.`,
        vit: 100,
        attack: 19,
        defence: 25,
        damage: "18-20",
        "break": 5,
        anti_break: 2,
        strike: 15,
        immunity: 8,
        eating: 20,
        speed: 150,
        capacity: 35,
        dismess: {
            food: 300,
            wood: 360,
            stone: 0,
            metal: 240
        }
    },
    "army_f": { // منجنيق
        food: 3000,
        wood: 3000,
        stone: 6000,
        metal: 1200,
        coin: 450,
        time: 1000,
        people: 8,
        condetion: {
            place: BUILDING_TYPS.WORKSHOP,
            place_lvl: 7,
            study: 'army',
            lvl: 6
        },
        ar_title: "منجنيق",
        image: "images/tech/soldier06.jpg",
        desc: `أقوى آلات الحصار على الإطلاق، مخصصة لدكّ الأسوار والحصون وإلحاق خسائر فادحة بالخصوم.`,
        vit: 600,
        attack: 40,
        defence: 20,
        damage: "70-70",
        "break": 15,
        anti_break: 4,
        strike: 5,
        immunity: 15,
        eating: 150,
        speed: 100,
        capacity: 75,
        dismess: {
            food: 900,
            wood: 900,
            stone: 1800,
            metal: 360
        }
    },
    "wall_a": { //كمائن
        food: 50,
        wood: 500,
        stone: 100,
        metal: 50,
        coin: 0,
        time: 60,
        people: 0,
        condetion: {
            place: BUILDING_TYPS.WALL,
            place_lvl: 1,
            study: "safe",
            lvl: 1
        },
        ar_title: "كمائن",
        image: "images/tech/defense01.jpg",
        desc: `تُنصب الكمائن داخل السور لعرقلة القوات المهاجمة وإرباكها أثناء الاقتحام.`,
        vit: 0,
        attack: 0,
        defence: 0,
        damage: "0-0",
        "break": 0,
        anti_break: 0,
        strike: 0,
        immunity: 0,
        eating: 0,
        speed: 0,
        capacity: 0,
        dismess: {
            food: 15,
            wood: 150,
            stone: 30,
            metal: 15
        },
        wall_space: 1

    },
    "wall_b": { // ابراج
        food: 200,
        wood: 2000,
        stone: 1000,
        metal: 500,
        coin: 0,
        people: 0,
        time: 180,
        condetion: {
            place: BUILDING_TYPS.WALL,
            place_lvl: 3,
            study: "safe",
            lvl: 2
        },
        ar_title: "ابراج",
        image: "images/tech/defense02.jpg",
        desc: `تتولى الأبراج مراقبة محيط المدينة والدفاع عنها من ارتفاعات عالية تمنحها أفضلية قتالية.`,
        vit: 200,
        attack: 18,
        defence: 15,
        damage: "12-15",
        "break": 0,
        anti_break: 0,
        strike: 0,
        immunity: 0,
        eating: 0,
        speed: 0,
        capacity: 0,
        dismess: {
            food: 60,
            wood: 600,
            stone: 300,
            metal: 150
        },
        wall_space: 3
    },
    "wall_c": { // احجار  متساقطة
        food: 600,
        wood: 0,
        stone: 8000,
        metal: 0,
        coin: 0,
        time: 600,
        people: 0,
        condetion: {
            place: BUILDING_TYPS.WALL,
            place_lvl: 5,
            study: "safe",
            lvl: 6
        },
        ar_title: "احجار متساقطة",
        image: "images/tech/defense03.jpg",
        desc: `الأحجار المتساقطة من أقوى دفاعات السور لردع المهاجمين وإلحاق أضرار بالغة بهم.`,
        vit: 0,
        attack: 0,
        defence: 40,
        damage: "40-60",
        "break": 0,
        anti_break: 0,
        strike: 0,
        immunity: 0,
        eating: 0,
        speed: 0,
        capacity: 0,
        dismess: {
            food: 180,
            wood: 0,
            stone: 2400,
            metal: 0
        },
        wall_space: 5
    }

};


Caesar.BaseData.PlayerStateData = {

    motiv: {
        image: "images/icons/list/motiv.jpg",
        title: "خطبة تحفيزية",
        ar_title: "",
        en_title: ""
    },
    medical: {
        image: "images/icons/list/medical.png",
        title: "تمثال الشفاء",
        ar_title: "",
        en_title: ""
    },
    wheat: {
        image: "images/icons/resource/food.png",
        title: "زيادة إنتاج الغذاء",
        ar_title: "",
        en_title: ""
    },
    metal: {
        image: "images/icons/resource/metal.png",
        title: "زيادة إنتاج الحديد",
        ar_title: "",
        en_title: ""
    },
    stone: {
        image: "images/icons/resource/stone.png",
        title: "زيادة إنتاج الصخور",
        ar_title: "",
        en_title: ""
    },
    wood: {
        image: "images/icons/resource/wood.png",
        title: "زيادة إنتاج الأخشاب",
        ar_title: "",
        en_title: ""
    },
    attack_10: {
        image: "images/icons/army/attack.png",
        title: "زيادة نسبة الهجوم",
        ar_title: "",
        en_title: ""
    },
    defence_10: {
        image: "images/icons/army/defence.png",
        title: "زيادة نسبة الدفاع",
        ar_title: "",
        en_title: ""
    },
    peace: {
        image: "images/items/PeaceFlag.jpg",
        title: " الحماية",
        ar_title: "",
        en_title: ""
    },
    silance: {
        image: "images/icons/list/silance.png",
        title: "الصمت",
        ar_title: "",
        en_title: ""
    }

};

Caesar.BaseData.Edu = {
    "farming": {
        ar_title: "علم الزراعة",
        image: "images/tech/technology01.jpg",
        StudyPlace: "uni",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "الحقل مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.FARM,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الجامعة مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.UNIVERSITY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }


            return condtions;
        }
    },
    "wooding": {
        ar_title: "علم الاخشاب",
        image: "images/tech/technology02.jpg",
        StudyPlace: "uni",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "الغابات مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.WOOD,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الجامعة مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.UNIVERSITY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }



            return condtions;
        }
    },
    "stoning": {
        ar_title: " علم الاحجار",
        image: "images/tech/technology03.jpg",
        StudyPlace: "uni",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "المحجر مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.STONE,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الجامعة مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.UNIVERSITY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }



            return condtions;
        }
    },
    "mining": {
        ar_title: "علم التعدين",
        image: "images/tech/technology04.jpg",
        StudyPlace: "uni",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "المنجم مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.MINE,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الجامعة مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.UNIVERSITY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }



            return condtions;
        }
    },
    "accounting": {
        ar_title: "المحاسبة",
        image: "images/tech/technology05.jpg",
        StudyPlace: "uni",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "دار المساعدة مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.WORSHIP,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الجامعة مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.UNIVERSITY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }

            return condtions;
        }
    },
    "storing": {
        ar_title: "علم التخزين",
        image: "images/tech/technology06.jpg",
        StudyPlace: "uni",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "المخازن مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.STORE,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الجامعة مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.UNIVERSITY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }

            return condtions;
        }
    },
    "building": {
        ar_title: "الهندسة المعمارية",
        image: "images/tech/technology07.jpg",
        StudyPlace: "uni",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "السور مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.WALL,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الجامعة مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.UNIVERSITY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }

            return condtions;
        }
    },
    "scholership": {
        ar_title: "المنح الدراسية",
        image: "images/tech/technology08.jpg",
        StudyPlace: "uni",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "المسرح مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.THEATER,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الجامعة مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.UNIVERSITY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }



            return condtions;
        }
    },
    "maintenace": {
        ar_title: "علم الصيانة",
        image: "images/tech/technology09.jpg",
        StudyPlace: "uni",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "السور مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.WALL,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الجامعة مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.UNIVERSITY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }

            return condtions;
        }
    },
    "infantry": {
        ar_title: "المشاة",
        image: "images/tech/technology11.jpg",
        StudyPlace: "acad",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "الثكنات مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.BARRACKS,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الأكاديمية مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.ACADEMY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }

            return condtions;
        }
    },
    "riding": {
        ar_title: "الفروسية",
        image: "images/tech/technology12.jpg",
        StudyPlace: "acad",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "الإسطبل مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.STABL,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الأكاديمية مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.ACADEMY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }
            return condtions;
        }
    },
    "army": {
        ar_title: "الجيش",
        image: "images/tech/technology13.jpg",
        StudyPlace: "acad",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "ورشة العمل  مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.WORKSHOP,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الأكاديمية مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.ACADEMY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }
            return condtions;
        }
    },
    "spying": {
        ar_title: "الاستخبارات",
        image: "images/tech/technology14.jpg",
        StudyPlace: "acad",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "الإسطبل مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.STABL,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الأكاديمية مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.ACADEMY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }
            return condtions;
        }
    },
    "leader": {
        ar_title: "القيادة",
        image: "images/tech/technology15.jpg",
        StudyPlace: "acad",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "المسرح مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.THEATER,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الأكاديمية مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.ACADEMY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }
            return condtions;
        }
    },
    "safe": {
        ar_title: "الامن",
        image: "images/tech/technology16.jpg",
        StudyPlace: "acad",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "البلازا  مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.HOSPITAL,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الأكاديمية مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.ACADEMY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }
            return condtions;
        }
    },
    "medicine": {
        ar_title: "الطب",
        image: "images/tech/technology17.jpg",
        StudyPlace: "acad",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "البلازا مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.HOSPITAL,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الأكاديمية مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.ACADEMY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }
            return condtions;
        }
    },
    "logistic": {
        ar_title: "الدعم اللوجستى",
        image: "images/tech/technology18.jpg",
        StudyPlace: "acad",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "البلازا  مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.HOSPITAL,
                building_lvl: Math.max(1, lvl)
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }
            return condtions;
        }
    },
    "navigating": {
        ar_title: "الملاحة",
        image: "images/tech/technology19.jpg",
        StudyPlace: "acad",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "البلازا  مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.HOSPITAL,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الأكاديمية مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.ACADEMY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }
            return condtions;
        }
    },
    "supplying": {
        ar_title: "الامداد",
        image: "images/tech/technology20.jpg",
        StudyPlace: "acad",
        getCondetion: function(lvl) {
            var condtions = [];
            condtions[0] = {
                title: "البلازا مستوى " + getArabicNumbers(Math.max(1, lvl)),
                con_type: "building",
                building_type: BUILDING_TYPS.HOSPITAL,
                building_lvl: Math.max(1, lvl)
            };
            condtions[1] = {
                title: "الأكاديمية مستوى " + getArabicNumbers(Number(lvl) + 1),
                con_type: "building",
                building_type: BUILDING_TYPS.ACADEMY,
                building_lvl: Number(lvl) + 1
            };
            if (lvl >= 25) {
                condtions[2] = {
                    title: `1 x قانون رومانى`,
                    con_type: "matrial",
                    matrial: "law_3",
                    amount: 1
                };
            } else if (lvl >= 20) {

                condtions[2] = {
                    title: `1 x جدول الثانى عشر`,
                    con_type: "matrial",
                    matrial: "law_2",
                    amount: 1
                };

            } else if (lvl >= 10) {

                condtions[2] = {
                    title: ` 1 x  قانون دراكو`,
                    con_type: "matrial",
                    matrial: "law_1",
                    amount: 1
                };

            }
            return condtions;
        }
    }
};


Caesar.BaseData.HeroTheaterName = [
    "ماكسيموس",
    "اشرف",
    "مصطفى",
    "اليكس",
    "اليسا",
    "بطليموس",
    "كليوباترا",
    "هكس",
    "ماجد",
    "يويليوس",
    "مارس",
    "ماكس",
    "صلاح الدين",
    "سيورس",
    "سيزار",
    "اغسطس",
    "جلادياتور",
    "سما",
    "زين",
    "شادو",
    "الملك",
    "القاهر",
    "الاسد",
    "اليس",
    "حورس",
    "يورك"
];

Caesar.BaseData.BattelTasks = {
    BATTEL_TASK_OPEN_BATTEL_FIELD: -1,
    BATTEL_TASK_CONQUER: 0,
    BATTEL_TASK_DOMINATE: 1,
    BATTEL_TASK_JOIN_ATT: 2,
    BATTEL_TASK_JOIN_DEF: 3,
    BATTEL_TASK_SPY: 4,
    BATTEL_TASK_SUPPORT: 5,
    BATTEL_TASK_HERO_TRANS: 6,
    BATTEL_TASK_SUPPLY: 7,
    BATTEL_TASK_ENTER_CITY: 8,
    BATTEL_TASK_CHALLANGE: 10
};


Caesar.BaseData.BattelTaskData = {
    [Caesar['BaseData']['BattelTasks']['BATTEL_TASK_CONQUER']]: {
        'Title': 'غزو'
    },
    [Caesar['BaseData']['BattelTasks']['BATTEL_TASK_DOMINATE']]: {
        'Title': 'استيلاء'
    },
    [Caesar['BaseData']['BattelTasks']['BATTEL_TASK_JOIN_ATT']]: {
        'Title': 'انضمام للهجوم '
    },
    [Caesar['BaseData']['BattelTasks']['BATTEL_TASK_JOIN_DEF']]: {
        'Title': 'انضمام للدفاع'
    },
    [Caesar['BaseData']['BattelTasks']['BATTEL_TASK_SPY']]: {
        'Title': 'تجسس'
    },
    [Caesar['BaseData']['BattelTasks']['BATTEL_TASK_SUPPORT']]: {
        'Title': 'امداد'
    },
    [Caesar['BaseData']['BattelTasks']['BATTEL_TASK_HERO_TRANS']]: {
        'Title': 'نقل'
    }
};
Caesar.BaseData.BattelSides = {
    'SideAttack': 1,
    'SideDefence': 0
};

Caesar.BaseData.Building.UpgradeBinfit = {};

Caesar.BaseData.Building.UpgradeBinfit[BUILDING_TYPS.STORE] = [
    8e4, 16e4, 32e4, 64e4, 128e4, 256e4, 512e4, 1024e4, 2048e4, 4096e4,
    49152e3, 51200e3, 53248e3, 55296e3, 57344e3, 59392e3, 6144e4, 63488e3, 65536e3, 67584e3,
    69632e3, 7168e4, 73728e3, 75776e3, 77824e3, 79872e3, 8192e4, 83968e3, 86016e3, 88064e3
];

Caesar['BaseData']['Building']['UpgradeBinfit'][BUILDING_TYPS['COTTAGE']] = [
    100, 250, 500, 750, 1000, 1500, 2000, 2750, 3500, 4500,
    5400, 5625, 5850, 6075, 6300, 6525, 6750, 6975, 7200, 7425,
    7650, 7875, 8100, 8325, 8550, 8775, 9000, 9225, 9450, 9675
];
    Caesar.BaseData.RankIcon = [
        'images/number/1st.png', 'images/number/2nd.png',
        'images/number/3rd.png', 'images/number/4th.png',
        'images/number/5th.png'
    ];
Caesar.BaseData.GuildRelation = {
    'RelationAllay': 0,
    'RelationEnemy': 1,
    'RelationFriend': 2
};
Caesar.BaseData.GuildRelationTitle = {
    [Caesar.BaseData.GuildRelation.RelationAllay]: 'محايد',
    [Caesar.BaseData.GuildRelation.RelationEnemy]: 'عدو',
    [Caesar.BaseData.GuildRelation.RelationFriend]: 'صديق'
};


