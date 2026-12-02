"use strict";

const openingNurseProfile = {
  title: "白小菏｜精神科护理 · 京海医疗系统",
  description: "公开职业履历。现任护理方向、实习经历。",
  aliases: ["白小菏", "白小菏 领英", "白小菏 电话", "Bai Xiaohe", "京海医疗系统 精神科护理"],
  blocks: [
    ["image", "assets/portraits/night-nurse.webp", "白小菏 · 职业档案头像", "portrait"],
    ["h", "工作经历"],
    ["fields", [["任职机构", "京海医疗系统护理部"], ["岗位", "精神科护理 · 住院夜班机动支援"], ["轮班地点", "由护理部按月派驻成员单位"]]],
    ["h", "实习与荣誉"],
    ["p", "2023 年在惠民医院完成临床实习，获年度优秀实习医护。"],
    ["link", "任职机构 · 京海医疗系统", "clinical"],
  ],
};

const openingInterview = [
  ["00:00", "林海", "第一笔货款到账那天，我在海外，京海是半夜。博览拿着账本等到我来电话，他比我还清楚，这笔钱先该付给谁。"],
  ["00:09", "林博览", "那时我刚离开医学院。他肯把账交给我，我就每天跑仓库，把进出的每一箱货都记清楚。"],
  ["00:17", "林海", "他是我表弟，我们从小一起吃饭。后来我在外面一走几个月，国内的事，他签的字我都认。"],
  ["00:25", "林博览", "第一台电脑搬进仓库，半天就理好了旧账。可新来的学徒连问谁都不知道。"],
  ["00:32", "林博览", "表格会换，机器也会换。得有人教他开口问第一句。将来我想把钱投给肯做教育的人。"],
];

