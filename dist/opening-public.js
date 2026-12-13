"use strict";

const youngLinHaiStatue = ["image", "assets/homepages/lin-hai-young-statue.webp?v=2", "海外办公室门前，创办人林海的青年半身铜像立在临港广场上。"];
const communityDayChildren = ["lin-chen", "lin-xinyu", "lin-hua"];
const linChildren = ["lin-yi", ...communityDayChildren];
// 公开档案中的年龄以故事开场（2026 年 6 月）为准。
const careerProfiles = {
  "bai-xiaohe": {
    age: 34,
    name: "白小菏", title: "白小菏｜精神科护理 · 京海医疗系统", headline: "精神科护理 · 京海医疗系统",
    location: "中国 · 京海", affiliation: "京海医疗系统护理部", portrait: "bai-xiaohe-id.webp?v=2",
    aliases: ["白小菏", "白小菏 领英", "白小菏 电话", "Bai Xiaohe", "京海医疗系统 精神科护理"],
    sections: [
      {heading: "工作经历", entries: [{
        fields: [["任职机构", "京海医疗系统护理部"], ["岗位", "精神科护理 · 住院夜班机动支援"], ["轮班地点", "由护理部按月派驻成员单位"]],
        links: [["任职机构 · 京海医疗系统", "clinical"]],
      }]},
      {heading: "教育经历", entries: [{
        title: "京海医学院", detail: "护理学 · 本科", date: "2020 年 9 月 — 2024 年 6 月",
      }]},
      {heading: "实习与荣誉", entries: [{
        title: "年度优秀实习医护", organization: "惠民医院", date: "2023 年",
        note: "2023 年在惠民医院完成临床实习，获年度优秀实习医护。",
      }]},
    ],
  },
  "lin-yi": {
    age: 25,
    name: "林一", displayName: "林一 · Lin Yi", title: "林一（Lin Yi）", headline: "2026 届硕士毕业生 · 求职中",
    location: "中国 · 京海", affiliation: "北海大学", portrait: "lin-yi-id.webp",
    contact: ["电话", "liyi"],
    aliases: ["林一", "Lin Yi", "林一 京海"],
    sections: [
      {heading: "教育经历", entries: [
        {title: "北海大学", organization: "北海大学", detail: "国际企业管理硕士", date: "2024 年秋 — 2026 年 6 月"},
        {title: "北桥大学", organization: "北桥大学", detail: "本科", date: "2019 年 — 2023 年"},
      ]},
      {heading: "近期动态", post: {
        text: "研究生毕业，**六月回京海**。",
      }},
    ],
  },
  "lin-chen": {
    age: 20,
    name: "林晨", title: "林晨", portrait: "lin-chen-id.webp", aliases: ["林晨", "Lin Chen", "林晨领英"],
    contact: ["联络电话", "linchen"],
    sections: [
      {heading: "教育经历", entries: [{
        title: "英属哥伦比亚大学", organization: "University of British Columbia",
        detail: "商学学士（BCom）· 在读", date: "2024 年 9 月入学",
      }]},
      {heading: "志愿服务", entries: [{
        title: "义卖物品", note: "社区公益日，义卖活动。",
      }]},
    ],
  },
  "lin-xinyu": {
    age: 19,
    name: "林心雨", title: "林心雨", portrait: "lin-xinyu-id.webp", aliases: ["林心雨", "Lin Xinyu", "林心雨领英"],
    about: "万物有灵，尊重生命。",
    contact: ["联络电话", "xinyu"],
    sections: [
      {heading: "教育经历", entries: [{
        title: "维多利亚大学", organization: "University of Victoria",
        detail: "生物学 · 理学学士（BSc）在读", date: "2025 年 9 月入学",
      }]},
    ],
  },
  "lin-hua": {
    age: 18,
    name: "林画", title: "林画", portrait: "lin-hua-id.webp", aliases: ["林画", "Lin Hua", "林画领英"],
    about: "自由如风",
    contact: ["联络电话", "linhua"],
    sections: [
      {heading: "教育经历", entries: [{
        title: "西蒙菲莎大学", organization: "Simon Fraser University",
        detail: "传播学 · 文学学士（BA）", date: "已获录取，预计 2026 年 9 月入学",
      }]},
    ],
  },
};

const openingInterview = [
  ["00:00", "记者", "你们的成长经历是怎样的，是怎么想到要出海？"],
  ["00:04", "林海", "我俩从小就是一起长大的，我虚长几岁，带着博览一起玩，后来上学，我读书不太行，那时候偶然听说码头那边有很多商人，都赚到了钱，所以自己也想试一试。但博览一直成绩都很好，算是那种“别人家的孩子”。"],
  ["00:24", "林博览", "哈哈，海哥过誉了。那时候，都向往能坐在办公室的职业，我们俩家都是农户出身，我爸觉得，当医生就很好。我考上京海医学院后，他立刻拿着录取通知书去了一趟镇卫生院，为我问毕业后能不能进去工作。但是我不这么想，我觉得当医生不是我的志向，所以后来，就跟着林海哥干了。"],
  ["00:52", "林海", "他爸是真舍不得，每次回去见舅舅，他都带着气的，在舅舅的心里还是那句“万般皆下品，唯有读书高”。他觉得这么好的学历去做生意，可惜了。"],
  ["01:06", "记者", "那你们后来是怎么说服家里人的呢？"],
  ["01:09", "林海", "因为博览真的很能干，我觉得事业是最好的证明。我前期一直在海外忙，国内的事务都悉数交给博览，我俩相互配合，事情很快就做起来了。我记得有一年回去过年，这一路上我还在想，见了舅舅，该怎么跟他交代。结果我刚坐下，他就端出了珍藏多年的茅台啊，脸上也是满足的笑，我心想，这往后的日子，再也不用担心舅舅会因为博览没当成医生，来责难我了。"],
  ["01:42", "林博览", "其实这里面还是有一些故事，我爸脾气很倔，对于我没做医生反而去经商这件事，他一直很有成见，但林海哥的名气实在太响，街坊邻居也都在谈论他的故事，到后来市长都来过家里做客，宣传我们村庄是林海的家乡，甚至发展旅游业、用林氏集团的名声去对外打开家乡农产品的销量，回卫生院的事，他就慢慢不提了。"],
  ["02:12", "记者", "你们在这个企业发展的过程中，遇到了什么困难或者有趣的故事，可以给我们讲讲吗？"],
  ["02:20", "林海", "头两年我在外面什么都敢答应，什么单子都接，但我英文不好，有个客人跟我要一批做服装的深蓝色布，样品他很满意，价也谈好了，临了问我交付时间，June 赶得上吧？我以为是七月，回去给博览打电话，他说，哥，七月是肯定来得及的。"],
  ["02:44", "林博览", "合同的日期稀里糊涂就签在了六月，但实在没想到，人家要的是六月就交付，等到六月日期到了，那批印度人直接来质问物流信息怎么都没发，我们打开合同再一看，天都塌了。"],
  ["03:01", "林海", "这实在怪我。我在海外只能干着急，还好有博览策应。"],
  ["03:06", "林博览", "我几乎是知道的第一时间就赶去工厂找负责人了，当天就起量赶工，在截止日期前一天把货物送到了船上。"],
  ["03:16", "林海", "那阵子临海闹台风，我们谎称货物在海上耽搁了，要求多宽限几日，印度佬张口就是20的折扣，博览出面才解决的这个事情，现在想想当时公司资金很紧张，要是这问题谈不下来，可能就没有今天的林氏集团了。"],
  ["03:36", "记者", "俗话说，打虎亲兄弟，上阵父子兵，林总两人真是强强联手，才有了今天的林氏集团。"],
  ["03:44", "记者", "最后一个问题，林氏集团目前已经是名声在外，对于之后的发展你们有什么规划吗？"],
  ["03:51", "林海", "林氏集团发展到今天，我们两人的运气真的是上乘，站了时代的风口。我觉得未来是年轻人的，我们会鼓励更多的年轻人参与到管理工作上来，往更宽广的领域去探索，不只是做商业层面的"],
  ["04:09", "林博览", "是的，我们在行业前沿放眼去看，智能化几乎已经是必然趋势，那么陈旧的范式一定会被打破，我觉得只有教育，利好人才的储备，才是公司去创新的正确思路。"],
];

