var MSG_NUM;


function refreshMsg(callBack) {

    return $.ajax({
        url: "api/message.php",
        data: {
            MSG_NUMBERS: true,
            id_player: ID_PLAYER,
            token: TOKEN
        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {
            try {
                MSG_NUM = typeof data === "string" ? JSON.parse(data) : data;
            } catch (e) {
                MSG_NUM = data;
            }

            // Sync unread counts with PLAYER_NOTIF if available
            if (MSG_NUM && typeof MSG_NUM === "object") {
                if (MSG_NUM.unread_income !== undefined) {
                    PLAYER_NOTIF.msg_in = Number(MSG_NUM.unread_income) || 0;
                }
                if (MSG_NUM.unread_diff !== undefined) {
                    PLAYER_NOTIF.msg_diff = Number(MSG_NUM.unread_diff) || 0;
                }
                if (MSG_NUM.unread_report !== undefined) {
                    PLAYER_NOTIF.msg_report = Number(MSG_NUM.unread_report) || 0;
                }
                if (MSG_NUM.unread_spy !== undefined) {
                    PLAYER_NOTIF.spy_report = Number(MSG_NUM.unread_spy) || 0;
                }
                Fixed.refreshPlayerNotif();
            }

            // Update footer page navigator if currently open
            var nav = $("#msg-navigator");
            if (nav.length && nav.closest(".right-content-footer").length) {
                var table = nav.closest(".right-content-footer").attr("msg_for");
                if (table && MSG_NUM && MSG_NUM[table] !== undefined) {
                    var offset = Number($(".for_msg .tr:first").attr("db_offset")) || 0;
                    var currentPage = Math.floor(offset / 10) + 1;
                    var totalPages = Math.ceil((Number(MSG_NUM[table]) || 0) / 10) || 1;
                    nav.html(`<span>${getArabicNumbers(currentPage)}</span>/${getArabicNumbers(totalPages)}`);
                }
            }

            if (typeof callBack === "function") {
                callBack(MSG_NUM);
            }
        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });

}

refreshMsg();

function getReports(offset) {

    if (offset === undefined) {
        offset = 0;
    }

    return $.ajax({
        url: "api/battelReport.php",
        data: {
            get_report: true,
            offset: offset,
            id_player: ID_PLAYER,
            token: TOKEN
        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (isJson(data)) {
                var reports = typeof data === "string" ? JSON.parse(data) : data;
            } else {
                Caesar.LBase.Error(data);
            }

            if (reports) {

                var header = "";
                for (var iii = 0; iii < 10; iii++) {
                    if (reports[iii]) {
                        header += `<div class="tr  ${parseInt(reports[iii].seen) === 0 ? "not-seen" : ""}" id_report="${reports[iii]["id_report"]}"  id_msg="${reports[iii]["id_report"]}" 
                                            table="report_player" db_offset="${parseInt(offset)+iii}" data-x-coord="${reports[iii].x}" 
                                             data-y-coord="${reports[iii].y}" data-time-stamp="${reports[iii].time_stamp}" data-report-for="${reports[iii].type}"
                                            data-target-type="${reports[iii].t}"
                                            data-seen="${reports[iii].seen}">
                                            <div class="td_1">
                                                <input name="msg_sel" id="check_${iii}" class="msg-action" type="checkbox" style="display:none">
                                                <label for="check_${iii}" class="checker"></label>
                                            </div>
                                            <div class="td_3">${getReportTitle(reports[iii]["t"] , reports[iii]["lvl"] , reports[iii]["x"] , reports[iii]["y"])}</div>
                                            <div class="td_5">${reports[iii]["time_stamp"]}</div>
                                            <div class="td_6"><div class="full-btn full-btn-3x show_battel_report">${Translate.Button.MenuList.View[UserLag.language]}</div></div>
                                        </div>`;
                    } else {
                        header += `<div class="tr"></div>`;
                    }
                }
                var output = `<div class="box_content for_msg for_Br ">
                                        <div class="left-content full">
                                            <div class="th">
                                            <div class="td_1 ellipsis">${Translate.Title.TH.Select[UserLag.language]}</div>
                                            <div class="td_3 ellipsis subject">${Translate.Title.TH.Subject[UserLag.language]}</div>
                                            <div class="td_5 ellipsis">${Translate.Title.TH.TimeOfreceipt[UserLag.language]}</div>
                                            <div class="td_6 ellipsis">${Translate.Button.General.Action[UserLag.language]}</div>
                                        </div>
                                            ${header}
                                        </div>
                                        ${message.footer("report_player" , offset)}
                                    </div>`;
                $(".box_content").replaceWith(output);


            }

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });
}

function getSpyReports(offset) {

    if (offset === undefined) {

        offset = 0;

    }
    return $.ajax({


        url: "api/battelReport.php",
        data: {
            get_spy_report: true,
            offset: offset,
            id_player: ID_PLAYER,
            token: TOKEN
        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (isJson(data)) {
                var reports = typeof data === "string" ? JSON.parse(data) : data;
            } else {
                Caesar.LBase.Error(data);
            }

            if (reports) {

                var header = "";
                for (var iii = 0; iii < 10; iii++) {
                    if (reports[iii]) {
                        var seen = "";
                        if (Number(reports[iii].id_player) === Number(Caesar.DPlayer.Player.id_player)) {
                            seen = Number(reports[iii].seen) === 0 ? "not-seen" : "";
                        }
                        header += `<div class="tr  ${seen}" id_report="${reports[iii]["id_report"]}"  id_msg="${reports[iii]["id_report"]}" 
                                            table="spy_report" db_offset="${parseInt(offset)+iii}" data-x-coord="${reports[iii].x}" 
                                            data-y-coord="${reports[iii].y}" data-time-stamp="${reports[iii].time_stamp}" 
                                            data-id-player = "${reports[iii].id_player}"
                                            data-report-for="${reports[iii].type}"  data-spy-for="${reports[iii].spy_for}" data-seen="${reports[iii].seen}">
                                            <div class="td_1">
                                                <input name="msg_sel" id="check_${iii}" class="msg-action" type="checkbox" style="display:none">
                                                <label for="check_${iii}" class="checker"></label>
                                            </div>
                                            <div class="td_3">${getSpyReportTitle(reports[iii]["t"] , reports[iii]["l"] , reports[iii]["x"] , reports[iii]["y"])}</div>
                                            <div class="td_5">${reports[iii]["time_stamp"]}</div>
                                            <div class="td_6"><div class="full-btn full-btn-3x show_spy_report" data-id-victim=${Number(reports[iii].victim)}>${Translate.Button.MenuList.View[UserLag.language]}</div></div>
                                        </div>`;
                    } else {
                        header += `<div class="tr"></div>`;
                    }
                }
                var output = `<div class="box_content for_msg for_Br  for_SR">
                                        <div class="left-content full">
                                            <div class="th">
                                                <div class="td_1 ellipsis">${Translate.Title.TH.Select[UserLag.language]}</div>
                                                <div class="td_3 ellipsis subject">${Translate.Title.TH.Subject[UserLag.language]}</div>
                                                <div class="td_5 ellipsis">${Translate.Title.TH.TimeOfreceipt[UserLag.language]}</div>
                                                <div class="td_6 ellipsis">${Translate.Button.General.Action[UserLag.language]}</div>
                                            </div>
                                            ${header}
                                        </div>
                                        ${message.footer("spy_report" , offset)}
                                    </div>`;
                $(".box_content").replaceWith(output);


            }

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });
}

function parseSystemMessageAmount(value) {
    var arabicDigits = "٠١٢٣٤٥٦٧٨٩";
    var normalized = String(value).replace(/[٠-٩]/g, function(digit) {
        return String(arabicDigits.indexOf(digit));
    }).replace(/[٬,]/g, "");
    var amount = Number(normalized);
    return Number.isFinite(amount) ? amount : 0;
}

function getSystemMessageCityName(body, subject) {
    var subjectMatch = String(subject || "").match(/مدينة\s*\[([^\]]+)\]/);
    var bodyMatch = String(body || "").match(/مدينة\s*\[([^\]]+)\]/);
    return (subjectMatch && subjectMatch[1]) || (bodyMatch && bodyMatch[1]) || "المدينة";
}

function getSystemHeroAvatar(hero) {
    var avatar = Number(hero && hero.avatar);
    var avatars = Caesar.BaseData && Caesar.BaseData.HeroAvatar;
    return Number.isInteger(avatar) && Array.isArray(avatars) && avatars[avatar]
        ? avatars[avatar]
        : "images/icons/hero/hero_army.png";
}

function findSystemHeroByName(name) {
    var heroes = Caesar.DPlayer && Array.isArray(Caesar.DPlayer.Heros) ? Caesar.DPlayer.Heros : [];
    for (var index = 0; index < heroes.length; index++) {
        var hero = heroes[index] && heroes[index].Hero;
        if (hero && String(hero.name) === String(name)) {
            return hero;
        }
    }
    return null;
}

function renderSystemDesertionMessage(payload) {
    var cityName = escapeHtml(payload.cityName || "المدينة");
    var units = Array.isArray(payload.units) ? payload.units : [];
    var canonicalArmyNames = {
        army_a: "مشاة خفيف",
        army_b: "فرسان",
        army_c: "مدرعون",
        army_d: "رماة سهام",
        army_e: "مقاليع",
        army_f: "مجانيق"
    };

    var rows = units.map(function(unit) {
        if (!unit || typeof unit !== "object") {
            return "";
        }

        var amount = parseSystemMessageAmount(unit.amount);
        if (amount <= 0) {
            return "";
        }

        var armyType = typeof unit.type === "string" && /^army_[a-f]$/.test(unit.type)
            ? unit.type
            : null;
        var armyData = armyType && Caesar.BaseData && Caesar.BaseData.Army
            ? Caesar.BaseData.Army[armyType]
            : null;
        var image = armyData
            ? armyData.image
            : (unit.heroName ? "images/icons/hero/hero_army.png" : "images/tech/no_army.png");
        var name = (armyType && canonicalArmyNames[armyType])
            || (armyData && armyData.ar_title)
            || unit.name
            || "قوات";
        var heroNameHtml = unit.heroName ? `<bdi>${escapeHtml(unit.heroName)}</bdi>` : "";
        var labelTitle = unit.heroName
            ? `${escapeHtml(name)} - ${escapeHtml(unit.heroName)}`
            : escapeHtml(name);
        var labelHtml = unit.heroName
            ? `${escapeHtml(name)} - ${heroNameHtml}`
            : escapeHtml(name);

        return `<li class="system-event-message__row">
                    <img src="${escapeHtml(image)}" alt="">
                    <span title="${labelTitle}">${labelHtml}</span>
                    <strong>${escapeHtml(amount.toLocaleString())}</strong>
                </li>`;
    }).join("");

    return `<div class="system-event-message">
                <p class="system-event-message__summary">هروب القوات بسبب نقص الغذاء في مدينة [${cityName}]. هرب ${escapeHtml(parseSystemMessageAmount(payload.total).toLocaleString())} جندي.</p>
                ${rows
                    ? `<ul class="system-event-message__list">${rows}</ul>`
                    : `<p class="system-event-message__note">لا تحتوي هذه الرسالة القديمة على تفاصيل منفصلة لأنواع القوات.</p>`}
                <p class="system-event-message__advice">وفّر الغذاء للمدينة لإيقاف هروب بقية القوات.</p>
            </div>`;
}

function renderSystemHeroLoyaltyMessage(payload, isLegacySnapshot) {
    var cityName = escapeHtml(payload.cityName || "المدينة");
    var heroes = Array.isArray(payload.heroes) ? payload.heroes : [];
    var rows = heroes.map(function(hero) {
        if (!hero || typeof hero !== "object") {
            return "";
        }

        var loyalty = parseSystemMessageAmount(hero.loyalty);
        var status = hero.deserted
            ? "غادر المدينة لانعدام الولاء"
            : `${isLegacySnapshot ? "الولاء الحالي" : "الولاء بعد الخصم"}: ${escapeHtml(loyalty)}`;
        return `<li class="system-event-message__row system-event-message__hero-row">
                    <img class="system-event-message__hero" src="${escapeHtml(getSystemHeroAvatar(hero))}" alt="">
                    <span title="${escapeHtml(hero.name || "بطل")} — ${status}">${escapeHtml(hero.name || "بطل")} — ${status}</span>
                </li>`;
    }).join("");

    var note = isLegacySnapshot
        ? `<p class="system-event-message__note">الرسالة القديمة لا تحفظ حالة الأبطال وقت الحدث؛ المعروض هو وضعهم الحالي.</p>`
        : "";
    return `<div class="system-event-message">
                <p class="system-event-message__summary">انخفض ولاء الأبطال في مدينة [${cityName}] بمقدار نقطتين بسبب عدم توفر السسترس لدفع الرواتب.</p>
                ${rows
                    ? `<ul class="system-event-message__list">${rows}</ul>`
                    : `<p class="system-event-message__note">لا تحتوي هذه الرسالة القديمة على أسماء الأبطال المتأثرين.</p>`}
                ${note}
                <p class="system-event-message__advice">وفّر السسترس للمدينة للحفاظ على ولاء الأبطال.</p>
            </div>`;
}

function renderSystemEventMessageBody(body, subject) {
    var payload;
    try {
        payload = JSON.parse(body);
    } catch (error) {
        payload = null;
    }

    if (payload && payload.format === "system_event_v1") {
        if (payload.type === "desertion") {
            return renderSystemDesertionMessage(payload);
        }
        if (payload.type === "hero_loyalty") {
            return renderSystemHeroLoyaltyMessage(payload, false);
        }
        if (payload.type === "sp_prize") {
            var spItems = Array.isArray(payload.items) ? payload.items : [];
            var spUnitTitle = escapeHtml(String(payload.unitTitle || "المعلم"));
            var spGuildName = payload.guildName ? ` لصالح حلف [${escapeHtml(String(payload.guildName))}]` : "";
            var spRows = spItems.map(function(entry) {
                if (!entry || !entry.Item) return "";
                var itemKey = String(entry.Item);
                var amount = Math.max(1, Number(entry.amount) || 1);
                var itemName = Matrial.getMatrialName(itemKey);
                var itemImg = Matrial.image(itemKey);
                return `<li class="system-event-message__row">
                            <img src="${escapeHtml(itemImg)}" alt="">
                            <span>${escapeHtml(itemName)}</span>
                            <strong>× ${escapeHtml(getArabicNumbers(amount))}</strong>
                        </li>`;
            }).join("");
            return `<div class="system-event-message">
                        <p class="system-event-message__summary">تم إضافة هدايا ${spUnitTitle} [${escapeHtml(getArabicNumbers(Number(payload.xCoord) || 0))}، ${escapeHtml(getArabicNumbers(Number(payload.yCoord) || 0))}]${spGuildName} إلى صندوق المواد الخاص بك:</p>
                        ${spRows ? `<ul class="system-event-message__list">${spRows}</ul>` : ""}
                    </div>`;
        }
    }

    var text = String(body || "");
    var cityName = getSystemMessageCityName(text, subject);
    if (String(subject || "").indexOf("هروب القوات بسبب نقص الغذاء") !== -1
        || text.indexOf("تفاصيل القوات الهاربة") !== -1) {
        var unitNames = {
            "مشاة خفيف": "army_a",
            "مشاة": "army_a",
            "فرسان": "army_b",
            "مدرعون": "army_c",
            "مدرعين": "army_c",
            "رماة سهام": "army_d",
            "رماة": "army_d",
            "مقاليع": "army_e",
            "فرسان ثقيل": "army_e",
            "مجانيق": "army_f",
            "منجنيق": "army_f"
        };
        var details = text.split("تفاصيل القوات الهاربة:")[1] || "";
        details = details.split(/\n\s*\n|سارع بتوفير/)[0];
        var legacyUnits = [];
        var rowPattern = /(?:^|[\r\n]|\s-\s*)([^:\r\n]+?)\s*:\s*([\d٠-٩۰-۹٬,]+)\s*مقاتل/g;
        var rowMatch;
        while ((rowMatch = rowPattern.exec(details)) !== null) {
            var unitLabel = rowMatch[1].replace(/^\s*[-–]\s*/, "").trim();
            var heroMatch = unitLabel.match(/^فرقة البطل\s*\[(.+)\]$/);
            var type = unitNames[unitLabel] || null;
            legacyUnits.push({
                type: type,
                name: heroMatch ? "قوات البطل" : unitLabel,
                heroName: heroMatch ? heroMatch[1] : "",
                amount: parseSystemMessageAmount(rowMatch[2])
            });
        }
        var totalMatch = text.match(/هرب\s*([\d٠-٩۰-۹٬,]+)\s*جندي/);
        return renderSystemDesertionMessage({
            cityName: cityName,
            total: totalMatch ? parseSystemMessageAmount(totalMatch[1]) : 0,
            units: legacyUnits
        });
    }

    if (String(subject || "").indexOf("انخفاض معنويات وولاء الأبطال") !== -1
        || text.indexOf("تراجع ولائهم") !== -1) {
        var desertedList = text.match(/استقال الأبطال[^:\r\n]*:\s*([\s\S]*?)(?:\n\s*\n|$)/);
        var legacyHeroes = desertedList
            ? desertedList[1].split(/[،,]\s*|\r?\n/).map(function(name) {
                return name.trim();
            }).filter(Boolean).map(function(name) {
                var existingHero = findSystemHeroByName(name);
                return {
                    name: name,
                    avatar: existingHero ? existingHero.avatar : null,
                    loyalty: 0,
                    deserted: true
                };
            })
            : [];
        var isLegacySnapshot = false;
        var currentCity = Caesar.CurrentCity && Caesar.CurrentCity.City;
        if (legacyHeroes.length === 0 && currentCity && String(currentCity.name) === String(cityName)) {
            var playerHeroes = Caesar.DPlayer && Array.isArray(Caesar.DPlayer.Heros)
                ? Caesar.DPlayer.Heros
                : [];
            for (var heroIndex = 0; heroIndex < playerHeroes.length; heroIndex++) {
                var currentHero = playerHeroes[heroIndex] && playerHeroes[heroIndex].Hero;
                if (!currentHero
                    || Number(currentHero.id_city) !== Number(currentCity.id_city)
                    || (currentHero.in_city !== null && Number(currentHero.in_city) !== 1)) {
                    continue;
                }
                legacyHeroes.push({
                    idHero: currentHero.id_hero,
                    name: currentHero.name,
                    avatar: currentHero.avatar,
                    loyalty: currentHero.loyal,
                    deserted: false
                });
            }
            isLegacySnapshot = legacyHeroes.length > 0;
        }
        return renderSystemHeroLoyaltyMessage({
            cityName: cityName,
            heroes: legacyHeroes
        }, isLegacySnapshot);
    }

    return `<p class="selectable">${extractUrl(body)}</p>`;
}

var message = {

    dialogBoxContent_battelReport: function(offset) {
        if (offset === undefined) {

            offset = 0;

        }
        getReports(offset);

    },
    dialogBoxContent_spyReport: function(offset) {
        if (offset === undefined) {

            offset = 0;

        }
        getSpyReports(offset);

    },
    dialogBoxcontent_msgIncome: function(offset) {
        if (offset === undefined) {

            offset = 0;

        }


        var output = ` <div class="box_content for_msg">
                            <div class="left-content full">
                                <div class="th">
                                    <div class="td_1 ellipsis">${Translate.Title.TH.Select[UserLag.language]}</div>
                                    <div class="td_2 ellipsis">${Translate.Title.TH.Sender[UserLag.language]}</div>
                                    <div class="td_3 ellipsis subject">${Translate.Title.TH.Subject[UserLag.language]}</div>
                                    <div class="td_5 ellipsis">${Translate.Title.TH.TimeOfreceipt[UserLag.language]}</div>
                                    <div class="td_6 ellipsis">${Translate.Button.General.Action[UserLag.language]}</div>
                            </div>
                        `;
        $.ajax({

            url: "api/message.php",
            data: {
                get_msg_income: true,
                offset: offset,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {
                var json_data = typeof data === "string" ? JSON.parse(data) : data;


                for (var iii = 0; iii < 10; iii++) {

                    if (json_data[iii]) {
                        output += `<div class="tr ${parseInt(json_data[iii].seen) === 0 ? "not-seen" : "seen"} ${parseInt(json_data[iii].from_) === 1 ? "sys-msg" : ""} ${parseInt(json_data[iii].from_) === 2 ? "g-msg" : ""}"
                                            data-seen="${json_data[iii].seen}" id_msg="${json_data[iii].id_msg}" table="msg_income" db_offset="${parseInt(offset)+iii}">
                                        <div class="td_1">
                                            <input name="msg_sel" id="check_${iii}" class="msg-action" type="checkbox" style="display:none">
                                            <label for="check_${iii}" class="checker"></label>
                                           
                                        </div>
                                        <div class="td_2">${escapeHtml(json_data[iii].name)}</div>
                                        <div class="td_3">${escapeHtml(json_data[iii].head)}</div>
                                        <div class="td_5">${escapeHtml(json_data[iii].time_stamp)}</div>
                                        <div class="td_6">
                                            <div class="full-btn full-btn-3x  show_msg_income ">${Translate.Button.MenuList.View[UserLag.language]}</div>
                                        </div>
                                    </div>`;
                    } else {
                        output += `<div class="tr"></div>`;
                    }
                }
                output += `

                            </div>
                            ${message.footer("msg_income" , offset)}
                        </div>`;

                $(".box_content").replaceWith(output);




            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });





    },

    incomeMsgShow: function(id_msg, offset_parent) {

        var msg_data;
        $.ajax({
            url: "api/message.php",
            data: {
                get_income_msg_in_detail: true,
                id_message: id_msg,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                msg_data = JSON.parse(data);
                var single_meassage = `  <div class="box_content for_msg" id="msg_income_detail">
                                            <div class="left-content full">
                                                <div class="upper">
                                                    <ol class="msg-meta-bar">
                                                        <li class="msg-meta-bar__sender">
                                                             <span>المرسل :</span><span>${escapeHtml(msg_data[0].name)}</span>
                                                        </li>
                                                        <li class="msg-meta-bar__subject">
                                                              <span>الموضوع :</span><span title="${escapeHtml(msg_data[0].head)}">${escapeHtml(msg_data[0].head)}</span>
                                                        </li>
                                                        <li class="msg-meta-bar__date">
                                                             <span>التاريخ :</span><span>${escapeHtml(msg_data[0].time_stamp)}</span>
                                                        </li>
                                                    </ol>
                                                </div>
                                                <div class="msg_body">
                                                    <p class ="selectable">
                                                        ${extractUrl(msg_data[0].body)}
                                                    </p>
                                                </div>

                                            </div>
                                            <div class="right-content-footer" rank_for="players">  
                                                <div class="buttons">  
                                                    <ul>  
                                                        <li id="back_to_msg" style=" float: right; width: 85px; margin-right: 50px;">  
                                                            <button class="full-btn full-btn-3x full" id="back_msg"  data-parent-offset="${offset_parent}" data-msg-for="msg_income">
                                                                عودة
                                                            </button>
                                                        </li>
                                                        <li  style=" float: right; width: 85px; margin-right: 10px;">  
                                                           ${parseInt(msg_data[0].from_) === 1 ? "" : ` <button class="full-btn full-btn-3x full" id="msg-reply" data-id-player="${escapeHtml(msg_data[0].id_from)}" data-player-name="${escapeHtml(msg_data[0].name)}" data-msg-head="${escapeHtml(msg_data[0].head)}">  رد </button>`}
                                                        </li>

                                                    </ul>  
                                                </div>  
                                            </div> 
                                        </div>`;
                $(".box_content").replaceWith(single_meassage);
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

    },
    dialogBoxcontent_msgDiff: function(offset) {
        if (offset === undefined) {

            offset = 0;

        }

        var output = ` <div class="box_content for_msg ">
                            <div class="left-content full">
                                <div class="th">
                                    <div class="td_1 ellipsis">${Translate.Title.TH.Select[UserLag.language]}</div>
                                    <div class="td_2 ellipsis">${Translate.Title.TH.Sender[UserLag.language]}</div>
                                    <div class="td_3 ellipsis subject">${Translate.Title.TH.Subject[UserLag.language]}</div>
                                    <div class="td_5 ellipsis">${Translate.Title.TH.TimeOfreceipt[UserLag.language]}</div>
                                    <div class="td_6 ellipsis">${Translate.Button.General.Action[UserLag.language]}</div>
                                </div>`;
        $.ajax({

            url: "api/message.php",
            data: {
                get_msg_diff: true,
                offset: offset || 0,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                var json_data = typeof data === "string" ? JSON.parse(data) : data;

                for (var iii = 0; iii < 10; iii++) {

                    if (json_data[iii]) {
                        output += `<div class="tr ${parseInt(json_data[iii].seen) === 0 ? "not-seen" : "seen"}"
                                            data-seen="${json_data[iii].seen}" id_msg="${json_data[iii].id_msg}" data-seen="${json_data[iii].seen}"
                                            table="msg_diff" db_offset="${parseInt(offset)+iii}">
                                        <div class="td_1">
                                            <input name="msg_sel" id="check_${iii}" class="msg-action" type="checkbox" style="display:none">
                                            <label for="check_${iii}" class="checker"></label>
                                        </div>
                                        <div class="td_2">النظام</div>
                                        <div class="td_3">${escapeHtml(json_data[iii].head)}</div>
                                        <div class="td_5">${escapeHtml(json_data[iii].time_stamp)}</div>
                                        <div class="td_6"><div class="full-btn full-btn-3x  show_msg_income ">${Translate.Button.MenuList.View[UserLag.language]}</div></div>
                                    </div>`;
                    } else {
                        output += `<div class="tr"></div>`;
                    }
                }
                output += `

                                </div>
                                ${message.footer("msg_diff" , offset)}
                            </div>`;
                $(".box_content").replaceWith(output);

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });





    },
    diffMsgShow: function(id_msg, offset_parent) {
        var msg_data;
        $.ajax({
            url: "api/message.php",
            data: {
                get_diff_msg_in_detail: true,
                id_message: id_msg,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                msg_data = JSON.parse(data);
                var single_meassage = `  <div id="msg_diff_detail" class="box_content for_msg">
                                            <div class="left-content full">
                                                <div class="upper">
                                                    <ol class="system-event-meta">
                                                        <li class="system-event-meta__subject">
                                                            <span>الموضوع</span><span>${escapeHtml(msg_data[0].head)}</span>
                                                        </li>
                                                        <li class="system-event-meta__date">
                                                            <span>التاريخ</span><span>${escapeHtml(msg_data[0].time_stamp)}</span>
                                                        </li>
                                                    </ol>
                                                </div>
                                                <div class="msg_body">
                                                    ${renderSystemEventMessageBody(msg_data[0].body, msg_data[0].head)}
                                                </div>

                                            </div>
                                            <div class="right-content-footer" rank_for="players">  
                                                <div class="buttons">  
                                                    <ul>  
                                                        <li id="back_to_msg" style=" float: right; width: 85px; margin-right: 50px;">  
                                                            <button class="full-btn full-btn-3x full" id="back_msg"  data-parent-offset="${offset_parent}" data-msg-for="msg_diff">
                                                                عودة
                                                            </button>
                                                        </li>
                                                        <li style=" float: right; width: 85px; margin-right: 10px;">  
                                                             <button class="full-btn full-btn-3x full" id="msg-reply" data-id-player="${escapeHtml(msg_data[0].id_from)}" data-player-name="${escapeHtml(msg_data[0].name)}" data-msg-head="${escapeHtml(msg_data[0].head)}">  رد </button>
                                                        </li>

                                                    </ul>  
                                                </div>  
                                            </div> 
                                        </div>`;
                $(".box_content").replaceWith(single_meassage);
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });



    },
    dialogBoxcontent_msgOutcome: function(offset) {

        if (offset === undefined) {

            offset = 0;

        }
        var output = ` <div class="box_content for_msg ">
                            <div class="left-content full">
                                <div class="th">
                                    <div class="td_1 ellipsis">${Translate.Title.TH.Select[UserLag.language]}</div>
                                    <div class="td_2 ellipsis">${Translate.Title.TH.Recipient[UserLag.language]}</div>
                                    <div class="td_3 ellipsis subject">${Translate.Title.TH.Subject[UserLag.language]}</div>
                                    <div class="td_5 ellipsis">${Translate.Title.TH.TimeOfreceipt[UserLag.language]}</div>
                                    <div class="td_6 ellipsis">${Translate.Button.General.Action[UserLag.language]}</div>
                                </div>`;
        $.ajax({

            url: "api/message.php",
            data: {
                get_msg_outcome: true,
                offset: offset || 0,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                var json_data = typeof data === "string" ? JSON.parse(data) : data;
                if (!Array.isArray(json_data)) json_data = [];

                for (var iii = 0; iii < 10; iii++) {

                    if (json_data[iii]) {
                        output += `<div class="tr" id_msg="${json_data[iii].id_msg}" data-seen="${json_data[iii].seen}" table="msg_out" db_offset="${parseInt(offset)+iii}">
                                    <div class="td_1">
                                        <input name="msg_sel" id="check_${iii}" class="msg-action" type="checkbox" style="display:none">
                                        <label for="check_${iii}" class="checker"></label>
                                    </div>
                                    <div class="td_2">${escapeHtml(json_data[iii].name)}</div>
                                    <div class="td_3">${escapeHtml(json_data[iii].head)}</div>
                                    <div class="td_5">${escapeHtml(json_data[iii].time_stamp)}</div>
                                    <div class="td_6"><div class="full-btn full-btn-3x  show_msg_income ">${Translate.Button.MenuList.View[UserLag.language]}</div></div>
                                </div>`;
                    } else {
                        output += `<div class="tr"></div>`;
                    }
                }
                output += `

                           </div>
                           ${message.footer("msg_out" , offset)}
                       </div>`;
                $(".box_content").replaceWith(output);

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });





    },

    outcomeMsgShow: function(id_msg, offset_parent) {
        var msg_data;
        $.ajax({
            url: "api/message.php",
            data: {
                get_out_msg_in_detail: true,
                id_message: id_msg,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                msg_data = JSON.parse(data);
                var single_meassage = `  <div class="box_content for_msg" id="msg_out_detail">
                                            <div class="left-content full">
                                                <div class="upper">
                                                    <ol class="msg-meta-bar">
                                                        <li class="msg-meta-bar__sender">
                                                             <span>المستلم :</span><span>${escapeHtml(msg_data[0].name)}</span>
                                                        </li>
                                                        <li class="msg-meta-bar__subject">
                                                              <span>الموضوع :</span><span title="${escapeHtml(msg_data[0].head)}">${escapeHtml(msg_data[0].head)}</span>
                                                        </li>
                                                        <li class="msg-meta-bar__date">
                                                             <span>التاريخ :</span><span>${escapeHtml(msg_data[0].time_stamp)}</span>
                                                        </li>
                                                    </ol>
                                                </div>
                                                <div class="msg_body">
                                                    <p class ="selectable">
                                                        ${extractUrl(msg_data[0].body)}
                                                    </p>
                                                </div>

                                            </div>
                                            <div class="right-content-footer" rank_for="players">  
                                                <div class="buttons">  
                                                    <ul>  
                                                        <li id="back_to_msg" style=" float: right; width: 85px; margin-right: 50px;">  
                                                            <button class="full-btn full-btn-3x full" id="back_msg"  data-parent-offset="${offset_parent}" data-msg-for="msg_out">
                                                                عودة
                                                            </button>
                                                        </li>
                                                        <li  style=" float: right; width: 85px; margin-right: 10px;">  
                                                            <button class="full-btn full-btn-3x full" id="msg-reply" data-id-player="${escapeHtml(msg_data[0].id_from)}" data-player-name="${escapeHtml(msg_data[0].name)}" data-msg-head="${escapeHtml(msg_data[0].head)}">  رد </button>
                                                        </li>

                                                    </ul>  
                                                </div>  
                                            </div> 
                                        </div>`;

                $(".box_content").replaceWith(single_meassage);
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });



    },
    /*
     *  
     *  
     */
    dialogBoxcontent_msgWrite: function(to, subject) {
        var msg_data;

        var single_meassage = `  <div class="box_content for_msg">
                                    <div class="left-content full">
                                        <div class="upper">
                                            <ol>
                                                <li>
                                                     <span>: المرسل </span><span> ${escapeHtml(player.name)}</span>
                                                </li>
                                                <li>
                                                      <span>  : الموضوع  </span><input type="text" class="input" value="${escapeHtml(subject || '')}" style=" width: 76% ;" id="subject_to_mail"/>
                                                </li>
                                                <li>
                                                    <span> : المستقبل</span>
                                                    <input type="text" class="input" value="${escapeHtml(to ? to.name : '')}" style=" width: 59%;" ${to ? (to.id === null ? "" : `id_player="${escapeHtml(to.id)}"` )  : ""} id="${to ? (to.id === null ? "" : "search_by_name" )  : "search_by_name"}" />
                                                </li>
                                            </ol>
                                            ${to ? ""   : ` <div id="search_result" class="search_res">
                                                                <ul>

                                                                </ul>
                                                            </div>`}
                                        </div>
                                        <div class="msg_body">
                                            
                                            <textarea class ="selectable"></textarea>
                                           
                                        </div>

                                    </div>
                                    <div class="right-content-footer" rank_for="players">  
                                        <div class="buttons">  
                                            <ul>  
                                                <li id="back_to_msg" style=" float: right; width: 85px; margin-right: 50px;">  
                                                    <button class="full-btn full-btn-3x full" id="get-out-of-msgout">
                                                        عودة
                                                    </button>
                                                </li>
                                                <li  style=" float: right; width: 85px; margin-right: 10px;">  
                                                    <button class="full-btn full-btn-3x full" id="${to ? (to.id === null ? "send_mail_to_guild" : "send_mail_to" ) : "send_mail_to"}">
                                                        ارسال
                                                    </button>
                                                </li>

                                            </ul>  
                                        </div>  
                                    </div> 
                                </div>`;
        return single_meassage;
    },
    footer: function(table, offset) {

        var footer = `   <div class="right-content-footer" msg_for="${table}">  
                            <div class="buttons">  
                                <ul style="overflow: auto; height: 100%;">  
                                    <li>  
                                        <div class="full-btn full-btn-3x" id="select_msg_all">  
                                            ${Translate.Button.MenuList.ToggelAll[UserLag.language]}   
                                        </div>  
                                    </li> 
                                    

                                    <li id="nav_input">  
                                        <div class="full-btn full-btn-3x full" id="del_selected">  
                                            ${Translate.Button.MenuList.DeleteSelected[UserLag.language]}   
                                        </div> 
                                    </li>

                                    <li id="delete-all">  
                                        <button class="full-btn full-btn-3x full">  
                                            ${Translate.Button.MenuList.DeleteAll[UserLag.language]}   
                                        </button> 
                                    </li>
                                    ${
                                    table !== undefined ? 
                                        `<li>
                                            <div id="move_msg_left" msg_type="${table}"  class="left pull-L move_msg left-btn"> </div>
                                            <h1 class="pull-L" id="msg-navigator"> <span>${getArabicNumbers(parseInt(offset)/10+1)}</span>/${getArabicNumbers(Math.ceil((MSG_NUM && MSG_NUM[table] !== undefined ? Number(MSG_NUM[table]) : 0)/10) || 1)}</h1>
                                            <div id="move_msg_right" msg_type="${table}" class="right pull-R move_msg right-btn" ></div>
                                        </li>` : ""
                                    
                                    }
                                </ul>  
                            </div>  

                        </div> `;
        return footer;
    }
};





$(document).on("click", ".show_msg_income", function() {

    var id_msg = $(this).parents(".tr").attr("id_msg");
    var table = $(this).parents(".tr").attr("table");
    var seen = $(this).parents(".tr").attr("data-seen");
    var offset = $(".for_msg  .tr:first").attr("db_offset");
    if (table === "msg_diff") {
        message.diffMsgShow(id_msg, offset);
        if (Number(seen) === 0) {
            PLAYER_NOTIF.msg_diff = Math.max(0, Number(PLAYER_NOTIF.msg_diff) - 1);
        }
    } else if (table === "msg_income") {
        message.incomeMsgShow(id_msg, offset);
        if (Number(seen) === 0) {
            PLAYER_NOTIF.msg_in = Math.max(0, Number(PLAYER_NOTIF.msg_in) - 1);
        }
    } else if (table === "msg_out") {
        message.outcomeMsgShow(id_msg, offset);
    }
    Fixed.refreshPlayerNotif();
});


/*                     SELECT ALL MESSAGEES             */
$(document).on("click", "#select_msg_all", function() {

    $(".msg-action").prop("checked", true);

});

$(document).on("click", "#del_selected", function() {

    var total_msg = {
        table: null,
        id_msgs: []
    };

    $(".msg-action").each(function() {

        if ($(this).prop("checked") === true) {
            var id_msg = $(this).parents(".tr").attr("id_msg");
            var table = $(this).parents(".tr").attr("table");

            total_msg.id_msgs.push(id_msg);
            total_msg.table = table;
        }

    });

    if (total_msg.id_msgs.length < 1) {
        return;
    }

    $.ajax({

        url: "api/message.php",
        data: {
            delete_msg: true,
            msgs: JSON.stringify(total_msg),
            id_player: ID_PLAYER,
            token: TOKEN
        },
        type: 'POST',
        beforeSend: function(xhr) {},
        success: function(data, textStatus, jqXHR) {

            if (parseInt(data) > 0) {

                if (total_msg.table === "msg_income") {
                    message.dialogBoxcontent_msgIncome();
                } else if (total_msg.table === "msg_diff") {
                    message.dialogBoxcontent_msgDiff();
                } else if (total_msg.table === "msg_out") {
                    message.dialogBoxcontent_msgOutcome();
                } else if (total_msg.table === "report_player") {
                    message.dialogBoxContent_battelReport();
                } else if (total_msg.table === "spy_report") {
                    message.dialogBoxContent_spyReport();
                }
                Player_profile.refreshPlayerNotif();
                if (typeof refreshMsg === "function") refreshMsg();
            }
        },
        error: function(jqXHR, textStatus, errorThrown) {
            alert_box.failMessage(errorThrown || "تعذر تحديث الرسائل");
        }

    });

});


$(document).on("click", "#delete-all button", function() {

    var total_msg = {
        table: null,
        id_msgs: []
    };
    total_msg.table = $(this).closest(".right-content-footer").attr("msg_for") || $(".right-content-footer").attr("msg_for");

    alert_box.confirmDialog("تأكيد حذف جميع الرسائل!..", function() {
        $.ajax({

            url: "api/message.php",
            data: {
                DELETE_ALL_UNREAD: true,
                msgs: JSON.stringify(total_msg),
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'POST',
            beforeSend: function(xhr) {},
            success: function(data, textStatus, jqXHR) {



                if (total_msg.table === "msg_income") {
                    message.dialogBoxcontent_msgIncome();
                } else if (total_msg.table === "msg_diff") {
                    message.dialogBoxcontent_msgDiff();
                } else if (total_msg.table === "msg_out" || total_msg.table === "msg_outcome") {
                    message.dialogBoxcontent_msgOutcome();
                } else if (total_msg.table === "report_player") {
                    message.dialogBoxContent_battelReport();
                } else if (total_msg.table === "spy_report") {
                    message.dialogBoxContent_spyReport();
                }

                Player_profile.refreshPlayerNotif();
                if (typeof refreshMsg === "function") refreshMsg();


            },
            error: function(jqXHR, textStatus, errorThrown) {
                alert_box.failMessage(errorThrown || "تعذر حذف الرسائل");
            }

        });
    });

});


function searchByName(segmant, condtion) {


    if (condtion === undefined) {

        var data_send = {
            search_by_name: true,
            name: segmant,
            id_player: ID_PLAYER,
            token: TOKEN
        };

    } else {

        var data_send = {
            search_by_name: true,
            name: segmant,
            id_guild_no: false,
            id_guild: Caesar.DPlayer.Player.id_guild,
            id_player: ID_PLAYER,
            token: TOKEN

        };

    }

    $.ajax({

        url: "api/player.php",
        data: data_send,
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            var json_data = JSON.parse(data);
            var total = "";
            for (var iii = 0; iii < json_data.length; iii++) {
                if (json_data[iii]) {
                    total += ` <li id_player="${json_data[iii].id_player}" data-player-name="${json_data[iii].name}"> 
                                        <div class="pull-L">
                                            <img src="${Caesar.BaseData.HeroAvatar[json_data[iii].avatar]}"/>
                                        </div>
                                        <h1 class="pull-L">${json_data[iii].name}</h1>
                                        <h2 class="pull-L">(${Caesar.BaseData.Promotion[json_data[iii].porm].Title})</h2>
                                    </li>`;
                }
            }
            $("#search_result ").show();
            $("#search_result ul").html(total);
        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });

}



$(document).on("keyup", "#search_by_name", function() {

    var segmant = $(this).val();

    if ($.trim(segmant) !== "") {

        searchByName(segmant);

    } else {
        $("#search_result ul").empty();
        $("#search_result ").hide();
    }


});


$(document).on("click", "#search_result ul li", function() {

    var id_player = $(this).attr("id_player");
    var p_name = $(this).attr("data-player-name");
    $("#search_by_name").attr("id_player", id_player);
    $("#search_by_name").val(p_name);
    $("#search_by_name_forGuild").attr("id_player", id_player);
    $("#SearchByNameForTeam").attr("data-id-player", id_player);
    $("#search_by_name_forGuild").val(p_name);
    $("#search_result").hide();

});


$(document).on("click", "#send_mail_to", function() {

    var id_to = $("#search_by_name").attr("id_player");
    var subject = $("#subject_to_mail").val();
    var body = $(".msg_body textarea").val();


    if (!id_to) {
        alert_box.confirmMessage("لا يوجد لاعب بهذا الاسم الرجاء التاكد من اسم اللاعب");
        return;
    } else if ($.trim(subject) === "") {
        alert_box.confirmMessage("يجب ان تكون الرسالة بعنوان اكتب اسم موضوع الرسالة");
        return;
    } else if ($.trim(body) === "") {
        alert_box.confirmMessage("لا يمكنك ارسال رسالة فارغة");
        return;
    } else {

        $.ajax({

            url: "api/message.php",
            data: {
                send_mail_to: true,
                id_to: id_to,
                id_from: ID_PLAYER,
                body: body,
                subject: subject,
                token: TOKEN
            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (data === 'done') {
                    $("#search_by_name").val("");
                    $("#subject_to_mail").val("");
                    $(".msg_body textarea").val("");
                    alert_box.succesMessage("تم إرسال الرسالة بنجاح");
                    if (typeof refreshMsg === "function") refreshMsg();
                } else {
                    Caesar.LBase.Error(data);
                }


            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });


    }

});



$(document).on("click", ".move_msg", function() {

    var msg_for = $(this).parents(".right-content-footer").attr("msg_for");

    var offset = 0;
    if ($(this).attr("id") === "move_msg_left") {

        offset = $(".for_msg .left-content .tr:first").attr("db_offset") - 10 >= 0 ? $(".for_msg .left-content .tr:first").attr("db_offset") - 10 : 0;

    } else if ($(this).attr("id") === "move_msg_right") {

        offset = parseInt($(".for_msg .left-content .tr:last").attr("db_offset")) + 1 || 0;

    }




    switch (msg_for) {

        case "msg_income":

            message.dialogBoxcontent_msgIncome(parseInt(offset));

            break;
        case "report_player":

            message.dialogBoxContent_battelReport(parseInt(offset));

            break;
        case "msg_diff":

            message.dialogBoxcontent_msgDiff(parseInt(offset));

            break;

        case "msg_out":

            message.dialogBoxcontent_msgOutcome(parseInt(offset));

            break;

        case "spy_report":

            message.dialogBoxContent_spyReport(parseInt(offset));

            break;


    }


});






$(document).on("click", ".show-player-profile", function() {

    var id_player = $(this).attr("data-id-player");
    showPlayerProfile(id_player);

});


/*
 * 
 * @param {type} id_player
 * @returns {undefined}
 */
