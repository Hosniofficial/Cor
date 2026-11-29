const BATTAL_TASKS = {

    0: {
        ar_title: "غزو"
    },
    1: {
        ar_title: "استيلاء"
    },
    2: {
        ar_title: "انضمام للهجوم "
    },
    3: {
        ar_title: "انضمام للدفاع"
    },
    4: {
        ar_title: "تجسس"
    },
    5: {
        ar_title: "امداد"
    },
    6: {
        ar_title: "نقل"
    }

};



var ARMY_CONVERT = {

    "sol-0": {
        city: null,
        db: 0
    },
    "sol-1": {
        city: "army_a",
        db: 1,
        img: "images/tech/soldier01.jpg"
    },
    "sol-2": {
        city: "army_b",
        db: 2,
        img: "images/tech/soldier02.jpg"
    },
    "sol-3": {
        city: "army_c",
        db: 3,
        img: "images/tech/soldier03.jpg"
    },
    "sol-4": {
        city: "army_d",
        db: 4,
        img: "images/tech/soldier04.jpg"
    },
    "sol-5": {
        city: "army_e",
        db: 5,
        img: "images/tech/soldier05.jpg"
    },
    "sol-6": {
        city: "army_f",
        db: 6,
        img: "images/tech/soldier06.jpg"
    }

};

/*  this glo*/
var hero_medal = {
    "medal_ceasro": "0",
    "medal_den": "0",
    "medal_leo": "0",
    "ceaser_eagle": "0"
};
// this by default will be the current hero 
// will be used in every thig will be the first  to show


var current_hero_army;
// the second hero it relatedonly with  swap army between two heros
// first hero (current Hero) secound hero  (sechero

var current_hero_equi;


/*
 * the default value for battel if the  player tryed to attack
 * 
 */
var battel_data = {
    x_coord: null,
    y_coord: null,
    ar_title: "",
    task: "",
    time: 0,
    task_title: "",
    type: null
};

/*
 * image of army in  all places exept battel Reports
 * 0 for no army
 * 1 for مشاه
 * 2 for فرسان
 * 3 for مدرعين
 * 4 رماه 
 * 5 مقاليع 
 * 6 منجنيق
 */
var army_typs = [
    "no_army.png",
    "soldier01.jpg",
    "soldier02.jpg",
    "soldier03.jpg",
    "soldier04.jpg",
    "soldier05.jpg",
    "soldier06.jpg"
];

function refreshDownTradeArmy() {
    $("#d_1").children(".amount").attr("amount", Caesar.CurrentCity.City.army_a);
    $("#d_1").children(".amount").html(getArabicNumbers(Caesar.CurrentCity.City.army_a));

    $("#d_2").children(".amount").attr("amount", Caesar.CurrentCity.City.army_b);
    $("#d_2").children(".amount").html(getArabicNumbers(Caesar.CurrentCity.City.army_b));

    $("#d_3").children(".amount").attr("amount", Caesar.CurrentCity.City.army_c);
    $("#d_3").children(".amount").html(getArabicNumbers(Caesar.CurrentCity.City.army_c));

    $("#d_4").children(".amount").attr("amount", Caesar.CurrentCity.City.army_d);
    $("#d_4").children(".amount").html(getArabicNumbers(Caesar.CurrentCity.City.army_d));

    $("#d_5").children(".amount").attr("amount", Caesar.CurrentCity.City.army_e);
    $("#d_5").children(".amount").html(getArabicNumbers(Caesar.CurrentCity.City.army_e));

    $("#d_6").children(".amount").attr("amount", Caesar.CurrentCity.City.army_f);
    $("#d_6").children(".amount").html(getArabicNumbers(Caesar.CurrentCity.City.army_f));


}

function heroAvailableForTask(id_hero) {
    id_hero = Number(id_hero);

    for (var index in Caesar.DPlayer.Heros) {

        if (Number(Caesar.DPlayer.Heros[index].Hero.id_hero) === Number(id_hero)) {
            if (Number(Caesar.DPlayer.Heros[index].Hero.in_city) === 1) {
                return true;
            } else {
                return false;
            }

        }

    }
}
/*
 * DATA of equipments 
 * every type is object  has 5 object
 * sword , helmet ,shield , armor and boot 
 */