const hospitalProfiles = {
  huimin: {
    photoView: "门诊楼外景", searchTerms: ["三甲", "住院部"],
    type: "三级甲等综合医院", services: "综合医疗、住院手术及临床教学",
    summary: "京海市三级甲等综合医院，设综合门诊和住院部，承担医护实习教学。",
    about: [
      "惠民医院是京海市三级甲等综合医院，设综合门诊和住院部。",
      "医院也承担医护实习教学，各科带教组负责实习，培养年轻一代医疗人才。",
    ],
    website: "huimin",
  },
  "first-peoples": {
    photoView: "人民路南门", searchTerms: ["急诊科", "夜诊", "影像检查"],
    type: "综合医院", services: "内科、外科、急诊及医学影像",
    summary: "普通门诊按科室分区接诊，24小时急诊设有独立出入口。",
    about: [
      "普通门诊按科室分区接诊。24小时急诊设有独立出入口。",
      "普通门诊从人民路南门进。夜间急诊请走安平巷入口，入口旁设有临时停车位。",
    ],
    hours: "普通门诊 08:00—17:00，急诊全天开放。",
  },
  "maternal-child": {
    searchTerms: ["产检", "儿保", "儿童发育"],
    type: "妇幼保健机构", services: "产前检查、产后访视、儿童生长发育问诊",
    summary: "提供产前检查、产后访视和儿童生长发育问诊，产后访视时间与产妇及家属约定。",
    about: [
      "孕产保健门诊负责产前检查，产后访视由保健人员与产妇及其家属约定时间。家长可带上孩子的相关身份证件，到儿童保健门诊咨询。",
      "儿童保健门诊在一楼，产前检查在二楼。推婴儿车的家长可从柳河路正门右侧的坡道进楼。",
    ],
    hours: "周一至周六 08:00—12:00、13:30—17:00。",
  },
  "stomatology": {
    searchTerms: ["牙科", "看牙", "假牙"],
    type: "口腔专科医院", services: "牙体牙髓、儿童口腔及口腔修复",
    summary: "儿童口腔科设独立候诊区，修复科办理牙套取模、试戴和复查。",
    about: [
      "儿童口腔科设有独立候诊区。修复科办理牙套取模、试戴和复查。",
      "初诊请到一楼大厅的分诊台登记。儿童口腔科在二楼，义齿调试和复查在三楼修复科。",
    ],
    hours: "周一至周日 08:30—12:00、13:30—17:30。",
  },
  duan: {
    searchTerms: ["急诊科", "内科", "转院"],
    type: "综合医院", services: "急诊、内外科、住院诊疗",
    summary: "港区急诊设在门诊楼一层，岛上卫生站转来的患者可在服务台登记。",
    about: ["港区急诊接诊点设在门诊楼一层。由岛上卫生站转来的患者，可以在门诊服务台登记转诊单，再到相应科室就诊。"],
  },
  baishawan: {
    searchTerms: ["理疗", "康复训练", "术后恢复", "自理能力"],
    type: "康复医院", services: "术后康复、日常活动能力训练、物理治疗",
    summary: "提供术后康复、日常活动能力训练和物理治疗。",
    about: ["本医院提供术后康复。穿衣、进食或行走有困难的患者，也可来院接受评估和训练。"],
  },
  hebu: {
    searchTerms: ["慢病", "留院观察", "社区转诊"],
    type: "综合医院", services: "全科门诊、专科会诊、住院观察、慢性病诊断",
    summary: "提供全科门诊、专科会诊和慢性病诊断，需要连续观察的患者可安排住院。",
    about: ["居民初诊、复诊均可到全科门诊挂号。由社区卫生站预约专科会诊的，到门诊服务台报到。需要连续观察的患者，可由接诊医生安排住院。"],
  },
  beijia: {
    searchTerms: ["内科", "转院", "体检中心"],
    type: "综合医院", services: "内外科门诊、住院诊疗、体检化验",
    summary: "设内外科门诊，提供住院诊疗和体检化验，接收市内转诊。",
    about: ["门诊楼内设内外科诊室、体检窗口和住院登记。由市内其他医院转来的患者，请携转诊单到服务台核对接收科室。已安排住院的，到登记处办理入院手续。"],
  },
  qingshan: {
    photoView: "东院区住院部", searchTerms: ["精神科", "精神卫生", "精神病院", "精神疾病康复"],
    type: "疗养机构", services: "精神康复、住院照护",
    summary: "东院区住院部提供精神康复与住院照护。",
    about: ["东院区住院部提供精神康复与住院照护。家属探视请从东门登记，探视时间由患者所在病区安排。"],
    website: "directory",
  },
  songqiao: {
    photoView: "南院区住院部", searchTerms: ["精神卫生", "精神护理", "精神科护士", "精神病护理", "精神病患者护理", "精神疾病护理", "走路训练", "术后恢复"],
    type: "康复医院", services: "骨科术后康复、步态训练、精神科护理",
    summary: "提供骨科术后康复和步态训练，住院部另为精神疾病患者提供护理。",
    about: ["骨科术后患者可在治疗区练习行走、上下台阶和使用助行器。住院部另为精神疾病患者提供护理，详细请来院咨询。"],
  },
  qinghe: {
    photoView: "北院区住院部", searchTerms: ["老人护理", "老年护理", "养老护理"],
    type: "疗养机构", services: "老年照护、生活能力评估、全天候护理",
    summary: "为长者提供全天候护理，协助进餐、洗漱和日常活动。",
    about: ["病区全天有护理人员值守，白天协助进餐、洗漱和活动，夜班交接时逐一核对需要夜间照护的事项，让家人放心。"],
  },
  nanpu: {
    searchTerms: ["全科门诊", "日间诊疗"],
    type: "综合医院", services: "全科、内科、日间治疗",
    summary: "设全科、内科门诊和日间治疗室，离院前由护士核对下次预约时间。",
    about: ["门诊诊室与日间治疗室相邻，离院前由门诊护士核对下次预约时间。"],
  },
  wangchao: {
    searchTerms: ["儿童门诊", "小儿科", "化验"],
    type: "综合医院", services: "内科、儿科、医学检验",
    summary: "儿科和成人内科分区候诊，服务台可查询复查报告的领取时间。",
    about: ["儿科和成人内科请分区候诊。需要复查的居民可以在服务台查询报告领取时间。"],
  },
  shiwan: {
    searchTerms: ["手部康复", "手部训练", "康复评估"],
    type: "康复医院", services: "手功能训练、作业治疗、康复评定",
    summary: "作业治疗室设有模拟生活区和益智工作台，用于训练日常生活自理能力。",
    about: ["作业治疗室设有模拟生活区和益智工作台，可练习日常生活自理能力。每次阶段评估后，由治疗师记录康复进程并告知家属。"],
  },
};

