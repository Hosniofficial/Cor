var FIXED_WORLD_UNIT = [];
var ALL_WORLD_CITY = [];
var WORLD_ALL_UNIT = [];
var Caesar = {};
Caesar.MAX_SCREEN_WIDTH = $(document).width();
Caesar.MAX_SCREEN_HEIGHT = $(document).height();
Caesar.worldAllUnits = new Array(500 * 500);
Caesar.Player = {};
Caesar.DPlayer = {
    Player: {},
    GuildData: {},
    PlayerState: {},
    PlayerEdu: {},
    Items: {},
    City: {},
    Heros: [],
    Equip: []
};
Caesar.World = {};
Caesar.Ui = {};
Caesar.Ui.Select = {};
Caesar.World.Province = {};
Caesar.World.Map = {};
Caesar.MenuList = {};
Caesar.Building = {};
Caesar.Building.Palace = {};
Caesar.Building.Theater = {};
Caesar.Animation = {};
Caesar.WsLib = {};
Caesar.Contribute = {};
Caesar.Hero = {};
Caesar.CurrentHero = {};
Caesar.NextHero = {};
Caesar.Army = {};
Caesar.Equip = {};
Caesar.Item = {};
Caesar.Guild = {
    GuildData: {},
    LeaderName: "",
    prizeShare: 0,
    Allay: [],
    Invetaions: [],
    Requests: [],
    MemberList: []
};

Caesar.CurrentWorldUnit = {
    AttackQueList: [],
    Army: {
        army_a: 0,
        army_b: 0,
        army_c: 0,
        army_d: 0,
        army_e: 0,
        army_f: 0
    },
    EQuip: {
        boot: {},
        armor: {},
        shield: {},
        helmet: {},
        sword: {},
        belt: {},
        necklace: {},
        pendant: {},
        ring: {},
        steed: {}
    },
    xCoord: 0,
    yCoord: 0
};

Caesar.TimedTask = {
    TaskList: {
        Building: {},
        Study: {},
        Army: {},
        Jop: {}
    }

};


Caesar.Battel = {
    Battels: [],
    LeavinHeros: [],
    HeroBack: [],
    HeroGarrison: [],
    SpyingList: [],
    CurrentBattel: {}
};

Caesar.ServerData = {};

Caesar.LBase = {};
Caesar.Config = {
    WsPort: 0,
    WsHost: "",
    JsVersion: "",
    AuthToken: "",
    idServer: 0,
    UserLang: "ar",
    idCities: []
};


Caesar.City = {};
Caesar.CurrentCity = {};



Caesar.BaseData = {};
Caesar.GE = {};

Caesar.GE.CLoadingScene = {};
Caesar.GE.CCityScene = {};
Caesar.GE.CWorldScene = {};

Caesar.GE.LoadingScene = {};
Caesar.GE.CityScene = {};
Caesar.GE.WorldScene = {};

Caesar.World.WorldMapIcon = {};