var EQUIP_DATA;


/*
 *الاراى دة فيه الانواع بتاعة بتاعة الجيش كل نوع بياخد سكان اد ايه 
 *واول نوع دة الى هو مش نوع خالص يعنى لما يكون الوع صفر يبقى مش جيب 
 *فميخدش من السكان
 */
var soldier_cap = [
    0, // مكان خالى
    1, //  مشاة
    3, //  فرسان
    6, //  مدرعين
    1, //  رماة
    4, //   مقاليع
    8
]; //  منجنيق


function getHeroById(id_hero) {
    for (var iii in Caesar.DPlayer.Heros) {

        if (Number(Caesar.DPlayer.Heros[iii].Hero.id_hero) === Number(id_hero)) {
            return Caesar.DPlayer.Heros[iii];
        }

    }
}
/*
 * 
 * @param {moues event} ev
 * @returns {undefined}
 */
function allowDrop(ev) {
    ev.preventDefault();
}

/*
 * 
 * @param {int} lvl
 * @returns {power of hero}
 * بترجع اعلى طاقة ممكن البطل يوصلها
 */
function getMaxPower(lvl) {
    if (lvl >= 100) {
        return 150;
    } else {
        return 50 + parseInt(lvl);
    }
}

/*
 * 
 * @param {Array of Obj} hero_army
 * @returns {Number}
 * هنا دة عشان احسب البطل شايل ناس اد اى 
 * خلى  بالك ان كل نوع من الجيش ليه عدد معين من الناس
 */
function getHeroCap(hero_army) {

    var total_cap = 0;
    total_cap += soldier_cap[hero_army.f_1_type] * hero_army.f_1_num;
    total_cap += soldier_cap[hero_army.f_2_type] * hero_army.f_2_num;
    total_cap += soldier_cap[hero_army.f_3_type] * hero_army.f_3_num;
    total_cap += soldier_cap[hero_army.b_1_type] * hero_army.b_1_num;
    total_cap += soldier_cap[hero_army.b_2_type] * hero_army.b_2_num;
    total_cap += soldier_cap[hero_army.b_3_type] * hero_army.b_3_num;

    return total_cap;
}

function getHeroCapById(id_hero) {


    var hero_army = Caesar.Hero.getHero(id_hero).Army;

    var total_cap = 0;
    total_cap += soldier_cap[hero_army.f_1_type] * hero_army.f_1_num;
    total_cap += soldier_cap[hero_army.f_2_type] * hero_army.f_2_num;
    total_cap += soldier_cap[hero_army.f_3_type] * hero_army.f_3_num;
    total_cap += soldier_cap[hero_army.b_1_type] * hero_army.b_1_num;
    total_cap += soldier_cap[hero_army.b_2_type] * hero_army.b_2_num;
    total_cap += soldier_cap[hero_army.b_3_type] * hero_army.b_3_num;

    return total_cap;
}


/*
 * 
 * @param {int} id_hero
 * @param {object} hero_army
 * @returns {Number}
 * 
 * return  the  number of hero can hold over it has
 * 
 */
function getAvailPlaces(id_hero, hero_army) {
    id_hero = Number(id_hero);
    /* first  get hero */
    var hero = Caesar.Hero.getHero(id_hero);

    /*second   we calculate*/
    return getHeroMaxCap(hero) - getHeroCapById(id_hero);
}


/*
 * 
 * @param {object} hero
 * @returns {undefined}
 */
function getHeroMaxCap(hero) {
    var point_a = Number(hero.Hero.point_a) + Number(hero.Hero.point_a_plus);
    var politics_buff = hero.Medal.medal_ceasro > Date.now() / 1000 ? Math.round(point_a * 0.25) : 0;
    var leadership_cap = 30000 + (point_a + politics_buff) * 500;
    var bonus_percent = Number(Caesar.DPlayer.PlayerEdu.leader) * 3;
    if (hero.Medal.ceaser_eagle > Date.now() / 1000) bonus_percent += 25;

    return Math.floor(leadership_cap * (1 + bonus_percent / 100));
}