function installOpeningPublic(sites) {
  sites.campus = {
    domain: "beiqiao-bbs.local", title: "北桥大学校园论坛", skin: "campus-forum",
    keywords: ["北桥大学校园论坛", "北桥论坛"], navigation: [], entryPage: "alumni-photo",
    pages: {
      "alumni-photo": {
        title: "今年新生那个男主持，有对象吗？",
        posts: [
          ["2019-09-03T18:43", "北门烤冷面", "今天新生群那个男主持，人好帅，想认识一下，有人知道他的联系方式吗？",
            ["image", "assets/press/campus-host-2019.webp", "从礼堂后排望过去，穿白衬衫的男主持正拿着话筒报幕。", "uncaptioned"]],
          ["2019-09-03T18:49", "Serendipity", "姐妹，我也蹲一个。"],
          ["2019-09-03T18:56", "贝克街篮球王", "跟我一个专业的。"],
          ["2019-09-03T18:59", "北门烤冷面", "你认识他吗？@贝克街篮球王"],
          ["2019-09-03T19:26", "贝克街篮球王", "别想了姐妹，他是林一，人家的身份你高攀不起"],
          ["2019-09-03T19:30", "北门烤冷面", "啥意思？", null, 7],
          ["2019-09-03T19:36", "贝克街篮球王", "你知道他是林海的儿子吗？",
            ["image", "assets/press/father-son-2014.webp", "2014 年的合照", "uncaptioned"], 8],
          ["2019-09-03T19:39", "北门烤冷面", "对不起，打扰了，他好低调啊。", null, 9],
          ["2019-09-03T19:43", "贝克街篮球王", "因为他跟妈妈生活的。\n林一真是很帅，追他的人从这里排到了法国好吧", null, 10],
        ],
      },
    },
  };
  const whiteTeaBunReview = "每次打包，阿姨给我肉的菜的分开装了，特别仔细。";
  sites.places = {
    domain: "jinghai-places.local", title: "街巷地图", skin: "guide",
    description: "京海街巷的商户地址、来客评价与地图贡献。",
    keywords: ["街巷地图", "松桥路 包子 门店 早餐", "早春包子铺", "地图评论"],
    navigation: [["地点", "places"], ["松桥路早餐", "places/buns"]],
    pages: {
      "": {title: "京海地点簿", blocks: [["link", "松桥路 · 早春包子铺", "places/buns"]]},
      buns: {
        title: PostcodeMap.bunShop.name, byline: "京海 · 早餐店 · 4.8 / 5",
        aliases: ["松桥路", "松桥路 包子", "包子门店", "松桥路早春包子铺", "松桥路包子铺", "热包子"],
        blocks: [
          ["image", PostcodeMap.bunShop.photo, "早高峰时的早春包子铺，松桥路公交站旁。", "storefront"],
          ["fields", [["地址", PostcodeMap.bunShop.address], ["邮编", PostcodeMap.bunShop.postal], ["营业时间", "05:30—11:00，周一休息"], ["招牌", "鲜肉包、笋丁包、小米粥"]]],
          ["h", "食客评论"],
          ["reviews", [
            ["06/22", "三路司机", "★★★★★", "昨天带我爸来。他说十几年前也是这个味道。"],
            ["06/18", "车窗起雾", "★★★★★", "赶第一班车，这家早餐店陪我很多个睡眼朦胧的早上"],
            ["06/12", "小施", "★★★★☆", "鲜肉的好吃。就是来晚了吃不上。"],
            ["06/09", "白茶bxh", "★★★★★", whiteTeaBunReview, "places/white-tea"],
            ["05/28", "松桥老许", "★★★★☆", "早点来，八点以后素包常常买不到。"],
            ["05/10", "两站下车", "★★★★★", "头回来认错了门。旁边那家是卖五金的..."],
          ]],
        ],
      },
      "white-tea": {
        title: "白茶bxh 的地图贡献", byline: "加入于 2021 年 · 公开评价",
        indexed: false,
        blocks: [
          ["contributions", [
            ["惠民医院", "2023/12/22", "★★★★★", "最后一次来交实习手册，带教老师留我们合影，还记得刚来这里时的懵懂和青涩，一晃实习期就结束了，感恩，感谢"],
            [PostcodeMap.bunShop.name, "2026/06/09", "★★★★★", whiteTeaBunReview],
          ]],
        ],
      },
    },
  };

  const honorees = [
    ["急诊医学", ["周惟安", "林龙"]],
    ["临床护理", ["白小菏"]],
    ["内科学", ["徐知遥", "许巍"]],
    ["康复护理", ["陆明珠", "王璐"]],
  ];
  const honoreeCount = honorees.reduce((total, [, names]) => total + names.length, 0);
  sites.huimin = {
    domain: "huimin-hospital.local", title: "京海惠民医院", skin: "clinic",
    description: "惠民医院院务公开、临床教学与年度表彰。",
    keywords: ["惠民医院", "惠民医院 2023 实习 医护 优秀 年度 公示", "惠民医院 教学楼"],
    navigation: [["院务公开", "huimin"]],
    footerLink: ["所属机构 · 京海医疗系统", "clinical"],
    pages: {
      "": {title: "惠民医院 · 院务公开", blocks: [
        ["image", "assets/homepages/huimin-outpatient.webp", "惠民医院门诊楼正门", "outpatient"],
        ["p", "这里展示惠民医院部分院务"],
        ["notices", [
          ["2026-06-15", "east-entrance"],
          ["2024-01-03", "lost-found"],
          ["2023-12-18", "honours-2023"],
        ]],
      ]},
      "east-entrance": {
        title: "关于门诊楼东侧入口临时施工的通知", byline: "惠民医院总务科 · 2026 年 6 月 15 日",
        indexed: false,
        blocks: [
          ["p", "6 月 16 日至 20 日，门诊楼东侧入口更换地砖，期间暂停通行。请从南门进出。造成的不便敬请谅解"],
        ],
      },
      "lost-found": {
        title: "关于教学楼失物招领的通知", byline: "惠民医院教学办公室 · 2024 年 1 月 3 日",
        indexed: false,
        blocks: [
          ["p", "1 月 2 日下午，有同学在教学楼一楼靠窗的长椅上捡到一个公文包，内有证件和现金若干，已交至一楼值班室。请失主在工作日前来领取。"],
        ],
      },
      "honours-2023": {
        title: "2023 年度优秀实习医护公示", byline: "惠民医院教学办公室 · 2023 年 12 月 18 日",
        indexed: false,
        aliases: ["惠民医院 2023", "惠民医院优秀实习生", "2023年度优秀实习医护", "惠民医院 评优 公示"],
        description: "惠民医院教学办公室按轮转专业公布当年度受表彰实习生。",
        blocks: [
          ["p", `经带教组推荐、教学办公室复核，本年度共有 ${honoreeCount} 名实习生获优秀实习医护称号。请于 12 月 22 日下午到教学楼二层领取证书。`],
          ["fields", honorees.map(([subject, names]) => [subject, names.join("、")]), ["轮转专业", "姓名"]],
          ["p", "公示期至 12 月 21 日。如有异议，请在公示期内向教学办公室书面反映。"],
        ],
      },
    },
  };

  const referralIds = new Set(PostcodeMap.destinations.map(place => place.id));
  const hospitals = PostcodeMap.hospitals.map(place => {
    const profile = hospitalProfiles[place.id];
    return {...place, ...profile, mentalHealthReferral: referralIds.has(place.id),
      photoCaption: place.name + " · " + (profile.photoView || "院区外景")};
  });
  sites.clinical = {
    domain: "jinghai-medical.local", title: "京海医疗系统", skin: "clinic",
    description: "京海医疗系统成员医院名录与医疗档案门户。",
    keywords: ["京海医疗系统", "京海医疗系统官网", "下属医院名录", "精神科 精神病院 精神卫生 医院 地址 邮编", "京海医疗门户"],
    navigation: [["首页", "clinical"], ["医院名录", "clinical/directory"], ["档案查询", "clinical/login"]],
    pages: {
      ...sites.clinical?.pages,
      "": {title: "京海医疗系统 · 公共服务", featured: ["huimin", "first-peoples", "maternal-child", "stomatology", "baishawan", "hebu"]},
      directory: {
        title: "成员医院名录",
        aliases: ["京海医疗系统 医院名录", "京海医疗精神病院地址", "精神科 下属医院", "岬汀群岛 合作医院", ...PostcodeMap.destinations.map(place => place.name)],
        members: hospitals.sort((a, b) => a.name.localeCompare(b.name, "zh-CN")),
        description: "按医院名称、地址或服务项目查询成员医院。",
      },
      ...Object.fromEntries(hospitals.map(hospital => [hospital.id, {
        title: hospital.name, description: hospital.summary,
        blocks: [
          ["image", PostcodeMap.entrancePhoto(hospital), hospital.photoCaption],
          ...hospital.about.map(paragraph => ["p", paragraph]),
          ["fields", [["机构类别", hospital.type], ["服务项目", hospital.services],
            ["院区地址", hospital.address, {label: "在地图上打开", destination: "map?" + new URLSearchParams({q: hospital.name})}],
            ...(hospital.hours ? [["门诊时间", hospital.hours]] : [])]],
          ...(hospital.mentalHealthReferral ? [["p", "精神卫生转介申请书可以提前办理，接收日期由医院另行确认。"]] : []),
          ...(hospital.website ? [["link", "医院官网", hospital.website]] : []),
          ["link", "返回成员医院名录", "clinical/directory"],
        ],
      }])),
    },
  };

  sites.people = {
    domain: "jinghai-people.local", title: "京海人物资料库", skin: "encyclopedia",
    description: "收录公开采访中出现的人物，档案附有出处。",
    keywords: ["林氏集团 林家 人物履历", "冯如 创办人 公开履历", "林海 林博览 王多丽 林晨 林心雨 林画"],
    navigation: [],
    pages: {},
  };
  const profiles = {
    "lin-hai": {
      name: "林海", byline: "林氏集团创办人，知名慈善家、企业家",
      introduction: ["京海人，年轻时离乡赴海外经商。创立林氏集团。"],
      facts: [["家乡", "京海"], ["创办企业", "林氏集团"]],
      relations: [["wang-duoli", "妻子"], ["feng-ru", "前妻"], ["lin-chen", "儿子"], ["lin-xinyu", "女儿"], ["lin-hua", "女儿"]],
      source: ["link", "林氏集团官网", "company"],
    },
    "lin-bolan": {
      name: "林博览",
      introduction: ["林海的表弟，曾就读京海医学院。", "林氏集团执行总裁，负责国内投资与经营，并在京海发起公益基金会救助贫困学生。"],
      facts: [["就读院校", "京海医学院"], ["任职机构", "林氏集团"]],
      source: ["link", "林氏集团官网", "company"],
    },
    "feng-ru": {
      name: "冯如", byline: "如初教育创办人",
      facts: [["创办机构", "如初教育"], ["任职机构", "京海如初文化传播有限公司"]],
      relations: [["lin-hai", "前夫"], ["lin-yi", "儿子"], ["feng-ping", "女儿"]],
      experience: "现任京海如初文化传播有限公司负责人。",
      source: ["link", "如初教育 · 机构主页", "feng"],
    },
  };
  const people = {
    "wang-duoli": {name: "王多丽", portrait: "assets/portraits/wang-duoli-v2.webp"},
    "feng-ping": {name: "冯萍", portrait: "assets/portraits/feng-ping.webp"},
  };
  for (const [id, {name}] of Object.entries(profiles)) {
    const portrait = "assets/portraits/" + id + ".webp";
    people[id] = {name, portrait, route: "people/" + id};
  }
  for (const id of linChildren) {
    const profile = careerProfiles[id];
    const portrait = id === "lin-yi" ? profile.portrait : id + ".webp";
    people[id] = {name: profile.name, portrait: "assets/portraits/" + portrait, route: "career/" + id};
  }
  for (const [id, entry] of Object.entries(profiles)) {
    const {name, byline, introduction = []} = entry;
    const {portrait} = people[id];
    const blocks = [["h", "基本信息"], ["fields", [["中文名", name], ...entry.facts]]];
    if (entry.relations) {
      blocks.push(["h", "人物关系"], ["relationships", entry.relations.map(([target, relation]) => [people[target], relation])]);
    }
    if (entry.experience) blocks.push(["h", "人物经历"], ["p", entry.experience]);
    blocks.push(["h", "相关资料"], entry.source);
    sites.people.pages[id] = {
      personName: name, portrait, title: name + "｜公开履历", byline, introduction,
      aliases: [name, name + " 公开履历", name + " 个人资料", name + " " + (byline || introduction.join(" "))],
      description: byline ? name + "，" + byline + "。收录人物经历及可核对的公开来源。" : introduction.join(""),
      blocks,
    };
  }

  Object.assign(sites.company.pages, {
    education: {
      title: "让阅读成为习惯｜林氏集团支持课外教育",
      blocks: [
        ["p", "社区合作办公室"],
        ["p", "周末的阅读课结束后，孩子们仍旧恋恋不舍。"],
        ["p", "这次和如初教育的合作，让更多孩子及其家长意识到课外阅读的重要性，也真正让教育减负不只是一句口号，而是能让孩子们感受到快乐的教育方式。"],
        ["p", "如初教育创办人冯如在采访时表示：“感谢林氏集团对于如初教育的支持与信任，一定和集团一起，把教育做好”"],
        ["p", "集团为课程提供场地和一切费用；如初教育负责教师安排、书单提供及借阅管理。"],
        ["link", "合作机构 · 如初教育", "feng"],
      ],
    },
    offices: {
      title: "在两座港口之间｜走访林氏集团海内外办公室",
      byline: "林氏集团 · 一线走访 · 2026 年 6 月 8 日",
      description: "从京海港的临江办公楼到海外办公室旧址，走访林氏集团的两地团队。",
      aliases: ["林氏集团 办公地点", "林氏集团 海外办公室", "京海港 林氏集团"],
      blocks: [
        ["p", "集团通讯 · 驻站记者手记　2026 年 6 月 8 日"],
        ["office-photo", "office-reporter", "记者在京海港滨水步道。身后高耸的玻璃面楼是集团国内总办公地。"],
        ["h", "京海港 · 临江办公楼"],
        ["p", "从港口沿江步行十分钟，就能看见林氏集团的国内办公室，据传，当年集团创始人就是在这个港口和亲友们告别，出海闯荡，一晃，已经是三十多年过去。"],
        ["p", "朝江的一面多是会议室，另一面则是物流出入口。林氏集团总部的员工就在这栋大楼里，见证着一批批货物从这里流通向世界。"],
        ["office-photo", "office-jinghai", "京海样品室。这里存放着来自各地的样品，其中不乏新潮的创新产品。"],
        ["p", "国内业务由林博览-林总负责。当客人定下一份货物，这样品室就迎来一个新的“客人”，林氏集团以严格的品控和卓越的效率著称，迎来送往间，打出了响当当的名头。"],
        ["quote", "“看着都叫深蓝色的面料，一点色差也可能达不到客户的要求，一个企业的成败正在于每一份订单的细节。”"],
        ["h", "海外港区 · 旧仓库办公楼"],
        ["p", "海外办公室旧址在一座改建的仓库里，颇有点年代感。"],
        ["office-photo", "office-overseas", "海外办公室一览。"],
        ["p", "与大家熟知的影响力不同，林氏集团是从林海在海外创立并逐步扩展到国内的，为了应对时差问题，早些年的员工常常是披星戴月地工作，把内卷的风也吹向海外。"],
        youngLinHaiStatue,
        ["p", "现在，工作生活平衡有了明显的好转，国内同事下班前总会把当天没办完的事逐项写下，海外的同事接力完成。"],
      ],
    },
    brothers: {
      title: "林家兄弟访谈 | 从小镇做题家聊起", byline: "《京海创业口述史》· 早年双人访谈摘编",
      aliases: ["林海", "林博览", "林海 林博览 旧访谈", "林海 年轻 视频", "林氏集团 兄弟 创业", "兄弟访谈 计算机 教育"],
      description: "记者与林海、林博览同坐，聊起家乡、第一批布的船期和集团以后的打算。",
      blocks: [
        ["h", "访谈文字稿"], ["messages", openingInterview],
        ["video", "assets/evidence/founders-interview.mp4?v=2", "《京海创业口述史》· 记者与林海、林博览对谈（无声版，中文字幕，后期配音）", "assets/evidence/founders-interview.vtt"],
      ],
    },
    family: {
      title: "社区公益日，董事长也来帮忙", byline: "林氏集团 · 社区合作办公室 · 2024 年",
      aliases: ["林氏集团 社区公益日 现场通讯", "林家 旧闻 家人 子女", "王多丽 子女 林晨 林心雨 林画"],
      blocks: [
        ["p", "周六一早，社区的旧书义卖还没开张，林氏集团董事长林海已开着面包车跑了两趟。满满的书和桌椅，正由林总的家人们陆续铺张开来。"],
        ["image", "assets/press/community-day-volunteers.webp", "海外社区公益日照片。"],
        ["p", "等大家张罗好了铺子，已经有不少孩子蹲在纸箱旁挑起了书，这里汇聚了京海人民对于慈善事业的爱心，也有对下一代孩子们的殷切期待。"],
        ["p", "林氏集团一直秉持服务京海，共赢未来的初心，将这次慈善义卖活动办得有声有色。"],
        ["p", "我们集团的“第一夫人”王多丽女士，在接受采访时表示，看到这些孩子们，也想到林家孩子们的小时候，也是很热爱读书，但不是每个孩子都能接受良好的教育，希望在未来，林氏集团能够为教育公平贡献自己的一份力量。"],
        ["image", "assets/press/wang-duoli-community-interview.webp", "王多丽女士在旧书义卖现场接受采访。"],
      ],
    },
    "community-contacts": {
      indexed: false,
      title: "公益日及校友开放日 · 志愿者联络存档", byline: "集团社区合作办公室 · 公开活动通讯",
      aliases: ["林家子女 联系 电话", "林画 电话 联系号码", "林晨 电话", "林心雨 电话", "林一 电话"],
      blocks: [
        ["p", "各场活动的值班人自行登记并同意在报名页展示以下活动号码。原报名已截止，活动组仍保留公示页供领取遗留物品的来宾查询。"],
        ["h", "京海校友交流会 · 失物交还"], ["phone", "林一 · 资料袋与纪念册", "liyi"],
        ["h", "社区公益日 · 现场分工"],
        ["phone", "林晨 · 义卖物品交接", "linchen"],
        ["phone", "林心雨 · 自然观察展台", "xinyu"],
        ["phone", "林画 · 采访照片与来宾登记", "linhua"],
      ],
    },
    statement: {
      title: "关于近期家庭健康传闻的说明", byline: "林氏集团董事会办公室 · 2026 年 6 月 17 日",
      aliases: ["林氏集团 辟谣", "林家 遗传病 声明", "林海 家族遗传精神疾病"],
      blocks: [
        ["p", "近日有媒体以「家族遗传性精神疾病」对外宣扬林总（林海）及其亲属出现健康问题，系谣言。"],
        ["p", "集团在此严正申明，对一切造谣媒体追究其法律责任，集团员工不得信谣传谣，违法必究。"],
        ["p", "另，林总及其家属近期因个人原因减少公开活动，请大家放心。"],
      ],
    },
  });
  sites.company.description = "林氏集团深耕国际贸易，提供采购、品控、跨境运输协调与海外交付服务。";
  sites.company.pages[""].blocks = [];
  for (const [id, channel] of Object.entries(companyChannels)) {
    sites.company.pages[id] = {
      title: channel.title, description: channel.intro,
      aliases: ["林氏集团 " + channel.title], blocks: [],
    };
  }
  sites.company.keywords.push("林家 林氏集团 林氏 集团 公司 公告 国内 海外 负责人 辟谣");

  sites.weekend = {
    domain: "jinghai-weekend.local", title: "京海周末", skin: "finance",
    description: "京海周末的人物、街谈与城市生活专栏。",
    keywords: ["财富的诅咒", "林家 林氏集团 家族 诅咒 遗传 怪病 八卦", "集团 林氏 财富"],
    navigation: [["周末版", "weekend"], ["封面话题", "weekend/curse"]],
    pages: {
      "": {title: "周末封面", blocks: [["link", "财富的诅咒？林家那张空下来的合影", "weekend/curse"]]},
      curse: {
        title: "财富的诅咒？林家那张空下来的合影", byline: "京海周末 · 街谈专栏 · 2026 年 6 月 18 日",
        aliases: ["财富的诅咒", "林家", "林氏集团", "林家诅咒", "林家 遗传性精神疾病 八卦", "集团"],
        description: "林太身亡，首富入院，连儿女们也相继失踪！",
        deck: "林太身亡，首富入院\n连儿女们也相继失踪！",
        callout: "京海豪门遭遇最强财富诅咒",
        blocks: [
          ["image", "assets/press/family-community-day-v2.webp", "社区公益日合影。左起：王多丽、林晨、林心雨、林画。", "weekend-cover", "海外社区公益日旧照。左起：王多丽、林晨、林心雨、林画。"],
          ["image", "assets/press/lin-hai-forum.webp", "林海公开出席活动旧照", "weekend-inset", "林海在往届行业会上发言。"],
          ["p", "昨晚九点多，一位名叫陈太太的读者打电话到编辑部。为我们提供了关键内部线索，声称看到了消失多日的林海及其家人。"],
          ["quote", "“京海那个叱咤风云的林先生吼，看起来状态不是很好，似乎出行都需要人帮忙。”"],
          ["p", "林家到底发生了什么事？！京海周末记者为您贴身报道。"],
          ["h", "林太命丧手术台，气运进入倒计时"],
          ["p", "这件枣红色开衫，老读者应该眼熟吧？"],
          ["p", "这是之前林家夫人王多丽女士出席活动的照片，画面里的她虽然人近中年，也是风姿绰约，韵味十足吼。"],
          ["image", "assets/press/wang-duoli-community-interview.webp", "王多丽接受采访", null, "王多丽接受采访。仔细瞧右后方，弯腰陪小朋友挑书的正是林海。"],
          ["p", "但谁都没有想到，谁都没有想到。就在今年 **4 月 18 日**，王多丽女士就在手术中去世。据说吼，是一起小小小小的医疗事故，但是谁知道是不是..."],
          ["link", "关联报道 - 王多丽女士在一场医疗事故中死亡", "press/wang-duoli"],
          ["p", "更可怕的呢，在经历这样的悲伤后，林家人的气运进入了倒计时，不仅在公司资金链上出现问题，林海本人及其子女都疑似被诅咒，不再在公众场合露面。"],
          ["p", "到底是怎么一回事呢？我们再调查看看！"],
          ["h", "江山易改，谁来坐林海的位子？"],
          ["p", "五月，京海春季行业会。往常都是林海坐在第一排。"],
          ["p", "可是今年，唉，岁月多变化，人也不见噜。"],
          ["image", "assets/press/weekend-empty-seat.webp", "开场前，林海的座签被更换。", null, "开场前，林海的座签被撤走了。"],
          ["p", "就在 **5 月 13 日**，林氏集团正式宣布，林海因健康原因暂停公开活动。"],
          ["p", "若干天后，林海发送全员信。标题末尾，两个大字赫然醒目——**接棒！** 难道由林海主导的商业帝国正式迎来了改朝换代的时刻？？？"],
          ["image", "assets/press/family-alumni-2024.webp", "难得同框！林海与长子林一，摄于 2024 年海外。", null, "难得同框！林海与长子林一，摄于 2024 年京海海外校友交流会。"],
          ["p", "押注林海几位公子千金的各位，可以收起你们的筹码了。林海在信里的意思，是暂让自己的同辈接管公司，至于是谁，目前还存在一些有力的竞争者，让子弹再飞一会。"],
          ["h", "林家子女相继失踪，海外的林公子会是下一个吗"],
          ["image", "assets/press/lin-chen-charity.webp", "林晨", null, "林晨｜社区义卖，搬箱子也没躲过镜头。"],
          ["image", "assets/press/lin-xinyu-plants.webp", "林心雨", null, "林心雨｜校园开放日，晒出自己的植物标本。"],
          ["image", "assets/press/lin-hua-alumni-interview.webp", "林画", null, "林画｜传得最热的“近照”，拍于 2023 年。"],
          ["p", "**“林海和三个孩子，先后确诊家族遗传性精神疾病。”**"],
          ["p", "据可靠内部消息报道，林海和孩子们目前，都在医院接受治疗，财富是让人疯狂的东西，这厄运在王多丽去世后愈演愈烈，我们有留意到一些相关人士近期公开活动频繁，就比如林海的前妻，目前如初教育的掌舵人冯如，她也是林家大公子林一的生母，也许，她念及旧情，在为前夫的家庭奔走。"],
          ["p", "那么，我们知道，林海的大儿子林一，近些年在海外，他能否逃过这种灾厄呢？"],
          ["h", "林氏昨夜辟谣！"],
          ["p", "在林氏集团发布辟谣声明后，记者朋友们已经汇聚林氏集团办公楼前，等待一个官方回复。"],
          ["image", "assets/press/weekend-stakeout.webp", "6 月 17 日晚，京海。守在林氏集团门外的记者。", null, "6 月 17 日晚，京海港。守在林氏集团门外的记者。"],
          ["p", "集团发声明。说林家有“家族遗传性精神疾病”纯属**谣言。** 要追究造谣媒体的法律责任，不关本报的事啊！"],
          ["p", "本刊翻过很多相关资讯，也问过一些内部人员，但，始终，没见过那张诊断书。到底是空穴来风还是确有其事？"],
          ["p", "林先生，祝您健康，京海的就业还仰仗您的健康，为表支持我先抄底林氏集团的股票了，我们回见！"],
        ],
      },
    },
  };

  sites.press.pages["lin-hua"].blocks.push(
    ["link", "6 月 21 日更新 · 海外开放日活动简讯", "alumni/overseas-update"],
    ["link", "原转介摘要 · 04", "transfer/04"],
  );
  sites.alumni.pages["overseas-update"] = {
    title: "林画从海外寄回开放日的采访底稿", byline: "校友通讯 · 2026 年 6 月 21 日",
    aliases: ["林画 海外", "林画 北岬 未接收", "林画 Katty 海外 开放日"],
    blocks: [
      ["p", "林画昨天从海外参加了开放日的线上整理会。她说上个月临时改变行程，这次只能从屏幕这头逐张帮大家认人。"],
      ["p", "经她同意，活动组向原定协办方北岬综合医院撤回了探访安排。对方回执写明，仅收到原拟转介，林画未在该院办理接收入院。"],
      ["quote", "林画：下次国内班的同学打我原来那个活动电话也行，Katty 帮我接，有事她会转达。"],
      ["link", "活动联系方式 · 志愿者存档", "company/community-contacts"],
    ],
  };
  const yiBirthday = openingFacts.yiBirthday;
  const birthdayGreetingYear = Number(yiBirthday.slice(0, 4)) + 21;
  sites.alumni.pages["spring-volunteers"] = {
    title: "春日志愿值班手记｜收摊时的蛋糕", byline: "北桥大学 · 志愿者值班簿摘录",
    aliases: ["林一 生日", "林一 同学 生日", "林一 志愿者 北桥大学"],
    blocks: [
      ["p", birthdayGreetingYear + " 年 " + Number(yiBirthday.slice(4, 6)) + " 月 " + Number(yiBirthday.slice(6)) + " 日，周三。活动室钥匙已交回，林一签收。"],
      ["quote", "收摊时我们让林一多留五分钟。他以为还要清点，一转身看见窗台上摆着蛋糕。小屿赶紧点上蜡烛：二十一岁生日快乐！他说还好今晚轮到他值班。"],
      ["link", "毕业生档案 · 林一", "alumni/lin-yi"],
    ],
  };
  sites.alumni.pages["lin-yi"].blocks.push(
    ["link", "校园旧事 · 春日志愿值班手记", "alumni/spring-volunteers"],
    ["link", "校友开放日 · 活动联络表", "company/community-contacts"],
  );

  sites["health-watch"].pages["night-transfer"] = {
    indexed: false,
    title: "接机以后，箱子被送到了哪儿", byline: "京海健康观察 · 2026 年 6 月 22 日晚刊",
    aliases: ["林一 接机 医院", "林一 回国 行李", "京海 北海大学 夜班 签收", "司机老周"],
    description: "编辑部复核六月接机单与住院夜班签收记录，隐去乘客姓名与门牌。",
    blocks: [
      ["p", "6 月 20 日晚，接机司机从到达厅接到一个刚从海外读完硕士的年轻人。北海大学的行李牌卡在推车把上，司机解了好一阵。"],
      ["quote", "司机老周：19:10 出发。车开到松桥路，青山康宁疗养中心的人带乘客进去，箱子也一并交了。我拿回来的收条，盖的是京海住院夜班章。"],
      ["p", "编辑核对了行车簿的时间和收条抬头。为保护当事人，公开稿隐去姓名及门牌。家属资料上的群岛转介去向与此趟行车记录应分别核实。"],
      ["link", "京海晚报 · 向联络司机的值班记者核对原件", "press/duoli-inquiry"],
      ["link", "青山康宁疗养中心 · 院区名录", "directory"],
    ],
  };
  sites["health-watch"].pages.timeline.blocks.push(["link", "编辑部补记 · 接机以后的那趟车", "health-watch/night-transfer"]);
  sites.press.pages["duoli-inquiry"].blocks.push(["link", "合作媒体核对 · 六月的接机车辆", "health-watch/night-transfer"]);

  sites.school.pages["transfer-thread"] = {
    title: "冯萍是转学了，还是退学了？", byline: "同学交流区 · 高二年级旧帖 · 最后回复于 2023 年 12 月",
    aliases: ["冯萍", "冯萍 退学", "冯萍 同学 论坛", "冯萍 博客", "冯萍 学友 讨论"],
    description: "班里同学翻找运动会底片时留下的几条回帖。",
    blocks: [
      ["messages", [
        ["12/06 17:42", "阿栩", "我去还摄影社的展板，发现她的格子收空了。前几周还答应给我洗运动会那张底片。有人知道冯萍是不是转学了吗？"],
        ["12/06 19:10", "两块橡皮", "登记本上原来那个位子让给别人了。我们班说是退学，我也只是听说，别去敲她家门啊。"],
        ["12/07 12:26", "操场北边", "她说过照片会先放在自己的小站。上次教我洗照片的时候，把地址写在相纸袋背面了。刚翻到，我把她原先给我们的链接贴在下面。"],
      ]],
      ["link", "相纸袋背面的手写地址 · 冯萍的个人博客", "blog/fengping"],
    ],
  };
  const school = sites.school;
  school.pages.memorial.indexed = false;
  school.pages["memorial-card"].indexed = false;
  school.navigation = [
    ["校刊首页", "school"], ["校园摄影展", "school/exhibition"], ["同学交流", "school/transfer-thread"],
  ];
  school.pages[""].blocks = [
    ["link", "2023 年秋季校园摄影展", "school/exhibition"],
    ["link", "摄影栏投稿说明", "school/photo-notice"],
    ["link", "同学交流 · 寻找运动会底片", "school/transfer-thread"],
  ];
  school.pages.exhibition.blocks = school.pages.exhibition.blocks.filter(([type, , destination]) =>
    type !== "link" || !["album", "school/memorial"].includes(destination));
  school.pages.exhibition.blocks.push(["link", "关于投稿人的近况 · 同学交流区旧帖", "school/transfer-thread"]);
  sites.radio = {
    domain: "jinghai-programme.local", title: "京海电视节目资料库", skin: "journal",
    description: "节目单、重播笔记与片尾字幕摘录。",
    keywords: ["潜伏", "潜伏 片尾曲", "影视片尾曲", "电视剧 歌曲 节目资料"],
    navigation: [["电视节目资料", "radio"]],
    pages: {
      "": {title: "重温电视剧", blocks: [["link", "《潜伏》· 片尾字幕摘录", "radio/credits"]]},
      credits: {
        title: "《潜伏》片尾字幕摘录", byline: "节目资料室 · 剧集重播档案",
        aliases: ["潜伏", "潜伏片尾曲", "电视剧潜伏 主题曲", "潜伏 片尾 歌名", "深海"],
        blocks: [
          ["fields", [["剧名", "潜伏"], ["节目类别", "电视剧"], ["片尾曲", "《深海》"]]],
          ["p", "本栏依片尾字幕登记曲名，供重播节目查询。"],
        ],
      },
    },
  };
}