function installOpeningPublic(sites) {
  sites.places = {
    domain: "jinghai-places.local", title: "街巷地图", skin: "guide",
    description: "京海街巷的商户地址、来客评价与地图贡献。",
    keywords: ["街巷地图", "松桥路 包子 门店 早餐", "早春包子铺", "地图评论"],
    navigation: [["地点", "places"], ["松桥路早餐", "places/buns"]],
    pages: {
      "": {title: "京海地点簿", blocks: [["link", "松桥路 · 早春包子铺", "places/buns"]]},
      buns: {
        title: "早春包子铺（松桥路店）", byline: "京海 · 早餐店 · 4.8 / 5",
        aliases: ["松桥路", "松桥路 包子", "包子门店", "松桥路早春包子铺", "松桥路包子铺", "热包子"],
        blocks: [
          ["fields", [["地址", "京海市松桥路 32 号，公交站旁"], ["营业时间", "05:30—11:00，周一休息"], ["招牌", "鲜肉包、笋丁包、小米粥"]]],
          ["h", "食客评论"],
          ["reviews", [
            ["06/22", "三路末班", "★★★★★", "昨天头一次带我爸来。他说十几年前也是这个味道。"],
            ["06/18", "车窗起雾", "★★★★★", "赶第一班车，老板把粥杯的盖子又给我拧了一下。"],
            ["06/12", "小施", "★★★★☆", "鲜肉的好吃。门口没地方停车，建议走过来。"],
            ["06/09", "白茶bxh", "★★★★★", "第二笼的笋丁包，咬下去还是脆的。阿姨给我分开装了，结果两个都没能带回家。", "places/white-tea"],
            ["05/28", "松桥老许", "★★★★☆", "早点来，八点以后素包常常买不到。"],
            ["05/10", "两站下车", "★★★★★", "头回来认错了门。找蒸笼那边，旁边蓝棚子是修伞的。"],
          ]],
        ],
      },
      "white-tea": {
        title: "白茶bxh 的地图贡献", byline: "加入于 2021 年 · 公开评价",
        indexed: false,
        blocks: [
          ["h", "惠民医院 · 教学楼"],
          ["quote", "2023/12/22　★★★★★　最后一次来交实习手册，带教老师把我们几个叫回教室领年度优秀实习医护的证书。我的名字最后一个字经常被写错，这次印对了。老师说她特意核过两遍。"],
          ["h", "早春包子铺（松桥路店）"],
          ["p", "2026/06/09　★★★★★　笋丁包要趁热吃。"],
          ["link", "早春包子铺的全部评价", "places/buns"],
        ],
      },
    },
  };

  sites.huimin = {
    domain: "huimin-hospital.local", title: "京海惠民医院", skin: "clinic",
    description: "惠民医院院务公开、临床教学与年度表彰。",
    keywords: ["惠民医院", "惠民医院 2023 实习 医护 优秀 年度 公示", "惠民医院 教学楼"],
    navigation: [["院务公开", "huimin"], ["教学公示", "huimin/honours-2023"]],
    pages: {
      "": {title: "惠民医院 · 院务公开", blocks: [
        ["p", "教学办公室按学年留存临床实习名单及表彰结果。"],
        ["link", "2023 年度优秀实习医护公示", "huimin/honours-2023"],
        ["link", "所属机构 · 京海医疗系统", "clinical"],
      ]},
      "honours-2023": {
        title: "2023 年度优秀实习医护公示", byline: "惠民医院教学办公室 · 2023 年 12 月 18 日",
        aliases: ["惠民医院 2023", "惠民医院优秀实习生", "2023年度优秀实习医护", "惠民医院 评优 公示"],
        description: "惠民医院教学办公室按轮转专业公布当年度受表彰实习生。",
        blocks: [
          ["p", "经带教组推荐、教学办公室复核，本年度四名实习生获优秀实习医护称号。请于 12 月 22 日下午到教学楼二层领取证书。"],
          ["fields", [["急诊医学", "周惟安"], ["临床护理", "白小菏"], ["内科学", "徐知遥"], ["康复护理", "陆明珠"]]],
          ["p", "公示期至 12 月 21 日。如有异议，请在公示期内向教学办公室书面反映。"],
        ],
      },
    },
  };

  const hospitalServices = ["精神科住院与转介", "住院康复", "精神心理联合诊疗", "精神心理评估", "康复医学与转介随访"];
  sites.clinical = {
    domain: "jinghai-medical.local", title: "京海医疗系统", skin: "clinic",
    description: "成员医院、跨区精神卫生协作机构与医疗档案门户。",
    keywords: ["京海医疗系统", "京海医疗系统官网", "下属医院名录", "精神科 精神病院 精神卫生 医院 地址 邮编", "京海医疗门户"],
    navigation: [["官网首页", "clinical"], ["医院名录", "clinical/directory"], ["事故公示", "clinical/inquiry"], ["医疗门户", "clinical/login"]],
    pages: {
      ...sites.clinical?.pages,
      "": {title: "京海医疗系统 · 公共服务", blocks: [
        ["p", "住院转介及就诊资料由各院区分别管理。请按医院的登记全称查找地址。"],
        ["link", "查看下属医院及跨区协作机构名录", "clinical/directory"],
        ["link", "惠民医院 · 教学与公示", "huimin"],
        ["link", "医疗事故处理公示 · 按编号查询", "clinical/inquiry"],
        ["link", "医疗门户 · 档案查阅", "clinical/login"],
      ]},
      directory: {
        title: "成员医院与精神卫生转介名录",
        aliases: ["京海医疗系统 医院名录", "京海医疗精神病院地址", "精神科 下属医院", "岬汀群岛 合作医院", ...PostcodeMap.destinations.map(place => place.name)],
        blocks: [
          ["h", "市内成员医院"],
          ["fields", [["惠民医院", "综合医疗、住院手术及教学"], ["青山康宁疗养中心", "精神心理康复、门诊与住院护理"]]],
          ["link", "惠民医院 · 院务公开", "huimin"], ["link", "青山康宁 · 院区地址与服务", "directory"],
          ["h", "岬汀群岛 · 精神卫生协作网络"],
          ["p", "点击院名与街址可查看地图标记和六位邮编。转介申请书可以提前办理，接收日期由医院另行确认。"],
          ...PostcodeMap.destinations.map((place, index) => ["link", place.name + " · " + hospitalServices[index] + "｜" + place.address, "map?" + new URLSearchParams({q: place.name})]),
          ["link", "医疗门户 · 档案查阅", "clinical/login"],
        ],
      },
    },
  };

  sites.people = {
    domain: "jinghai-people.local", title: "京海人物资料库", skin: "journal",
    description: "收录公开采访中出现的人物，档案附有出处。",
    keywords: ["林氏集团 林家 人物履历", "冯如 创办人 公开履历", "林海 林博览 王多丽 林晨 林心雨 林画"],
    navigation: [["人物索引", "people"]],
    pages: {},
  };
  const profiles = [
    ["lin-hai", "林海", "林氏集团创办人", "京海人，年轻时离乡赴海外谋生。创立林氏集团后，他拓展海外业务，把国内经营交给自幼一起长大的表弟林博览。", "2005 年秋与冯如离婚，两人的儿子林一留在京海。2024 年随妻子王多丽及三个孩子林晨、林心雨、林画回国。", "company", "林氏集团官网"],
    ["lin-bolan", "林博览", "林氏集团国内业务负责人", "林海的表弟，曾就读省医学院。此后加入林氏集团，负责国内投资与经营，并在京海发起公益基金会。", "2026 年 5 月，集团公告确认由他接任法定代表人。", "foundation/interview", "基金会人物专访"],
    ["wang-duoli", "王多丽", "社区活动志愿者（Rose）", "林海之妻。她在海外组织过社区公益日，子女林晨、林心雨和林画随她参加志愿活动，2024 年一家回到京海。", "2026 年 4 月 18 日在手术中去世。其家属随后就手术情况向媒体发出通告。", "press/wang-duoli", "京海晚报 · 手术事故报道"],
    ["lin-chen", "林晨", "社区旧物义卖志愿者", "林海和王多丽的儿子，曾在海外读书。随家人回京海后负责义卖活动的物品清点与搬运。", "公益日旧照里，王多丽身旁拎着两只帆布袋的是他。", "press/lin-chen", "京海晚报 · 林晨近况"],
    ["lin-xinyu", "林心雨", "校园自然观察活动参加者", "林海和王多丽的女儿。学生时代收集植物标本，参加社区开放日时，把叶片夹在旧书里带去给小朋友看。", "曾与母亲和兄妹一同参加海外社区公益日。", "press/lin-xinyu", "京海晚报 · 林心雨近况"],
    ["lin-hua", "林画", "海外校友开放日学生采访员", "林海和王多丽的女儿，林晨、林心雨的妹妹。曾在开放日做学生采访，协助来宾在中英文之间转述。", "她在访谈中提到，母亲参加海外活动时，集团海外办公室的 Katty 常来帮忙。", "press/lin-hua", "京海晚报 · 林画近况"],
    ["feng-ru", "冯如", "如初教育创办人", "林一的母亲，2005 年秋与林海离婚。她在京海租下教室开补习班，后来把课后答疑和周末伴学办成如初教育。", "现任京海如初文化传播有限公司负责人，受邀在京海生活台《育儿经》谈一个人带孩子的经历。", "feng", "如初教育 · 机构主页"],
  ];
  for (const [id, name, role, history, family, source, sourceLabel] of profiles) {
    const image = id === "wang-duoli" ? "wang-duoli-v2" : id;
    sites.people.pages[id] = {
      title: name + "｜公开履历", byline: "京海人物资料库 · 人物小传",
      aliases: [name, name + " 公开履历", name + " 个人资料", name + " " + role],
      description: name + "，" + role + "。收录人物经历及可核对的公开来源。",
      blocks: [
        ["image", "assets/portraits/" + image + ".webp", name + " · 资料照片", "portrait"],
        ["fields", [["姓名", name], ["公开身份", role]]], ["p", history], ["p", family], ["link", sourceLabel, source],
      ],
    };
  }
  for (const [id, contact] of [["lin-chen", "linchen"], ["lin-xinyu", "xinyu"], ["lin-hua", "linhua"]]) {
    sites.people.pages[id].blocks.splice(-1, 1, ["link", "公益日 · 活动联络电话", "contacts/" + contact]);
  }
  sites.people.pages[""] = {title: "人物索引", blocks: [
    ...profiles.map(([id, name, role]) => ["link", name + " · " + role, "people/" + id]),
    ["link", "林一 · 海岬大学硕士毕业生", "career/lin-yi"],
  ]};
  sites.people.pages["feng-ru"].blocks.push(["link", "《育儿经》 · 嘉宾访谈", "parenting"]);

  Object.assign(sites.company.pages, {
    education: {
      title: "从一间教室开始｜林氏集团支持如初教育周末阅读课",
      blocks: [
        ["p", "社区合作办公室"],
        ["p", "周末的阅读课结束后，孩子们常常舍不得还书。有个孩子把没读完的半页抄在练习本上，说要带回家念给妈妈听。"],
        ["p", "如初教育创办人冯如把这件事讲给了来访的集团同事。新学期第一笔教材款到账后，教室门边多了一排可以外借的书。"],
        ["quote", "“现在他们下课还会围着我，不过问的是，这本能不能再借一个星期。”"],
        ["p", "集团为课程提供教室和教材费用，如初教育负责教师安排、选书及日常借阅。"],
        ["link", "合作机构 · 如初教育", "feng"],
      ],
    },
    offices: {
      title: "在两座港口之间｜走访林氏集团海内外办公室",
      byline: "林氏集团 · 一线走访 · 2026 年 6 月 8 日",
      description: "从京海港的样品室到海外码头旁的红砖办公楼，跟着一份订单，看两地同事怎样交班。",
      aliases: ["林氏集团 办公地点", "林氏集团 海外办公室", "京海港 林氏集团"],
      blocks: [
        ["p", "集团通讯 · 驻站记者手记　2026 年 6 月 8 日"],
        ["office-photo", "office-reporter", "记者在京海港滨水步道。身后的玻璃楼是集团国内办公室。"],
        ["p", "在京海采访那天，我想带一份产品目录去海外办公室。负责跟单的同事多塞给我一小块蓝布，四个角剪得很齐。她说，带这个更有用。"],
        ["h", "京海港 · 临江办公楼"],
        ["p", "从港口沿江步行十分钟，就能看见林氏集团的国内办公室。朝江的一面是会议室，另一面连着货梯。客人从江边进门，样品从背街上楼，两边每天早上都很忙。"],
        ["office-photo", "office-jinghai", "京海样品室。靠窗的长桌专门留给同事核对颜色。"],
        ["p", "国内业务由林博览负责。采购员、跟单员和质量小组坐在同一层。客人定下一块布，样品室就留一份，在布边写下批次，再把另一份寄到海外。"],
        ["quote", "“照片上看着都叫深蓝。到了窗边，把两块布挨着放，差一点点也看得出来。”"],
        ["h", "海外港区 · 旧仓库办公楼"],
        ["p", "海外办公室在一座改建的红砖仓库里。楼下是收货口，楼上做客户接待和交付。临水的那排拱窗留下来了，坐在工位上，就能看见货轮靠岸。"],
        ["office-photo", "office-overseas", "海外办公室的交接桌。当天到港的单据在这里复核。"],
        ["p", "林海回京后，Katty 接手海外业务。两地上班时间只重叠一小段。京海同事下班前会把当天没办完的事逐项写下，海外这边谁接手，谁就在旁边填上名字。"],
        ["p", "临走前，我把那块蓝布交给跟单员。他从抽屉里找出一个信封，对过批次，拿着两块布走到窗边。动作和我在京海见到的一模一样。"],
        ["link", "集团公告 · 国内外业务分工", "company/representative"],
      ],
    },
    brothers: {
      title: "林海与林博览访谈｜两本账，一通越洋电话", byline: "《京海创业口述史》· 早年双人访谈摘编",
      aliases: ["林海", "林博览", "林海 林博览 旧访谈", "林海 年轻 视频", "林氏集团 兄弟 创业", "兄弟访谈 计算机 教育"],
      description: "林海、林博览在早年的一次同台采访中谈起第一笔货款、公司里的第一台电脑，以及想做的事。",
      blocks: [
        ["video", "assets/evidence/founders-interview.mp4", "林海、林博览双人访谈 · 根据档案照和节目字幕摘编（无声）"],
        ["h", "节选文字稿"], ["messages", openingInterview],
        ["h", "收机后 · 采访手记"],
        ["p", "林海说，仓库刚装电脑那阵，他嫌贵，想等两年再看。林博览把报价单推回来，在背面写了一句诗。"],
        ["quote", "林博览：沉舟侧畔千帆过。哥，你肯等，人家可不肯等。"],
        ["p", "林海笑着拍了拍表弟的肩，说自己这辈子最得意的一笔投资，就是把他请了过来。林博览低头把桌上两只茶杯摆齐了。"],
      ],
    },
    family: {
      title: "社区公益日，王多丽和孩子们带来了什么", byline: "林氏集团 · 回国后家庭专访 · 2024 年",
      aliases: ["林氏集团 家庭专访", "林家 旧闻 家人 子女 家庭访谈", "王多丽 子女 林晨 林心雨 林画"],
      blocks: [
        ["image", "assets/press/family-community-day-v2.webp", "海外社区公益日旧照。自左向右为王多丽、林晨、林心雨、林画。"],
        ["quote", "王多丽：林晨负责搬，从头到尾就问过我一句，空箱子往哪儿放。心雨守着一桌树叶，讲得人家都舍不得走。画画跑前跑后，把人名一个个记下来，说照片总得有个像样的图注。"],
        ["p", "采访时林海翻出另一张校友会的合照，说大儿子林一正准备去海岬大学念书。王多丽把两张照片一起交给了活动编辑。"],
        ["link", "晚报图集 · 两张照片的原图注", "press/lin-family"],
        ["link", "人物资料 · 王多丽", "people/wang-duoli"],
        ...profiles.slice(3, 6).map(([id, name]) => ["link", name + " · 公开履历", "people/" + id]),
      ],
    },
    "community-contacts": {
      indexed: false,
      title: "公益日及校友开放日 · 志愿者联络存档", byline: "集团社区合作办公室 · 公开活动通讯",
      aliases: ["林家子女 联系 电话", "林画 电话 联系号码", "林晨 电话", "林心雨 电话", "林一 电话"],
      blocks: [
        ["p", "各场活动的值班人自行登记并同意在报名页展示以下活动号码。原报名已截止，活动组仍保留公示页供领取遗留物品的来宾查询。"],
        ["h", "京海校友交流会 · 失物交还"], ["link", "林一 · 资料袋与纪念册", "contacts/liyi"],
        ["h", "社区公益日 · 现场分工"],
        ["link", "林晨 · 义卖物品交接", "contacts/linchen"],
        ["link", "林心雨 · 自然观察展台", "contacts/xinyu"],
        ["link", "林画 · 采访照片与来宾登记", "contacts/linhua"],
      ],
    },
    statement: {
      title: "关于近期家庭健康传闻的说明", byline: "林氏集团董事会办公室 · 2026 年 6 月 17 日",
      aliases: ["林氏集团 辟谣", "林家 遗传病 声明", "林海 家族遗传精神疾病"],
      blocks: [
        ["p", "近日有刊物以「家族遗传性精神疾病」解读创办人及其家属的就医安排。集团已发布的文件涉及公开活动调整和康复转介，均未作出这一诊断。"],
        ["p", "家属分别安排休养。任何个人的就诊记录，均须由本人或相应授权人向接诊机构查询。"],
        ["link", "5 月 13 日 · 林海先生公开活动说明", "company/health"],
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
  sites.company.pages.representative.title = "关于法定代表人变更及国内外业务分工的公告";
  sites.company.pages.representative.blocks.splice(2, 0,
    ["p", "海外业务沿用 2024 年交接时的安排，由 Katty 负责。国内办公室原由林博览主持，此次变更同时将对外经营签署职责交给他。"],
    ["link", "管理团队", "company/team"],
  );
  sites.company.pages.team.blocks = sites.company.pages.team.blocks.filter(([type, line]) => type !== "p" || !line.includes("LB017"));
  sites.company.pages.team.blocks.push(["link", "林博览 · 人物履历", "people/lin-bolan"]);
  sites.company.keywords.push("林家 林氏集团 林氏 集团 公司 公告 国内 海外 负责人 辟谣");

  sites.weekend = {
    domain: "jinghai-weekend.local", title: "京海周末", skin: "finance",
    description: "京海周末的人物、街谈与城市生活专栏。",
    keywords: ["财富的诅咒", "林家 林氏集团 家族 诅咒 遗传 怪病 八卦", "集团 林氏 财富"],
    navigation: [["周末版", "weekend"], ["封面话题", "weekend/curse"]],
    pages: {
      "": {title: "周末封面", blocks: [["link", "财富的诅咒｜是谁先传起林家的怪病？", "weekend/curse"]]},
      curse: {
        title: "财富的诅咒？林家那张空下来的合影", byline: "京海周末 · 街谈专栏 · 2026 年 6 月 18 日",
        aliases: ["财富的诅咒", "林家", "林氏集团", "林家诅咒", "林家 遗传性精神疾病 八卦", "集团"],
        description: "王多丽手术身亡，林海缺席年会，孩子们的行程也接连更改。街谈专栏追问这则传闻的来处。",
        blocks: [
          ["quote", "父亲缺席，三个孩子也相继从公众视野里消失。林家的病，真会传给下一代？"],
          ["p", "消息是从一条合影转发开始的。有人圈出三个孩子，写道「上回见他们还好好的」。过了两天，那句话传到牌桌上，已经成了「连父亲也得了同一种病」。"],
          ["p", "四月传来王多丽手术身亡的消息。五月，林海原定出席的行业会议撤了座签。等到六月连孩子们的去向都有了几份说法，读者来信里，「财富的诅咒」五个字越写越多。"],
          ["quote", "读者「西堤听雨」：我姨说是遗传，可要问哪家医院下的诊断，她又让我自己去问。"],
          ["p", "本刊能找到的是活动方撤下的座次表和集团的转介说明。集团昨晚就遗传病传闻发布了书面回应。"],
          ["link", "林氏集团官网", "company"],
          ["link", "王多丽手术身亡的最早报道", "press/wang-duoli"],
        ],
      },
    },
  };

  sites.press.pages["wang-duoli"].aliases = ["王多丽 医疗事故", "王多丽 手术 事故报道", "Rose 惠民医院"];
  sites.press.pages["wang-duoli"].blocks = [
    ["p", "京海晚报 · 2026 年 4 月 19 日 · 本地新闻"],
    ["p", "林氏集团创办人林海的妻子王多丽昨日在手术中去世。家属称，手术前王女士还在安排出院后的事，当天早晨曾托人替她取回送洗的衣服。"],
    ["p", "家属对手术经过提出异议，要求院方保全当日记录。医院表示已封存相关病历，将配合调查，暂未公布手术人员名单。"],
    ["h", "4 月 22 日补记"],
    ["p", "家属今日领取了病历复印件。对于记者有关手术安排的追问，来人只说了一句：“我们也还在看。”"],
    ["image", "assets/press/duoli-envelope.webp", "家属领取的病历资料袋。摄影｜本报记者", "case-envelope"],
  ];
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
    aliases: ["林一 接机 医院", "林一 回国 行李", "京海 海岬大学 夜班 签收", "司机老周"],
    description: "编辑部复核六月接机单与住院夜班签收记录，隐去乘客姓名与门牌。",
    blocks: [
      ["p", "6 月 20 日晚，接机司机从到达厅接到一个刚从海外读完硕士的年轻人。海岬大学的行李牌卡在推车把上，司机解了好一阵。"],
      ["quote", "司机老周：19:10 出发。车开到松桥路，青山康宁疗养中心的人带乘客进去，箱子也一并交了。我拿回来的收条，盖的是京海住院夜班章。"],
      ["p", "编辑核对了行车簿的时间和收条抬头。为保护当事人，公开稿隐去姓名及门牌。家属资料上的群岛转介去向与此趟行车记录应分别核实。"],
      ["link", "京海晚报 · 向联络司机的值班记者核对原件", "press/duoli-inquiry"],
      ["link", "青山康宁疗养中心 · 院区名录", "directory"],
    ],
  };
  sites["health-watch"].pages.timeline.blocks.push(["link", "编辑部补记 · 接机以后的那趟车", "health-watch/night-transfer"]);
  sites.press.pages["duoli-inquiry"].blocks.push(["link", "合作媒体核对 · 六月的接机车辆", "health-watch/night-transfer"]);

  const sloganStart = "让每个孩子";
  const sloganEnd = openingFacts.slogan.slice(sloganStart.length);
  sites.feng.pages.classroom = {
    title: "教室门上的半句话", byline: "如初教育 · 创办人手记 · 2018 年 9 月",
    aliases: ["如初教育 口号 上半句", "如初 理念 教室 门 楹联", "冯如公司 slogan"],
    blocks: [
      ["p", "老教室的门是向两边推开的。第一天挂上招牌，印字师傅来问我：「每个好孩子」行不行？我把那个「好」字划掉了。肯举手的、总躲在最后一排的，都是这间教室的学生。"],
      ["quote", "门口左扇 · " + sloganStart],
      ["p", "后来同事把整句话留作如初的口号。换场地那天，左右两扇门都拆下来，送进了新教室。"],
      ["link", "新教室来信 · 门的另一面", "feng/questions"],
    ],
  };
  sites.feng.pages.questions = {
    title: "新教室来信｜门的另一面", byline: "如初教育 · 带班笔记 · 2021 年 3 月",
    aliases: ["如初教育 口号 下半句", "如初 教学理念 勇气 发问", "冯如公司 slogan"],
    blocks: [
      ["p", "小顾整个学期没举过手。搬进新教室那天，他在右扇门前站了半天，忽然问我：「我连题目也没看懂，可以从这里问吗？」"],
      ["quote", "门口右扇 · " + sloganEnd],
      ["p", "新来的老师那时也问起右扇上这句话。教务把冯老师写的旧文找给大家：两扇门关起来，从左读到右，才是每天进门会看见的整句口号。"],
      ["link", "创办人手记 · 教室门上的半句话", "feng/classroom"],
    ],
  };
  sites.feng.pages[""].blocks.push(
    ["p", "如初教育早期由林氏集团提供经费，教室租金和周末课教材列入社区教育合作项目。"],
    ["h", "教室来信"], ["link", "创办人手记 · 教室门上的半句话", "feng/classroom"],
    ["link", "带班笔记 · 门的另一面", "feng/questions"],
  );
  sites.feng.keywords.push("如初", "如初教育", "如初教育官网", "冯如公司 公司口号 slogan");
  sites.parenting.pages[""].blocks = [
    ["p", "京海生活台 · 2025 年 12 月 6 日播出 · 节选字幕"],
    ["quote", "主持人：家长来信问，一个人带孩子，是不是得把自己活成两个人？\n冯如：我没长出第三只手，也把两个孩子带大了。女人完全有本事独自养孩子。吃不消时也得说出来，能撑住自己的心，比身边一定要有个伴更要紧。"],
    ["quote", "主持人：一儿一女，脾气像吗？\n冯如：一点也不像。小萍要强，自己摔一跤顶多拍拍裤腿。要是别人摔了，她会先蹲下来问疼不疼，哪怕老师说别多管闲事，她也敢问。她这点，我很骄傲。"],
    ["quote", "冯如：小一心软，什么事都先想到家里。平时什么委屈都能忍，同学说一句他爸爸不要他了，他反倒扑过去。博览有次去学校接他，没急着问他打了谁，先陪他把掉在地上的扣子找回来。后来他也慢慢学会把话说清楚，能照顾人，也能照顾自己。"],
    ["p", "节目字幕 · 嘉宾冯如，如初教育创办人。访谈中提及的长子为林一，女儿为冯萍。"],
    ["link", "本期嘉宾 · 冯如的公开履历", "people/feng-ru"],
    ["link", "嘉宾机构 · 如初教育", "feng"],
    ["link", "联系本期嘉宾", "contacts/mother"],
  ];
  sites.school.pages["fengping-profile"] = {
    title: "冯萍｜学生公开履历", byline: "校友作品资料库",
    aliases: ["冯萍", "冯萍 个人履历", "冯萍 学生 资料"],
    description: "校友作品资料库的旧索引。学生履历及作品页。",
    blocks: [
      ["h", "410 · 页面已失效"],
      ["p", "这份学生公开履历已撤下。校刊旧索引仍保留标题，作品及附件已停止对外展示。"],
    ],
  };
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
    ["link", "学生履历索引 · 冯萍", "school/fengping-profile"],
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
  [["京海晚报"], ["press"]],
  [["领英", "linkedin"], ["career"]],
  [["海岬大学"], ["university"]],
  [["北桥大学"], ["alumni"]],
  [["青山康宁", "青山康宁疗养中心", "青山疗养院", "青山康宁疗养院"], ["directory"]],
  [["白茶bxh"], ["profile"]],
  [["松桥路", "松桥路包子", "松桥路包子铺", "早春包子铺", "笋丁包", "松桥路笋丁包"], ["places/buns"]],
  [["惠民医院", "京海惠民医院"], ["huimin", "huimin/honours-2023", "clinical"]],
  [["惠民医院2023", "惠民医院优秀实习生", "惠民医院优秀实习医护"], ["huimin/honours-2023"]],
  [["白小菏", "白小菏领英", "bai xiaohe"], ["career/bai-xiaohe"]],
  [["京海医疗系统", "京海医疗系统官网", "京海医疗系统医院名录"], ["clinical", "clinical/directory"]],
  [["林一", "京海林一", "林一京海", "林一电话", "林一领英", "lin yi"], ["career/lin-yi"]],
  [["林海", "京海林海"], ["people/lin-hai", "company"]],
  [["林博览", "林海林博览"], ["people/lin-bolan", "company"]],
  [["林氏集团", "林氏集团官网"], ["company", "weekend/curse"]],
  [["林氏集团主业", "林氏集团全球业务", "林氏集团办公地", "林氏集团办公地点", "林氏集团海外办公室", "林氏集团国内办公室"], ["company"]],
  [["林家", "财富的诅咒"], ["weekend/curse"]],
  [["林家遗传病", "林氏集团辟谣"], ["company", "weekend/curse"]],
  [["王多丽", "王多丽医疗事故", "王多丽手术"], ["people/wang-duoli", "press/wang-duoli"]],
  [["林晨", "林晨电话"], ["people/lin-chen"]],
  [["林心雨", "林心雨电话"], ["people/lin-xinyu"]],
  [["林画", "林画电话"], ["people/lin-hua"]],
  [["katty", "林氏集团海外业务"], ["company"]],
  [["冯如"], ["people/feng-ru"]],
  [["如初", "如初教育", "如初教育官网", "如初文化", "京海如初文化传播有限公司"], ["feng", "press/feng-ru"]],
  [["育儿经", "冯如育儿经"], ["parenting"]],
  [["冯萍", "冯萍退学"], ["school/fengping-profile", "school/transfer-thread"]],
  [["林一生日", "林一校友"], ["alumni/spring-volunteers"]],
  [["如初教育办学理念", "如初教育口号", "如初教育slogan"], ["feng"]],
  [["潜伏片尾曲", "潜伏片尾字幕", "潜伏主题曲"], ["radio/credits"]],
  [PostcodeMap.destinations.map(place => place.name), ["clinical/directory", "map"]],
];

// 林氏集团官网 · 栏目、文章顺序与首页轮播文案
const companyChannels = {
  about: {
    title: "关于集团",
    intro: "林氏集团从京海港的货物贸易起步。国内办公室负责采购和质量管理，海外团队贴近客户与交付现场。两地共同经营的模式，从集团创立之初延续至今。",
    articles: [["管理团队", "team"], ["创办人寄语", "founder-letter"], ["创业访谈", "brothers"]],
  },
  business: {
    title: "全球业务",
    intro: "从样品确认到目的港交付，两地团队沿用同一批次编号。订单走到哪一步，客户就能找到负责这一步的人。",
    articles: [["驻站报道", "offices"]],
  },
  announcements: {
    title: "集团公告",
    intro: "林氏集团董事会办公室与总裁办公室对外发布的经营、人事及公共事务公告。",
    articles: [["2026.06.17", "statement"], ["2026.05.26", "representative"], ["2026.05.13", "health"]],
  },
  community: {
    title: "社会责任",
    intro: "在京海，集团支持如初教育开展课后阅读。在海外，员工与家属参与社区公益日，从旧物义卖到儿童自然观察，活动由志愿者共同筹办。",
    articles: [["公益日专访", "family"], ["教育支持", "education"]],
  },
};

const companySlides = [
  ["国际贸易", "立足京海，联通全球", "从产地采购到海外交付，林氏集团为跨境贸易提供全程服务。", "了解全球业务", "business", "lin-group"],
  ["两地协作", "在两座港口之间", "跟随驻站记者，从京海的样品室走进海外港区，见证一份订单的跨海交接。", "阅读记者手记", "offices", "office-reporter"],
  ["海外交付", "让服务抵达现场", "海外团队驻守目的港，为客户协调验收、交付与售后。", "认识管理团队", "team", "office-overseas"],
];