function getReqHeroXp(lvl) {

    var baseXp = Math.pow(lvl, 2);
    var studyEffect = 0;
    if (Caesar.DPlayer.PlayerEdu["scholership"] >= 20)
        studyEffect = 0.3 + 0.2 + (Caesar.DPlayer.PlayerEdu["scholership"] - 20) * 0.015;
    else if (Caesar.DPlayer.PlayerEdu["scholership"] >= 10)
        studyEffect = 0.3 + (Caesar.DPlayer.PlayerEdu["scholership"] - 10) * 0.02;
    else
        studyEffect = Caesar.DPlayer.PlayerEdu["scholership"] * 0.03;


    return Math.floor(baseXp * (1 - studyEffect) * 100);

}



/*
 * 
 * @param {moues event} ev
 * @param {li DOM obj} el_to
 * @returns {undefined}
 * 
 * دى اهم فنكشن
 * دى بقى بتشتغل لما بسيب الماوس على  الصورة بتاعة الجيش
 * هوة بقى بينقل الجيش من المدينة للبطل
 */



function replaceImage(el_to, el_from, amount) {


    /* بجيب الصورة  بتاعة النوع الى انا ساحبة */
    var src = $(el_from).attr("src");
    var army_type = $(el_from).attr("army-type"); /* هنا بجيبب النوع ذات نفسة*/
    var img = ARMY_CONVERT[army_type].img;

    $(el_to).children("button").children(".img-bg").css({
        "background-image": `url(${img})`
    }); /* ببدل صورة العنصر الى انا رايحلة بالصورة  الى معايا*/
    $(el_to).children("button").attr("army-type", army_type); /* بغير نوع الجيش الى انا رايحلة بالجنوع الى معايا */
    $(el_to).attr("army-type", army_type); /* بغير النوع بردوا بس للاب الة هو ليست ايتم*/


    var el_to_amount = $(el_to).children(".amount").attr("amount");
    var el_from_amount = $(el_from).next(".amount").attr("amount");

    $(el_to).children(".amount").attr("amount", Number(amount) + Number(el_to_amount));
    $(el_to).children(".amount").html(Number(amount) + Number(el_to_amount));


    $(el_from).next(".amount").attr("amount", Number(el_from_amount) - Number(amount));
    $(el_from).next(".amount").html(Number(el_from_amount) - Number(amount));

    /* بعد دة بقى لما يكون انا واخد جيش بس مش من المدينة 
     *  كدة ممكن اكون ساحب الجيش كله
     *  عشان كدة انا محتاج اغير وع الجيش والصورة*/
    if ($(el_from).parents(".army_container").attr("army") !== "city") {

        if (Number(el_from_amount) - Number(amount) === 0) {
            /* change image*/
            $(el_from).attr("src", "images/tech/no_army.png");
            $(el_from).children(".img-bg").css({
                "background-image": `url(images/tech/no_army.png)`
            });;

            $(el_from).parents(".sol").attr("army-type", "sol-0"); /* change_parent attr*/
            $(el_from).attr("army-type", "sol-0"); /*  change  image  army type*/

        }

    }
}


// get hero equip
function getHeroEquip(id_hero) {


}

// get equip images and data

function getEquipData(eq_part) {

    if (eq_part) {
        var image = Equipment.getImage(eq_part["type"], eq_part["part"], eq_part["lvl"] || 1);
        var data = {
            image: image,
            id_equip: eq_part.id_equip,
            type: eq_part.type,
            vit: 0,
            attack: 0,
            defence: 0,
            damage: 0,
            break: 0,
            anti_break: 0,
            strike: 0,
            immunity: 0,
            lvl: eq_part["lvl"]
        };
        return data;
    }
    return {
        image: "images/tech/no_army.png",
        id_equip: -1,
        type: "none",
        vit: 0,
        attack: 0,
        defence: 0,
        damage: 0,
        break: 0,
        anti_break: 0,
        strike: 0,
        immunity: 0,
        lvl: 0
    };
}


