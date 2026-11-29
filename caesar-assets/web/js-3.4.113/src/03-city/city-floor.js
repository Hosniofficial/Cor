var BuildingConstData = [{
        image: "images/city/no_building.png", // مكان خالى0
        icon: "images/building/building01.jpg",
        nav_bar: [],
        sprit_name: "no_building",
        hitArea: [64, 0, 128, 32, 64, 64, 0, 32]
    },
    {
        image: "images/city/_B1.png", // كوخ1
        icon: "images/building/building01.jpg",
        nav_bar: NavBar.Building.Cottage,
        getCondetion: function(lvl) {

            var condtions = [];
            var palace_lvl = Math.max(lvl - 1, 1);

            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.PALACE,
                lvl: palace_lvl,
                txt: "القصر مستوى " + getArabicNumbers(palace_lvl)
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        sprit_name: "B1",
        hitArea: [138, 66, 79, 40, 23, 70, 83, 112, 138, 96]

    },
    {
        image: "images/city/_B2.png", //2 مخزن 
        icon: "images/building/building02.jpg",
        nav_bar: NavBar.Building.Warehouse,
        getCondetion: function(lvl) {
            var lvl_array = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.COTTAGE,
                lvl: lvl_array[lvl - 1],
                txt: "الكوخ مستوى " + getArabicNumbers(lvl_array[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        sprit_name: "B2",
        hitArea: [119, 87, 79, 106, 40, 89, 41, 60, 72, 25, 103, 36, 120, 56]
    },
    {
        image: "images/city/_B3.png", //3 ثكنات
        icon: "images/building/building03.jpg",
        nav_bar: NavBar.Building.Barracks,
        getCondetion: function(lvl) {
            var lvl_array = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.HOSPITAL,
                lvl: lvl_array[lvl - 1],
                txt: "البلازا مستوى " + getArabicNumbers(lvl_array[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        sprit_name: "B3",
        hitArea: [131, 89, 82, 116, 27, 88, 27, 59, 85, 30, 126, 50]
    },
    {
        image: "images/city/_B4.png", //4 اسطبل
        icon: "images/building/building04.jpg",
        nav_bar: NavBar.Building.Stable,
        getCondetion: function(lvl) {
            var lvl_array = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.HOSPITAL,
                lvl: lvl_array[lvl - 1],
                txt: "البلازا مستوى " + getArabicNumbers(lvl_array[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        sprit_name: "B4",
        hitArea: [129, 92, 76, 118, 22, 92, 63, 30, 120, 48]
    },
    {
        image: "images/city/_B5.png", //5 ورشة عمل
        icon: "images/building/building05.jpg",
        nav_bar: NavBar.Building.Workshop,
        getCondetion: function(lvl) {
            var lvl_array = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.HOSPITAL,
                lvl: lvl_array[lvl - 1],
                txt: "البلازا مستوى " + getArabicNumbers(lvl_array[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        sprit_name: "B5",
        hitArea: [79, 28, 135, 60, 137, 90, 88, 112, 24, 90, 23, 55]
    },
    {
        image: "images/city/_B6.png", // 6 مسرح
        icon: "images/building/building06.jpg",
        nav_bar: NavBar.Building.Amphitheatre,
        getCondetion: function(lvl) {
            var lvl_array = [2, 2, 2, 2, 5, 5, 5, 5, 9, 9, 12, 12, 12, 12, 15, 15, 15, 15, 19, 19, 22, 22, 22, 22, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.COTTAGE,
                lvl: lvl_array[lvl - 1],
                txt: "الكوخ مستوى " + getArabicNumbers(lvl_array[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        sprit_name: "B6",
        hitArea: [123, 36, 38, 37, 32, 92, 75, 106, 127, 93, 139, 67]
    },
    {
        image: "images/city/_B7.png", //7 مركز  
        icon: "images/building/building08.jpg",
        nav_bar: NavBar.Building.BarterCenter,
        getCondetion: function(lvl) {
            var lvl_array = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.COTTAGE,
                lvl: lvl_array[lvl - 1],
                txt: "الكوخ مستوى " + getArabicNumbers(lvl_array[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        sprit_name: "B7",
        hitArea: [133, 84, 82, 112, 31, 95, 37, 68, 56, 57, 55, 36, 82, 27, 119, 44]
    },
    {
        image: "images/city/_B8.png", //8  جامعة
        icon: "images/building/building09.jpg",
        nav_bar: NavBar.Building.University,
        getCondetion: function(lvl) {
            var lvl_array = [2, 2, 2, 2, 5, 5, 5, 5, 9, 9, 12, 12, 12, 12, 15, 15, 15, 15, 19, 19, 22, 22, 22, 22, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.PALACE,
                lvl: lvl_array[lvl - 1],
                txt: "القصر مستوى " + getArabicNumbers(lvl_array[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        sprit_name: "B8",
        hitArea: [75, 24, 138, 56, 140, 85, 79, 117, 20, 88, 24, 60]
    },
    {
        image: "images/city/_B9.png", // 9  اكاديمية
        icon: "images/building/building10.jpg",
        nav_bar: NavBar.Building.Academy,
        getCondetion: function(lvl) {
            var lvl_array_hos = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var lvl_array_uni = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.UNIVERSITY,
                lvl: lvl_array_uni[lvl - 1],
                txt: "الجامعة مستوى " + getArabicNumbers(lvl_array_uni[lvl - 1])
            };
            condtions[1] = {
                type: "building",
                building_type: BUILDING_TYPS.HOSPITAL,
                lvl: lvl_array_hos[lvl - 1],
                txt: "البلازا  مستوى " + getArabicNumbers(lvl_array_hos[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        sprit_name: "B9",
        hitArea: [75, 24, 138, 56, 140, 85, 79, 117, 20, 88, 24, 60]
    },
    {
        image: "images/city/_B10.png", //10 دار المساعدة
        icon: "images/building/building11.jpg",
        nav_bar: NavBar.Building.Temple,
        getCondetion: function(lvl) {
            var lvl_array_hos = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.PALACE,
                lvl: lvl_array_hos[lvl - 1],
                txt: "القصر مستوى " + getArabicNumbers(lvl_array_hos[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        helpers: [{
                title: "المساعد الاول ",
                ar_title: "المساعد الاول ",
                en_title: "Jupiter",
                image: "images/city/Jupiter.jpg",
                desc: " يقصر المدة الزمنية اللازمة للبناء وتطوير المبانى فى المدينة"
            },
            {
                title: "المساعد الثانى ",
                ar_title: "المساعد الثانى ",
                en_title: "Juno",
                image: "images/city/Junon.jpg",
                desc: "يساعد هذا المساعد على زيادة واكثار السكان فى المدينة"
            },
            {
                title: "المساعد الثالث ",
                ar_title: "المساعد الثالث ",
                en_title: "Minerva",
                image: "images/city/Minerva.jpg",
                desc: "يقصر المدة الزمنية اللازمة لبناء وتطوير القوات"
            }
        ],
        sprit_name: "B10",
        hitArea: [143, 88, 85, 118, 19, 80, 52, 58, 59, 20, 102, 25, 114, 68]
    },
    {
        image: "images/city/_B11.png", //بلازة11 
        icon: "images/building/building12.jpg",
        nav_bar: NavBar.Building.Plaza,
        getCondetion: function(lvl) {
            var lvl_array = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.PALACE,
                lvl: lvl_array[lvl - 1],
                txt: "القصر مستوى " + getArabicNumbers(lvl_array[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        sprit_name: "B11",
        hitArea: [147, 82, 78, 112, 17, 77, 23, 51, 84, 24, 138, 47]
    },
    {
        image: "images/city/palace.png", //palace 12 القصر 
        icon: "images/building/building13.jpg",
        nav_bar: NavBar.Building.Palace,
        getCondetion: function(lvl) {
            var lvl_array_hos = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.WALL,
                lvl: Math.max(1, lvl - 2),
                txt: "السور مستوى " + getArabicNumbers(Math.max(1, lvl - 2))
            };
            if (lvl < 10) {
                condtions[1] = {
                    type: "people",
                    amount: Math.ceil(Math.min(Math.pow(1.8, lvl - 1) * 100, 45 * 1000)),
                    txt: " عدد السكان " + Math.ceil(Math.min(Math.pow(1.8, lvl - 1) * 100, 45 * 1000))
                };
            } else if (lvl < 20) {
                var require = [5, 5, 5, 8, 8, 8, 10, 10, 10, 10]
                condtions[1] = {
                    type: "matrial",
                    amount: require[lvl - 10],
                    mat_type: "law_1",
                    txt: " قانون دراكو " + getArabicNumbers(require[lvl - 10])
                };
            } else if (lvl < 25) {
                condtions[1] = {
                    type: "matrial",
                    amount: 5,
                    mat_type: "law_2",
                    txt: "  قانون الجداول " + getArabicNumbers(5)
                };
            } else {
                condtions[1] = {
                    type: "matrial",
                    amount: 5,
                    mat_type: "law_3",
                    txt: "  قانون الرومانى " + getArabicNumbers(5)
                };
            }
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        hitArea: [147, 10, 133, 48, 100, 53, 67, 125, 139, 157, 229, 125, 221, 76]
    },
    {
        image: "images/stabl_1.png", //wall 13 السور 
        icon: "images/building/building16.jpg",
        getIcon: function() {
            if (Number(Caesar.City.getCity().BuildingLvl.wall) >= 10) {
                return "images/building/building17.jpg";
            } else if (Number(Caesar.City.getCity().BuildingLvl.wall) >= 8) {
                return "images/building/building16.jpg";
            } else if (Number(Caesar.City.getCity().BuildingLvl.wall) >= 4) {
                return "images/building/building15.jpg";
            } else if (Number(Caesar.City.getCity().BuildingLvl.wall) >= 1) {
                return "images/building/building14.jpg";
            } else {
                return "images/building/building14.jpg";
            }
        },
        nav_bar: NavBar.Building.Wall,
        getCondetion: function(lvl) {
            var lvl_array_stone = [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22];
            var lvl_array_palace = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.STONE,
                lvl: lvl_array_stone[Math.max(lvl - 1, 1)],
                txt: "المحجر مستوى " + getArabicNumbers(lvl_array_stone[Math.max(lvl - 1, 1)])
            };
            condtions[1] = {
                type: "building",
                building_type: BUILDING_TYPS.PALACE,
                lvl: lvl_array_palace[Math.max(lvl - 1, 1)],
                txt: "القصر  مستوى " + getArabicNumbers(lvl_array_palace[Math.max(lvl - 1, 1)])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        getHitArea: function() {
            var wallLvl = Number(Caesar.City.getCity().BuildingLvl.wall);
            if (wallLvl >= 10) {
                return [20, 50, 20, 165, 244, 271, 357, 326, 582, 425, 582, 308, 357, 201, 287, 141, 244, 71, 202, 141];
            } else if (wallLvl >= 8) {
                return [24, 60, 24, 165, 244, 271, 357, 326, 578, 422, 578, 314, 357, 206, 282, 146, 244, 76, 207, 146];
            } else if (wallLvl >= 4) {
                return [24, 66, 24, 165, 244, 271, 357, 326, 578, 420, 578, 318, 357, 211, 277, 151, 244, 81, 212, 151];
            } else {
                return [24, 76, 24, 165, 244, 271, 357, 326, 576, 418, 576, 328, 357, 216, 244, 186];
            }
        },
        sprit_name: "wall_1",
        getSpriteName: function() {
            if (Number(Caesar.City.getCity().BuildingLvl.wall) >= 10) {
                return "wall_4";
            } else if (Number(Caesar.City.getCity().BuildingLvl.wall) >= 8) {
                return "wall_3";
            } else if (Number(Caesar.City.getCity().BuildingLvl.wall) >= 4) {
                return "wall_2";
            } else if (Number(Caesar.City.getCity().BuildingLvl.wall) >= 1) {
                return "wall_1";
            } else {
                return "wall_0";
            }
        }
    },
    {
        image: "images/stabl_1.png", //market 14 السوق 
        icon: "images/building/building07.jpg",
        nav_bar: NavBar.Building.Market,
        getCondetion: function(lvl) {
            var lvl_array_palace = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.PALACE,
                lvl: lvl_array_palace[lvl],
                txt: "القصر مستوى " + getArabicNumbers(lvl_array_palace[lvl - 1])
            };
            if (lvl < 10) {
                condtions[1] = {
                    type: "people",
                    amount: Math.pow(2, lvl - 1) * 100,
                    txt: " عدد السكان " + getArabicNumbers(Math.max(1, lvl - 2))
                };
            }
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        hitArea: [160, 90, 87, 124, 17, 87, 18, 52, 97, 28, 155, 48],
        sprit_name: "market",

    },

    {
        image: "images/stabl_1.png", //wood 15 غايات 
        icon: "images/building/building19.jpg",
        nav_bar: NavBar.Building.Sawmill,
        res_for_jop: {
            food: "15",
            wood: "10",
            stone: "20",
            metal: "30",
            coin: "0",
            time: 30
        },
        getCondetion: function(lvl) {
            var lvl_array_palace = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.PALACE,
                lvl: lvl_array_palace[lvl],
                txt: "القصر مستوى " + getArabicNumbers(lvl_array_palace[lvl - 1]) + "</li>"
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        hitArea: [173, 97, 97, 124, 30, 84, 59, 56, 108, 8, 158, 40]
    },
    {
        image: "images/stabl_1.png", // farm 16 مزارع 
        icon: "images/building/building18.jpg",
        nav_bar: NavBar.Building.Farm,
        res_for_jop: {
            food: "10",
            wood: "20",
            stone: "30",
            metal: "15",
            coin: "0",
            time: 30
        },
        getCondetion: function(lvl) {
            var lvl_array_palace = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.PALACE,
                lvl: lvl_array_palace[lvl],
                txt: "القصر مستوى " + getArabicNumbers(lvl_array_palace[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        hitArea: [333, 116, 164, 204, 7, 134, 152, 12, 244, 55]
    },
    {
        image: "images/stabl_1.png", //mine 17 مناجم 
        icon: "images/building/building21.jpg",
        nav_bar: NavBar.Building.IronMine,
        res_for_jop: {
            food: "20",
            wood: "30",
            stone: "15",
            metal: "10",
            coin: "0",
            time: 30
        },
        getCondetion: function(lvl) {
            var lvl_array_palace = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.PALACE,
                lvl: lvl_array_palace[lvl],
                txt: "القصر مستوى " + getArabicNumbers(lvl_array_palace[lvl - 1])
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        hitArea: [349, 130, 178, 236, 4, 145, 173, 16, 287, 43]
    },
    {
        image: "images/stabl_1.png", //stone 18 محاجر  
        icon: "images/building/building20.jpg",
        nav_bar: NavBar.Building.Quarry,
        res_for_jop: {
            food: "30",
            wood: "15",
            stone: "10",
            metal: "20",
            coin: "0",
            time: 30
        },
        getCondetion: function(lvl) {
            var lvl_array_palace = [1, 1, 1, 1, 5, 5, 5, 5, 5, 9, 11, 11, 11, 11, 15, 15, 15, 15, 19, 19, 21, 21, 21, 21, 25, 25, 25, 25, 29, 29];
            var condtions = [];
            condtions[0] = {
                type: "building",
                building_type: BUILDING_TYPS.PALACE,
                lvl: lvl_array_palace[lvl],
                txt: "القصر مستوى " + getArabicNumbers(lvl_array_palace[lvl - 1]) + "</li>"
            };
            return condtions;
        },
        getTime: function(lvl) {
            return lvl * 3 * 60;
        },
        hitArea: [297, 114, 200, 194, 94, 190, 16, 101, 51, 21, 206, 15]
    },
    {
        image: "images/stabl_1.png", //seaport 19 الميناء  
        title: "الميناء",
        ar_title: "الميناء",
        en_title: "Seaport",
        icon: "images/building/building20.jpg",
        nav_bar: [],
        func: "",
        paragraph: "مبنى رمزي؛ لا توجد وظائف بحرية مفعلة",
        getCondetion: function(lvl) {
            var condtions = [];
            return condtions;
        },
        getTime: function(lvl) {
            return 0;
        },
        hitArea: [129, 3, 41, 59, 2, 163, 60, 191, 110, 176, 201, 178, 290, 135, 257, 55]
    },
    {
        image: "images/stabl_1.png", //lighthouse 20 المنارة  
        title: "المنارة",
        ar_title: "المنارة",
        en_title: "Lighthouse",
        icon: "images/building/building20.jpg",
        nav_bar: [],
        func: "",
        paragraph: "مبنى رمزي؛ لا توجد وظائف بحرية مفعلة",
        getCondetion: function(lvl) {
            var condtions = [];
            return condtions;
        },
        getTime: function(lvl) {
            return 0;
        },
        hitArea: [109, 283, 1, 280, 3, 235, 19, 226, 22, 136, 33, 139, 34, 8, 73, 8, 82, 137, 95, 174, 106, 217]
    }

];

Caesar.Building.getJsonData = function() {
    return $.getJSON(`js${JS_VERSION}/json/building/${UserLag.language}.json`, function(BuildingText) {
        BuildingConstData[BUILDING_TYPS.SPACE].title = BuildingText[BUILDING_TYPS.SPACE].name;

        BuildingConstData[BUILDING_TYPS.COTTAGE].title = BuildingText[BUILDING_TYPS.COTTAGE].name;
        BuildingConstData[BUILDING_TYPS.COTTAGE].func = BuildingText[BUILDING_TYPS.COTTAGE].func;
        BuildingConstData[BUILDING_TYPS.COTTAGE].functionDesc = BuildingText[BUILDING_TYPS.COTTAGE].functionDesc;

        BuildingConstData[BUILDING_TYPS.STORE].title = BuildingText[BUILDING_TYPS.STORE].name;
        BuildingConstData[BUILDING_TYPS.STORE].func = BuildingText[BUILDING_TYPS.STORE].func;
        BuildingConstData[BUILDING_TYPS.STORE].functionDesc = BuildingText[BUILDING_TYPS.STORE].functionDesc;

        BuildingConstData[BUILDING_TYPS.BARRACKS].title = BuildingText[BUILDING_TYPS.BARRACKS].name;
        BuildingConstData[BUILDING_TYPS.BARRACKS].func = BuildingText[BUILDING_TYPS.BARRACKS].func;
        BuildingConstData[BUILDING_TYPS.BARRACKS].functionDesc = BuildingText[BUILDING_TYPS.BARRACKS].functionDesc;

        BuildingConstData[BUILDING_TYPS.STABL].title = BuildingText[BUILDING_TYPS.STABL].name;
        BuildingConstData[BUILDING_TYPS.STABL].func = BuildingText[BUILDING_TYPS.STABL].func;
        BuildingConstData[BUILDING_TYPS.STABL].functionDesc = BuildingText[BUILDING_TYPS.STABL].functionDesc;

        BuildingConstData[BUILDING_TYPS.WORKSHOP].title = BuildingText[BUILDING_TYPS.WORKSHOP].name;
        BuildingConstData[BUILDING_TYPS.WORKSHOP].func = BuildingText[BUILDING_TYPS.WORKSHOP].func;
        BuildingConstData[BUILDING_TYPS.WORKSHOP].functionDesc = BuildingText[BUILDING_TYPS.WORKSHOP].functionDesc;

        BuildingConstData[BUILDING_TYPS.THEATER].title = BuildingText[BUILDING_TYPS.THEATER].name;
        BuildingConstData[BUILDING_TYPS.THEATER].func = BuildingText[BUILDING_TYPS.THEATER].func;
        BuildingConstData[BUILDING_TYPS.THEATER].functionDesc = BuildingText[BUILDING_TYPS.THEATER].functionDesc;

        BuildingConstData[BUILDING_TYPS.STATION].title = BuildingText[BUILDING_TYPS.STATION].name;
        BuildingConstData[BUILDING_TYPS.STATION].func = BuildingText[BUILDING_TYPS.STATION].func;
        BuildingConstData[BUILDING_TYPS.STATION].functionDesc = BuildingText[BUILDING_TYPS.STATION].functionDesc;

        BuildingConstData[BUILDING_TYPS.UNIVERSITY].title = BuildingText[BUILDING_TYPS.UNIVERSITY].name;
        BuildingConstData[BUILDING_TYPS.UNIVERSITY].func = BuildingText[BUILDING_TYPS.UNIVERSITY].func;
        BuildingConstData[BUILDING_TYPS.UNIVERSITY].functionDesc = BuildingText[BUILDING_TYPS.UNIVERSITY].functionDesc;

        BuildingConstData[BUILDING_TYPS.ACADEMY].title = BuildingText[BUILDING_TYPS.ACADEMY].name;
        BuildingConstData[BUILDING_TYPS.ACADEMY].func = BuildingText[BUILDING_TYPS.ACADEMY].func;
        BuildingConstData[BUILDING_TYPS.ACADEMY].functionDesc = BuildingText[BUILDING_TYPS.ACADEMY].functionDesc;

        BuildingConstData[BUILDING_TYPS.WORSHIP].title = BuildingText[BUILDING_TYPS.WORSHIP].name;
        BuildingConstData[BUILDING_TYPS.WORSHIP].func = BuildingText[BUILDING_TYPS.WORSHIP].func;
        BuildingConstData[BUILDING_TYPS.WORSHIP].functionDesc = BuildingText[BUILDING_TYPS.WORSHIP].functionDesc;

        BuildingConstData[BUILDING_TYPS.HOSPITAL].title = BuildingText[BUILDING_TYPS.HOSPITAL].name;
        BuildingConstData[BUILDING_TYPS.HOSPITAL].func = BuildingText[BUILDING_TYPS.HOSPITAL].func;
        BuildingConstData[BUILDING_TYPS.HOSPITAL].functionDesc = BuildingText[BUILDING_TYPS.HOSPITAL].functionDesc;

        BuildingConstData[BUILDING_TYPS.PALACE].title = BuildingText[BUILDING_TYPS.PALACE].name;
        BuildingConstData[BUILDING_TYPS.PALACE].func = BuildingText[BUILDING_TYPS.PALACE].func;
        BuildingConstData[BUILDING_TYPS.PALACE].functionDesc = BuildingText[BUILDING_TYPS.PALACE].functionDesc;

        BuildingConstData[BUILDING_TYPS.WALL].title = BuildingText[BUILDING_TYPS.WALL].name;
        BuildingConstData[BUILDING_TYPS.WALL].func = BuildingText[BUILDING_TYPS.WALL].func;
        BuildingConstData[BUILDING_TYPS.WALL].functionDesc = BuildingText[BUILDING_TYPS.WALL].functionDesc;

        BuildingConstData[BUILDING_TYPS.MARKET].title = BuildingText[BUILDING_TYPS.MARKET].name;
        BuildingConstData[BUILDING_TYPS.MARKET].func = BuildingText[BUILDING_TYPS.MARKET].func;
        BuildingConstData[BUILDING_TYPS.MARKET].functionDesc = BuildingText[BUILDING_TYPS.MARKET].functionDesc;

        BuildingConstData[BUILDING_TYPS.WOOD].title = BuildingText[BUILDING_TYPS.WOOD].name;
        BuildingConstData[BUILDING_TYPS.WOOD].func = BuildingText[BUILDING_TYPS.WOOD].func;
        BuildingConstData[BUILDING_TYPS.WOOD].functionDesc = BuildingText[BUILDING_TYPS.WOOD].functionDesc;

        BuildingConstData[BUILDING_TYPS.FARM].title = BuildingText[BUILDING_TYPS.FARM].name;
        BuildingConstData[BUILDING_TYPS.FARM].func = BuildingText[BUILDING_TYPS.FARM].func;
        BuildingConstData[BUILDING_TYPS.FARM].functionDesc = BuildingText[BUILDING_TYPS.FARM].functionDesc;

        BuildingConstData[BUILDING_TYPS.MINE].title = BuildingText[BUILDING_TYPS.MINE].name;
        BuildingConstData[BUILDING_TYPS.MINE].func = BuildingText[BUILDING_TYPS.MINE].func;
        BuildingConstData[BUILDING_TYPS.MINE].functionDesc = BuildingText[BUILDING_TYPS.MINE].functionDesc;

        BuildingConstData[BUILDING_TYPS.STONE].title = BuildingText[BUILDING_TYPS.STONE].name;
        BuildingConstData[BUILDING_TYPS.STONE].func = BuildingText[BUILDING_TYPS.STONE].func;
        BuildingConstData[BUILDING_TYPS.STONE].functionDesc = BuildingText[BUILDING_TYPS.STONE].functionDesc;


        Caesar.TimedTask.refreshListView();


    });
};







/*
 * 
 *   Variable holds all  building on floor
 */

var BuildingOnFloor = {};

const X_GRID = 128;
const Y_GRID = 64;

function MouseOverBuilding() {
    if (this.setAlpha) {
        this.setAlpha(0.8);
    } else if (this.attr) {
        this.attr({
            alpha: 0.8
        });
    }
}

function MouseOutBuilding() {
    if (this.setAlpha) {
        this.setAlpha(1.0);
    } else if (this.attr) {
        this.attr({
            alpha: 1.0
        });
    }
}

function building_title(x, y, place) {
    return Caesar.GE.CityScene.add.text(x + 16, y + 32, BuildingConstData[Caesar.City.getCity().BuildingType[place]].title, Caesar.GE.TextConfig);
}

function building_lvl_lable(x, y, place) {
    if (!BuildingOnFloor[place])
        return;
    var lvl = Number(Caesar.City.getCity().BuildingLvl[place]);
    if (lvl == 0)
        return;

    var baseDepth = (BuildingOnFloor[place] && BuildingOnFloor[place].depth) ? BuildingOnFloor[place].depth : 100;

    // Authentic Call of Roma: badge placed cleanly at front base of building
    var isFixed = (place === "palace" || place === "wall" || place === "farm" || place === "mine" || place === "stone" || place === "wood");
    var badgeX = isFixed ? x : (x + 64);
    var badgeY = isFixed ? y : (y + 32);

    if (place === "palace") {
        badgeX = 416 + 128;
        badgeY = 12 + 130;
    }

    if (BuildingOnFloor[place].LvlText && BuildingOnFloor[place].LvlText.destroy) {
        BuildingOnFloor[place].LvlText.destroy();
    }
    if (BuildingOnFloor[place].LvlImage && BuildingOnFloor[place].LvlImage.destroy) {
        BuildingOnFloor[place].LvlImage.destroy();
    }

    var badgeKey = (Caesar.GE.CityScene && Caesar.GE.CityScene.textures && Caesar.GE.CityScene.textures.exists('building_level_badge'))
        ? 'building_level_badge'
        : 'building_lvl_lable_2';

    BuildingOnFloor[place].LvlImage = Caesar.GE.CityScene.add.image(badgeX, badgeY, badgeKey)
        .setOrigin(0.5, 0.5)
        .setDisplaySize(20, 22)
        .setDepth(baseDepth + 4)
        .setInteractive({ useHandCursor: true })
        .on("click", function() {
            if (Caesar.GE && typeof Caesar.GE.isModalBlockingCityInput === "function" && Caesar.GE.isModalBlockingCityInput(true)) return;
            buildingClick(place);
        });

    BuildingOnFloor[place].LvlText = Caesar.GE.CityScene.add.text(badgeX, badgeY, lvl, {
        color: '#FFFFFF',
        stroke: '#000000',
        strokeThickness: 2,
        fontStyle: "bold",
        align: "center",
        fontSize: 10
    }).setOrigin(0.5, 0.5).setDepth(baseDepth + 5);

    return BuildingOnFloor[place].LvlImage;
}

function cityBuildingInteractiveConfig(buildingType) {
    var config = { useHandCursor: true };
    var constData = BuildingConstData[buildingType];
    var hitArea = constData && typeof constData.getHitArea === "function"
        ? constData.getHitArea()
        : (constData ? constData.hitArea : null);
    if (Array.isArray(hitArea) && hitArea.length >= 6) {
        config.hitArea = new Phaser.Geom.Polygon(hitArea);
        config.hitAreaCallback = Phaser.Geom.Polygon.Contains;
    }
    return config;
}

Caesar.GE.clearBuildingUpgradeAnimations = function(bObj) {
    if (!bObj)
        return;
    if (bObj.BuildingAni) {
        for (var ii in bObj.BuildingAni) {
            if (bObj.BuildingAni[ii] && bObj.BuildingAni[ii].destroy)
                bObj.BuildingAni[ii].destroy();
        }
    }
    bObj.BuildingAni = [];
};

Caesar.GE.clearBuildingAmbientAnimations = function(bObj) {
    if (!bObj)
        return;
    if (bObj.AmbientTimers) {
        for (var ti in bObj.AmbientTimers) {
            if (bObj.AmbientTimers[ti] && bObj.AmbientTimers[ti].remove)
                bObj.AmbientTimers[ti].remove(false);
        }
    }
    bObj.AmbientTimers = [];
    if (bObj.AmbientAni) {
        for (var ai in bObj.AmbientAni) {
            if (bObj.AmbientAni[ai] && bObj.AmbientAni[ai].destroy)
                bObj.AmbientAni[ai].destroy();
        }
    }
    bObj.AmbientAni = [];
};

Caesar.GE.refreshCityBuildingAnimations = function() {
    if (!BuildingOnFloor)
        return;
    for (var place in BuildingOnFloor) {
        if (Object.prototype.hasOwnProperty.call(BuildingOnFloor, place))
            building_hammer_animate(place);
    }
};

function pushBuilderSprite(bObj, scene, x, y, textureKey, animKey, delay, depth) {
    bObj.BuildingAni.push(scene.add.sprite(x, y, textureKey)
        .playAfterDelay(animKey, delay || 0)
        .setOrigin(0, 0)
        .setDepth(depth));
}

function building_hammer_animate(BuildingPlace) {
    if (!BuildingOnFloor || !BuildingOnFloor[BuildingPlace] || !Caesar.GE || !Caesar.GE.CityScene)
        return;

    var bObj = BuildingOnFloor[BuildingPlace];
    Caesar.GE.clearBuildingUpgradeAnimations(bObj);

    if (typeof isUpgradingNow === "function" && !isUpgradingNow(BuildingPlace))
        return;

    var scene = Caesar.GE.CityScene;
    var x = bObj.x;
    var y = bObj.y;
    var baseDepth = (bObj.depth !== undefined) ? bObj.depth : (Math.floor(y) + 20);

    if (BuildingPlace === "palace") {
        // Call of Roma TownHall construction scaffolding (UpgradingPalaceSupU/D + 4 builders)
        bObj.BuildingAni.push(scene.add.image(x + 56, y + 42, "UpgradingPalaceSupU")
            .setOrigin(0, 0).setDepth(baseDepth - 1));
        bObj.BuildingAni.push(scene.add.image(x + 56, y + 42, "UpgradingPalaceSupD")
            .setOrigin(0, 0).setDepth(baseDepth + 1));
        pushBuilderSprite(bObj, scene, x + 56, y + 114, "UpgradingLaborL", "UpgradingLaborL.A", 0, baseDepth + 2);
        pushBuilderSprite(bObj, scene, x + 120, y + 125, "UpgradingLaborR", "UpgradingLaborR.A", 160, baseDepth + 2);
        pushBuilderSprite(bObj, scene, x + 178, y + 114, "UpgradingLaborR", "UpgradingLaborR.A", 320, baseDepth + 2);
        pushBuilderSprite(bObj, scene, x + 208, y + 99, "UpgradingLaborR", "UpgradingLaborR.A", 480, baseDepth + 2);
        return;
    }

    if (BuildingPlace === "wall") {
        // Call of Roma Wall.initAni() builder positions along parapet
        pushBuilderSprite(bObj, scene, x + 12, y + 135, "UpgradingLaborL", "UpgradingLaborL.A", 0, baseDepth + 2);
        pushBuilderSprite(bObj, scene, x + 52, y + 155, "UpgradingLaborL", "UpgradingLaborL.A", 150, baseDepth + 2);
        pushBuilderSprite(bObj, scene, x + 204, y + 237, "UpgradingLaborL", "UpgradingLaborL.A", 300, baseDepth + 2);
        pushBuilderSprite(bObj, scene, x + 244, y + 257, "UpgradingLaborL", "UpgradingLaborL.A", 450, baseDepth + 2);
        return;
    }

    if (BuildingPlace === "farm") {
        pushBuilderSprite(bObj, scene, x + 25, y + 60, "UpgradingLaborR", "UpgradingLaborR.A", 0, baseDepth + 2);
        pushBuilderSprite(bObj, scene, x + 80, y + 48, "UpgradingLaborR", "UpgradingLaborR.A", 240, baseDepth + 2);
        return;
    }

    if (BuildingPlace === "mine") {
        pushBuilderSprite(bObj, scene, x + 10, y + 48, "UpgradingLaborL", "UpgradingLaborL.A", 0, baseDepth + 2);
        pushBuilderSprite(bObj, scene, x + 80, y + 48, "UpgradingLaborR", "UpgradingLaborR.A", 240, baseDepth + 2);
        return;
    }

    if (BuildingPlace === "stone") {
        pushBuilderSprite(bObj, scene, x + 10, y + 40, "UpgradingLaborL", "UpgradingLaborL.A", 0, baseDepth + 2);
        pushBuilderSprite(bObj, scene, x + 80, y + 40, "UpgradingLaborR", "UpgradingLaborR.A", 240, baseDepth + 2);
        return;
    }

    if (BuildingPlace === "wood") {
        pushBuilderSprite(bObj, scene, x, y + 40, "UpgradingLaborL", "UpgradingLaborL.A", 0, baseDepth + 2);
        pushBuilderSprite(bObj, scene, x + 80, y + 48, "UpgradingLaborR", "UpgradingLaborR.A", 240, baseDepth + 2);
        return;
    }

    // Standard 128x96 town buildings: Call of Roma backFence + frontFence + left/right builders
    bObj.BuildingAni.push(scene.add.image(x, y, "UpgradingFenceU")
        .setOrigin(0, 0).setDepth(baseDepth - 1));
    bObj.BuildingAni.push(scene.add.image(x, y, "UpgradingFenceD")
        .setOrigin(0, 0).setDepth(baseDepth + 1));
    pushBuilderSprite(bObj, scene, x + 12, y + 50, "UpgradingLaborL", "UpgradingLaborL.A", 0, baseDepth + 2);
    pushBuilderSprite(bObj, scene, x + 74, y + 50, "UpgradingLaborR", "UpgradingLaborR.A", 240, baseDepth + 2);
}

var Check = true;

Caesar.GE.attachBuildingAmbientAnimation = function(bObj, spriteKey, x, y, baseDepth) {
    if (!bObj || !Caesar.GE || !Caesar.GE.CityScene)
        return;
    Caesar.GE.clearBuildingAmbientAnimations(bObj);
    var scene = Caesar.GE.CityScene;
    var addAmbSprite = function(ox, oy, textureKey, animKey, delay, depthOffset) {
        var sp = scene.add.sprite(x + ox, y + oy, textureKey)
            .setOrigin(0, 0)
            .setDepth(baseDepth + (depthOffset || 1))
            .playAfterDelay(animKey, delay || 0);
        bObj.AmbientAni.push(sp);
        return sp;
    };

    if (spriteKey === "B1") {
        // House chimney smoke puffs (Call of Roma HouseAniSet: SmokeAni at 40, 0 with cooldown)
        var smoke = addAmbSprite(40, 0, "HouseSmoke", "HouseSmoke.A", Math.floor(Math.random() * 1200), 1);
        smoke.on("animationcomplete", function() {
            if (!smoke.scene || !smoke.active)
                return;
            smoke.setVisible(false);
            if (scene.time && typeof scene.time.delayedCall === "function") {
                bObj.AmbientTimers.push(scene.time.delayedCall(2800 + Math.floor(Math.random() * 1800), function() {
                    if (!smoke.scene || !smoke.active)
                        return;
                    smoke.setVisible(true);
                    smoke.play("HouseSmoke.A");
                }));
            }
        });
    } else if (spriteKey === "B4") {
        // Stable horse standing inside front courtyard paddock of _B4
        addAmbSprite(46, 68, "Horse", "Horse.A", Math.floor(Math.random() * 600), 1);
    } else if (spriteKey === "B5") {
        // Workshop cargo hoist (Call of Roma WorkShopAniSet: elevator at 61, 28)
        addAmbSprite(61, 28, "WorkshopElevator", "WorkshopElevator.A", Math.floor(Math.random() * 400), 1);
    } else if (spriteKey === "B7") {
        // Dak / Embassy roof pennant (Call of Roma DakAniSet: dakflag at 87, 38)
        addAmbSprite(87, 38, "DakFlag", "DakFlag.A", Math.floor(Math.random() * 400), 1);
    } else if (spriteKey === "B9") {
        // Temple twin altar braziers (Call of Roma TempleAniSet: flame at 37,45 and 52,52)
        addAmbSprite(37, 45, "TempleFlame", "TempleFlame.A", 0, 1);
        addAmbSprite(52, 52, "TempleFlame", "TempleFlame.A", 200, 1);
    } else if (spriteKey === "B10") {
        // Plaza / Training field fluttering banners (Call of Roma TrainningFieldAniSet: 40, 25)
        addAmbSprite(40, 25, "PiazzaFlag", "PiazzaFlag.A", Math.floor(Math.random() * 300), 1);
    } else if (spriteKey === "palace") {
        // TownHall twin courtyard fountains (Call of Roma TownhalllBuilding: 25,110 and 85,148)
        addAmbSprite(25, 110, "Fountain", "Fountain.A", 0, 1);
        addAmbSprite(85, 148, "Fountain", "Fountain.A", 180, 1);
    } else if (spriteKey === "mine") {
        // Iron mine twin furnace smoke plumes (Call of Roma IronMineAniSet: 19,-13 and 28,-16)
        addAmbSprite(19, -13, "MineSmoke", "MineSmoke.A", 0, 1);
        addAmbSprite(28, -16, "MineSmoke", "MineSmoke.A", 350, 1);
    }
};

Caesar.GE.AddCityBuilding = function(x, y, BuildingPlace) {
    var bType = (Caesar.City.getCity().BuildingType && Caesar.City.getCity().BuildingType[BuildingPlace] !== undefined)
        ? Number(Caesar.City.getCity().BuildingType[BuildingPlace])
        : 0;
    var constData = BuildingConstData[bType];
    var spriteName = (constData && constData.sprit_name) ? constData.sprit_name : "no_building";
    var interactiveConfig = cityBuildingInteractiveConfig(bType);

    var drawY = (bType && bType !== BUILDING_TYPS.SPACE) ? (y - 32) : y;
    var depth = Math.floor(y) + 20;

    BuildingOnFloor[BuildingPlace] = Caesar.GE.CityScene.add.image(x, drawY, spriteName)
        .setInteractive(interactiveConfig)
        .setOrigin(0, 0)
        .setDepth(depth)
        .on("click", function(p, x_pos, y_pos, event) {
            if (Caesar.GE && typeof Caesar.GE.isModalBlockingCityInput === "function" && Caesar.GE.isModalBlockingCityInput(true)) return;
            if (p && p.event && p.event.target && p.event.target.tagName !== "CANVAS") return;
            if (event && event.stopPropagation) event.stopPropagation();
            buildingClick(BuildingPlace);
        })
        .on(Phaser.Input.Events.GAMEOBJECT_OVER, MouseOverBuilding)
        .on(Phaser.Input.Events.GAMEOBJECT_OUT, MouseOutBuilding);

    BuildingOnFloor[BuildingPlace].BuildingPlace = BuildingPlace;
    BuildingOnFloor[BuildingPlace].setDataEnabled();
    BuildingOnFloor[BuildingPlace].data.set("BuildingPlace", BuildingPlace);

    BuildingOnFloor[BuildingPlace].Lable = building_lvl_lable(x, y, BuildingPlace);
    if (bType && bType !== BUILDING_TYPS.SPACE)
        Caesar.GE.attachBuildingAmbientAnimation(BuildingOnFloor[BuildingPlace], spriteName, x, drawY, depth);
    building_hammer_animate(BuildingPlace);
    return BuildingOnFloor[BuildingPlace];
};

Caesar.GE.AddCityFixedBuilding = function() {

    BuildingOnFloor.palace = Caesar.GE.CityScene.add.image(416, 12, "palace")
        .setInteractive(cityBuildingInteractiveConfig(BUILDING_TYPS.PALACE))
        .setOrigin(0, 0)
        .setDepth(150)
        .on("click", function(p) {
            if (Caesar.GE && typeof Caesar.GE.isModalBlockingCityInput === "function" && Caesar.GE.isModalBlockingCityInput(true)) return;
            if (p && p.event && p.event.target && p.event.target.tagName !== "CANVAS") return;
            buildingClick("palace");
        })
        .on(Phaser.Input.Events.GAMEOBJECT_OVER, MouseOverBuilding)
        .on(Phaser.Input.Events.GAMEOBJECT_OUT, MouseOutBuilding);
    building_lvl_lable(416 + 115, 12 + 65, "palace");
    Caesar.GE.attachBuildingAmbientAnimation(BuildingOnFloor.palace, "palace", 416, 12, 150);
    building_hammer_animate("palace");

    var wallSprite = "wall_0";
    if (BuildingConstData[Caesar.City.getCity().BuildingType["wall"]] && BuildingConstData[Caesar.City.getCity().BuildingType["wall"]].getSpriteName) {
        wallSprite = BuildingConstData[Caesar.City.getCity().BuildingType["wall"]].getSpriteName();
    }
    BuildingOnFloor.wall = Caesar.GE.CityScene.add.image(0, 110, wallSprite)
        .setInteractive(cityBuildingInteractiveConfig(BUILDING_TYPS.WALL))
        .setOrigin(72 / 620, 36 / 430)
        .setDepth(200)
        .on("click", function(obj, p, event) {
            if (Caesar.GE && typeof Caesar.GE.isModalBlockingCityInput === "function" && Caesar.GE.isModalBlockingCityInput(true)) return;
            var pointer = p || obj;
            var evt = (pointer && pointer.event) || event;
            if (evt && evt.target && evt.target.tagName && evt.target.tagName !== "CANVAS") return;
            buildingClick("wall");
        })
        .on(Phaser.Input.Events.GAMEOBJECT_OVER, MouseOverBuilding)
        .on(Phaser.Input.Events.GAMEOBJECT_OUT, MouseOutBuilding);
    building_lvl_lable(80, 230, "wall");
    building_hammer_animate("wall");

    BuildingOnFloor.farm = Caesar.GE.CityScene.add.image(0, 273, "farm")
        .setInteractive({ useHandCursor: true })
        .setOrigin(48 / 176, 0)
        .setDepth(350)
        .on("click", function(p) {
            if (Caesar.GE && typeof Caesar.GE.isModalBlockingCityInput === "function" && Caesar.GE.isModalBlockingCityInput(true)) return;
            if (p && p.event && p.event.target && p.event.target.tagName !== "CANVAS") return;
            buildingClick("farm");
        })
        .on(Phaser.Input.Events.GAMEOBJECT_OVER, MouseOverBuilding)
        .on(Phaser.Input.Events.GAMEOBJECT_OUT, MouseOutBuilding);
    building_lvl_lable(45, 305, "farm");
    building_hammer_animate("farm");

    BuildingOnFloor.mine = Caesar.GE.CityScene.add.image(810, 25, "mine")
        .setInteractive({ useHandCursor: true })
        .setOrigin(0, 0)
        .setDepth(90)
        .on("click", function(p) {
            if (Caesar.GE && typeof Caesar.GE.isModalBlockingCityInput === "function" && Caesar.GE.isModalBlockingCityInput(true)) return;
            if (p && p.event && p.event.target && p.event.target.tagName !== "CANVAS") return;
            buildingClick("mine");
        })
        .on(Phaser.Input.Events.GAMEOBJECT_OVER, MouseOverBuilding)
        .on(Phaser.Input.Events.GAMEOBJECT_OUT, MouseOutBuilding);
    building_lvl_lable(850, 55, "mine");
    Caesar.GE.attachBuildingAmbientAnimation(BuildingOnFloor.mine, "mine", 810, 25, 90);
    building_hammer_animate("mine");

    BuildingOnFloor.stone = Caesar.GE.CityScene.add.image(600, 5, "stone")
        .setInteractive({ useHandCursor: true })
        .setOrigin(0, 0)
        .setDepth(70)
        .on("click", function(p) {
            if (Caesar.GE && typeof Caesar.GE.isModalBlockingCityInput === "function" && Caesar.GE.isModalBlockingCityInput(true)) return;
            if (p && p.event && p.event.target && p.event.target.tagName !== "CANVAS") return;
            buildingClick("stone");
        })
        .on(Phaser.Input.Events.GAMEOBJECT_OVER, MouseOverBuilding)
        .on(Phaser.Input.Events.GAMEOBJECT_OUT, MouseOutBuilding);
    building_lvl_lable(650, 35, "stone");
    building_hammer_animate("stone");

    BuildingOnFloor.wood = Caesar.GE.CityScene.add.image(860, 148, "wood")
        .setInteractive({ useHandCursor: true })
        .setOrigin(0, 0)
        .setDepth(220)
        .on("click", function(p) {
            if (Caesar.GE && typeof Caesar.GE.isModalBlockingCityInput === "function" && Caesar.GE.isModalBlockingCityInput(true)) return;
            if (p && p.event && p.event.target && p.event.target.tagName !== "CANVAS") return;
            buildingClick("wood");
        })
        .on(Phaser.Input.Events.GAMEOBJECT_OVER, MouseOverBuilding)
        .on(Phaser.Input.Events.GAMEOBJECT_OUT, MouseOutBuilding);
    building_lvl_lable(900, 180, "wood");
    building_hammer_animate("wood");
};

Caesar.GE.TextConfig = {
    color: '#FFFFFF',
    stroke: '#000000',
    strokeThickness: 3,
    fontStyle: "bold",
    align: "center",
    fontSize: 14,
    fixedWidth: 100,
    fixedHeight: 24,
    backgroundColor: "#000000",
    padding: {
        y: 5
    }
};

function fillCityWithBuilding() {
    if (Caesar.GE && typeof Caesar.GE.isSceneSleeping === "function" && Caesar.GE.isSceneSleeping(Caesar.GE.CityScene)) {
        Caesar.GE.CityDirty = true;
        return;
    }
    if (Caesar.GE.CityScene && Caesar.GE.CityScene.cityBackground && Caesar.GE.CityScene.cityBackground.scene && Caesar.GE.CityScene.cityBackground.scene.sys && typeof Caesar.GE.CityScene.cityBackground.setTexture === "function") {
        var cLvl = Number(Caesar.CurrentCity && Caesar.CurrentCity.City ? Caesar.CurrentCity.City.lvl : 0);
        var curBgKey = "city_floor";
        if (cLvl > 2) curBgKey = "town_bg_3";
        else if (cLvl > 1) curBgKey = "town_bg_2";
        else if (cLvl > 0) curBgKey = "town_bg_1";
        var bgBounds = (Caesar.GE && Caesar.GE.CITY_BG_BOUNDS) || { left: -275.81, top: -203.23, width: 1548.39, height: 870.97 };
        var applyCityBgTexture = function(targetKey) {
            if (Caesar.GE.CityScene && Caesar.GE.CityScene.cityBackground && Caesar.GE.CityScene.cityBackground.scene && Caesar.GE.CityScene.cityBackground.scene.sys && typeof Caesar.GE.CityScene.cityBackground.setTexture === "function") {
                Caesar.GE.CityScene.cityBackground.setTexture(targetKey);
                if (typeof Caesar.GE.CityScene.cityBackground.setPosition === "function") {
                    Caesar.GE.CityScene.cityBackground.setPosition(bgBounds.left, bgBounds.top);
                }
                if (typeof Caesar.GE.CityScene.cityBackground.setDisplaySize === "function") {
                    Caesar.GE.CityScene.cityBackground.setDisplaySize(bgBounds.width, bgBounds.height);
                }
            }
        };
        var bgTexMgr = Caesar.GE.CityScene.textures || (Caesar.GE.Game && Caesar.GE.Game.textures);
        if (!bgTexMgr || typeof bgTexMgr.exists !== "function" || bgTexMgr.exists(curBgKey) || typeof Caesar.GE.ensureCityBackground !== "function") {
            applyCityBgTexture(curBgKey);
        } else {
            Caesar.GE.ensureCityBackground(curBgKey, function(loadedKey) {
                var latestLvl = Number(Caesar.CurrentCity && Caesar.CurrentCity.City ? Caesar.CurrentCity.City.lvl : 0);
                var latestKey = typeof Caesar.GE.CITY_BG_KEY_FOR_LVL === "function" ? Caesar.GE.CITY_BG_KEY_FOR_LVL(latestLvl) : curBgKey;
                if (loadedKey && loadedKey === latestKey) {
                    applyCityBgTexture(loadedKey);
                }
            });
        }
    }
    for (var prop in BuildingOnFloor) {
        BuildingOnFloor[prop].destroy();
        if (BuildingOnFloor[prop].LvlImage)
            BuildingOnFloor[prop].LvlImage.destroy();
        if (BuildingOnFloor[prop].LvlText)
            BuildingOnFloor[prop].LvlText.destroy();
        Caesar.GE.clearBuildingUpgradeAnimations(BuildingOnFloor[prop]);
        Caesar.GE.clearBuildingAmbientAnimations(BuildingOnFloor[prop]);
        delete BuildingOnFloor[prop];
    }

    if (!Caesar.City.getCity().BuildingType) {
        if (Check)
            Caesar.City.getCityBuilding().done(function() {
                fillCityWithBuilding();
            });
        Check = false;
        return;
    }

    Caesar.GE.AddCityFixedBuilding();

    // Authentic Call of Roma 20 Base Slots
    Caesar.GE.AddCityBuilding(416, 272, "under_palace_1");  // COR p: 0
    Caesar.GE.AddCityBuilding(256, 32,  "under_palace_2");  // COR p: 1
    Caesar.GE.AddCityBuilding(384, 32,  "under_palace_3");  // COR p: 2
    Caesar.GE.AddCityBuilding(320, 64,  "under_palace_4");  // COR p: 3
    Caesar.GE.AddCityBuilding(160, 80,  "under_palace_5");  // COR p: 4
    Caesar.GE.AddCityBuilding(320, 0,   "under_palace_6");  // COR p: 5
    Caesar.GE.AddCityBuilding(96,  112, "under_palace_7");  // COR p: 6
    Caesar.GE.AddCityBuilding(685, 80,  "under_palace_8");  // COR p: 7
    Caesar.GE.AddCityBuilding(745, 112, "under_palace_9");  // COR p: 8
    Caesar.GE.AddCityBuilding(224, 112, "under_palace_10"); // COR p: 9
    Caesar.GE.AddCityBuilding(160, 144, "under_palace_11"); // COR p: 10
    Caesar.GE.AddCityBuilding(288, 144, "under_palace_12"); // COR p: 11

    Caesar.GE.AddCityBuilding(224, 176, "light_house_1");  // COR p: 12
    Caesar.GE.AddCityBuilding(640, 160, "light_house_2");  // COR p: 13
    Caesar.GE.AddCityBuilding(576, 192, "light_house_3");  // COR p: 14
    Caesar.GE.AddCityBuilding(704, 192, "light_house_4");  // COR p: 15
    Caesar.GE.AddCityBuilding(640, 224, "light_house_5");  // COR p: 16
    Caesar.GE.AddCityBuilding(416, 208, "light_house_6");  // COR p: 17
    Caesar.GE.AddCityBuilding(352, 240, "light_house_7");  // COR p: 18
    Caesar.GE.AddCityBuilding(480, 240, "light_house_8");  // COR p: 19

    var currentCity = (Caesar.CurrentCity && Caesar.CurrentCity.City)
        ? Caesar.CurrentCity.City
        : (Caesar.City && typeof Caesar.City.getCity === "function" && Caesar.City.getCity() ? Caesar.City.getCity().City : null);
    var cityLvl = currentCity ? Number(currentCity.lvl || 0) : 0;

    if (cityLvl > 0)
        fillCityLvl_1();
    if (cityLvl > 1)
        fillCityLvl_2();
    if (cityLvl > 2)
        fillCityLvl_3();

    // Preserve any existing extra buildings gracefully
    var extraSlots = {
        "light_house_9": [745, 40],
        "light_house_10": [810, 70],
        "hill_5": [224, 240],
        "hill_6": [288, 208],
        "above_palace_5": [480, 0],
        "above_palace_6": [544, 32]
    };
    for (var es in extraSlots) {
        if (Caesar.City.getCity().BuildingLvl && Number(Caesar.City.getCity().BuildingLvl[es]) > 0) {
            Caesar.GE.AddCityBuilding(extraSlots[es][0], extraSlots[es][1], es);
        }
    }

    if (typeof Animation !== "undefined" && typeof Animation.refreshLevelEffects === "function")
        Animation.refreshLevelEffects(cityLvl);

    if (currentCity && currentCity.food)
        Animation.cityProductionRate();

    for (var BuildingPlace in BuildingOnFloor) {
        BuildingOnFloor[BuildingPlace].setDataEnabled();
        BuildingOnFloor[BuildingPlace].data.set("BuildingPlace", BuildingPlace);
    }
    Caesar.GE.CityDirty = false;
    Caesar.GE.LastCityIdRendered = currentCity ? Number(currentCity.id_city || 0) : 0;
}

function fillCityLvl_1() {
    Caesar.GE.AddCityBuilding(288, 272, "hill_1"); // COR p: 20
    Caesar.GE.AddCityBuilding(32,  144, "hill_2"); // COR p: 21
    Caesar.GE.AddCityBuilding(96,  176, "hill_3"); // COR p: 22
    Caesar.GE.AddCityBuilding(160, 208, "hill_4"); // COR p: 23
}

function fillCityLvl_2() {
    Caesar.GE.AddCityBuilding(416, 336, "under_wall_1"); // COR p: 24
    Caesar.GE.AddCityBuilding(352, 304, "under_wall_2"); // COR p: 25
    Caesar.GE.AddCityBuilding(544, 272, "under_wall_3"); // COR p: 26
    Caesar.GE.AddCityBuilding(480, 304, "under_wall_4"); // COR p: 27
}

function fillCityLvl_3() {
    Caesar.GE.AddCityBuilding(768, 224, "above_palace_1"); // COR p: 28
    Caesar.GE.AddCityBuilding(704, 256, "above_palace_2"); // COR p: 29
    Caesar.GE.AddCityBuilding(608, 304, "above_palace_3"); // COR p: 30
    Caesar.GE.AddCityBuilding(544, 336, "above_palace_4"); // COR p: 31
}