// 京海搜索只收录下列词组。左侧为完整关键词或别名，右侧按结果页顺序列网址。
const openingSearch = [
  [["京海街坊"], ["forum"]],
  [["领英", "linkedin"], ["career"]],
  [["青山康宁", "青山疗养院", "青山康宁疗养院"], ["directory"]],
  [["白茶bxh"], ["profile"]],
  [["松桥路", PostcodeMap.bunShop.name, ...PostcodeMap.bunShop.aliases], ["places/buns"]],
  [[PostcodeMap.bunShop.postal], ["places/buns", "map"]],
  [["惠民医院", "京海惠民医院"], ["huimin", "clinical"]],
  ...PostcodeMap.hospitals.filter(hospital => hospital.aliases && hospital.id !== "huimin")
    .map(hospital => [[hospital.name, ...hospital.aliases], [hospital.route]]),
  [["惠民医院2023", "惠民医院优秀实习生", "惠民医院优秀实习医护"], ["huimin"]],
  [["白小菏", "白小菏领英", "bai xiaohe"], ["career/bai-xiaohe"]],
  [["京海医疗", "京海医疗系统", "京海医疗系统官网", "京海医疗系统医院名录"], ["clinical", "clinical/directory"]],
  [["成员医院名录", "京海医疗系统成员医院名录"], ["clinical/directory"]],
  [["林一", "京海林一", "林一京海", "lin yi"], ["career/lin-yi", "campus/alumni-photo"]],
  [["林一电话", "林一领英"], ["career/lin-yi"]],
  [["北桥大学", "北桥大学校园论坛", "北桥论坛", "校园论坛"], ["campus/alumni-photo"]],
  [["林一论坛", "林一八卦", "林一父亲", "林一林海", "林一北桥大学", "北桥大学林一"], ["campus/alumni-photo"]],
  [["林海", "京海林海"], ["people/lin-hai", "company"]],
  [["林博览", "林海林博览"], ["people/lin-bolan", "company"]],
  [["林氏集团", "林氏集团官网"], ["company", "weekend/curse"]],
  [["林氏集团主业", "林氏集团全球业务", "林氏集团办公地", "林氏集团办公地点", "林氏集团海外办公室", "林氏集团国内办公室"], ["company"]],
  [["林家", "林海家族", "林家诅咒", "家族遗传性精神疾病", "财富的诅咒", "林家合影", "林家旧照", "林家子女", "从两张旧照看林家子女", "林家那张空下来的合影", "财富的诅咒？林家那张空下来的合影"], ["weekend/curse"]],
  [["林家遗传病", "林氏集团辟谣"], ["company", "weekend/curse"]],
  [["王多丽", "王多丽医疗事故", "王多丽手术", "王多丽在手术中去世", "王多丽去世", "王多丽手术去世", "京海晚报王多丽"], ["press/wang-duoli"]],
  [["林海缺席", "林海缺席公开活动", "林海缺席行业会", "林氏集团回应创办人缺席公开活动", "林海暂停公开活动", "关于林海先生近期公开活动安排的说明"], ["company/announcements"]],
  ...communityDayChildren.map(id => [
    [...careerProfiles[id].aliases, careerProfiles[id].name + "电话"], ["career/" + id],
  ]),
  [["katty", "林氏集团海外业务"], ["company"]],
  [["冯如"], ["people/feng-ru"]],
  [["如初", "如初教育", "如初教育官网", "如初文化", "京海如初文化传播有限公司", "京海如初教育文化传播有限公司", "冯如受邀参加《育儿经》"], ["feng"]],
  [["育儿经", "冯如育儿经", "冯如访谈", "冯如专访", "幸福主义", "在幸福主义里谈教育", "《育儿经》｜在幸福主义里谈教育"], ["parenting"]],
  [["林一生日", "林一校友"], ["alumni/spring-volunteers"]],
  [["如初教育办学理念", "如初教育口号", "如初教育slogan", "如初口号", "如初的口号", "冯如公司口号"], ["feng"]],
  [PostcodeMap.destinations.map(place => place.name), ["clinical/directory", "map"]],
  [["冯萍", "毕业纪念册", "冯萍 毕业纪念册", "毕业旅行", "冯萍 毕业旅行"], ["school/transfer-thread"]],
  [["曲连杰"], ["weekend/missing"]],
];