function getMinSpeed() {
    var min = 900; // fastest speed

    if (min > speeds[Caesar.CurrentHero.Army.f_1_type] && Number(Caesar.CurrentHero.Army.f_1_type) !== 0) {

        min = speeds[Caesar.CurrentHero.Army.f_1_type];

    }
    if (min > speeds[Caesar.CurrentHero.Army.f_2_type] && Number(Caesar.CurrentHero.Army.f_2_type) !== 0) {

        min = speeds[Caesar.CurrentHero.Army.f_2_type];

    }
    if (min > speeds[Caesar.CurrentHero.Army.f_3_type] && Number(Caesar.CurrentHero.Army.f_3_type) !== 0) {

        min = speeds[Caesar.CurrentHero.Army.f_3_type];

    }
    if (min > speeds[Caesar.CurrentHero.Army.b_1_type] && Number(Caesar.CurrentHero.Army.b_1_type) !== 0) {

        min = speeds[Caesar.CurrentHero.Army.b_1_type];

    }
    if (min > speeds[Caesar.CurrentHero.Army.b_2_type] && Number(Caesar.CurrentHero.Army.b_2_type) !== 0) {

        min = speeds[Caesar.CurrentHero.Army.b_2_type];

    }
    if (min > speeds[Caesar.CurrentHero.Army.b_3_type] && Number(Caesar.CurrentHero.Army.b_3_type) !== 0) {

        min = speeds[Caesar.CurrentHero.Army.b_3_type];

    }
    return min;
}

/*   calculate time needed to attak */
function calAttakTime() {

    var x_coord = battel_data.x_coord;
    var y_coord = battel_data.y_coord;
    var type = Number(WorldUnit.getWorldUnit(battel_data.x_coord, battel_data.y_coord).ut);

    if (!x_coord || !y_coord || !type) {
        return (0);
    }

    if (WorldUnit.isAsianSquads(type) ||
        WorldUnit.isGangStar(type) ||
        WorldUnit.isCarthagianArmies(type) ||
        WorldUnit.isArenaChallange(type) ||
        WorldUnit.isArenaDeath(type) ||
        WorldUnit.isArmyCapital(type) ||
        WorldUnit.isMonawrat(type) ||
        WorldUnit.isCamp(type) ||
        WorldUnit.isStatueWar(type) ||
        WorldUnit.isStatueWalf(type)) {
        battel_data.time = 120;
        return 120;
    } else if (WorldUnit.isArenaGuild(type)) {
        battel_data.time = 5 * 60;
        return 5 * 60;
    } else if (WorldUnit.isQueenCity(type) || WorldUnit.isSeaCity(type)) {
        battel_data.time = 15 * 60;
        return 15 * 60;
    } else if (WorldUnit.isRepelCastle(type)) {
        battel_data.time = 60 * 60;
        return 60 * 60;
    } else if (WorldUnit.isCity(type)) {

        var dist = getDistance(x_coord, y_coord);
        battel_data.time = Math.max(Math.ceil(dist / getMinSpeed()), 15 * 60);
        return battel_data.time;

    } else {
        var dist = getDistance(x_coord, y_coord);
        battel_data.time = Math.ceil(dist / getMinSpeed());
        return Math.ceil(dist / getMinSpeed());
    }


}


/*            is hero empty*/
function heroIsEmpty() {

    for (var cell in Caesar.CurrentHero.Army) {
        if (parseInt(Caesar.CurrentHero.Army[cell]) !== 0 && cell !== "id_hero" && cell !== "id_player") {

            return false;
        }

    }

    return true;

}


$(document).on("mousedown", ".sol img", function() {

    if ($(this).attr("army-type") === "sol-0") {
        $(this).attr("ondragstart", "return false;");
    }
});