// 林氏集团官网 · 栏目、文章顺序与首页轮播文案
const companyChannels = {
  business: {
    title: "全球业务",
    intro: "从样品确认到国际交付，两地团队倾力合作。\n不论您的货物从天涯到海角，我们都使命必达。",
    articles: [["驻站报道", "offices"]],
  },
  announcements: {
    title: "集团公告",
    intro: "林氏集团对外发布的公共事务公告。",
    articles: [["2026.06.17", "statement"], ["2026.05.26", "representative"], ["2026.05.13", "health"]],
  },
  community: {
    title: "社会责任",
    intro: "在京海，林氏集团积极承担社会责任，让点滴力量汇聚为慈善涌流。",
    articles: [["现场通讯", "family"], ["教育支持", "education"]],
  },
  about: {
    title: "关于集团",
    intro: "林氏集团从京海海运货物贸易起步。\n国内办公室负责采购和质量管理；\n海外团队贴近客户与交付现场。\n两地共同经营的模式，从集团创立之初延续至今。",
    articles: [["", "team"], ["", "brothers"]],
  },
};

const companySlides = [
  ["国际贸易", "立足京海，联通全球", "从产地采购到海外交付，林氏集团为跨境贸易提供全程服务。", "lin-group"],
  ["两地协作", "交通便利，海运直达", "跟随驻站记者，从京海样品间走进海外区港，见证跨海征途。", "office-reporter"],
  ["海外交付", "专业团队，服务贴心", "专业海外团队，为客户协调验收、交付，提供售后服务。", "office-overseas"],
];

function companyArticleChannel(id) {
  return webSites.company.pages[id]?.channel ?? Object.keys(companyChannels).find(key =>
    companyChannels[key].articles.some(([, article]) => article === id));
}
