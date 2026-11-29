"use strict";

const caseImages = {
  birthday: "assets/feng-ping-photos-v2/private/old-birthday-album.jpg",
  birthdayBack: "assets/evidence/birthday-back.webp",
  campus: "assets/evidence/east-campus.webp",
  folder: "assets/evidence/paper-archive.webp",
  shore: "assets/evidence/return-to-sea.webp",
};

const caseMemorial = {
  entry: "WS-2310-0518",
  phrase: "愿来世平安",
};

const caseArticles = {
  group: [
    ["p", "京海晚报 · 报道更新"],
    ["p", "林氏集团对外联络处回复本报称，涉及家属的消息已转交。记者随后致电公开住院部，值班台表示当晚床位记录有调整，无法通过电话确认患者去向。"],
    ["p", "此前流传的「家族遗传」说法来自家属转述，相关诊疗记录未向本报公开。直至截稿，发帖人的最后一条站内消息仍显示已读。"],
  ],
  mother: [
    ["p", "京海晚报 · 报道更新"],
    ["p", "知情者确认，冯如在收到院区消息后到院办理了接人手续。家属回复称林一需要休息，暂不接听电话。记者未能与林一本人通话。"],
    ["p", "那一晚的接送回执有两联。留在值班窗口的一联只有签收时间，接收地址一栏为空。"],
  ],
  rescued: [
    ["p", "京海晚报 · 救援通报"],
    ["p", "接应人员确认林一已离开东院区。林画与他在后勤出口会合，随后由院外人员接走。林海与林晨的去向有转送记录。林心雨未能获救，相关情况由调查人员继续核实。"],
    ["p", "调查目前收到转运附页与求助原文。送院签字、用药和四月手术尚待原件核对，受理入口仍可补交材料。"],
  ],
  truth: [
    ["p", "京海晚报 · 案件特别报道"],
    ["p", "调查人员核准的材料显示，林一的入院登记在当晚航班落地前已被勾为「现场核验本人同意」。同一交接号下的接送记录和录音，均指向林博览发出的安排。"],
    ["p", "调查同时核对了补品发放、检验签收与王多丽术前复核。冯如在改期沟通和林一接送中的参与有经手记录，她后来在病区试图帮助林一的行为另行归档。"],
    ["p", "后续采访中，林一同意公布他获救的经过。他请求保留家人旧相册中几张照片的私人使用权限。"],
  ],
};

const caseEndingScenes = {
  group: [
    ["h", "201"],
    ["p", "值班手册新添了一条交班事项：201 空床，家属来电转联络处。你再拨过去，接线员依旧念出「已转交家属」。"],
  ],
  mother: [
    ["h", "最后一条语音"],
    ["quote", "我已经接到他了。等他睡醒，我让他给你回电话。"],
    ["p", "手机再没有响。那天发出去的定位还留在聊天记录里，地址下方有两个很小的字：已读。"],
  ],
  rescued: [
    ["h", "后勤门外"],
    ["p", "接应者发来一句话：人已经出来了。稍后，林一借手机报了平安。他说林画也在那里，两人刚走到能互相看清脸的地方。"],
  ],
  truth: [
    ["h", "归途"],
    ["p", "会见那天，冯如承认他回国前就知道。林一把七岁生日的照片留在桌上。他起身走到门口，身后传来一声「笨笨熊」。他停了一会儿，还是走了出去。"],
    ["p", "过了几天，调查人员交给他一封未寄出的信。前半页问他几时带妹妹去看海。下半页换了笔迹，写信的人叫他林一，说妈妈本来有很多次机会开口。"],
    ["image", caseImages.shore, "几个月后，林一带着生日照片，一个人去看了海。"],
  ],
};

const casePages = {
  alumni: {
    birthday: {
      description: "校友投稿保存的一张家庭旧照，附底片日期与原背注。",
      aliases: ["小萍 七岁生日", "林一 旧照", "生日相片"],
      blocks: [
        ["p", "旧档案号 BQ-A0614。校友林一补交两张扫描件，按照片正面与背面分存。"],
        ["image", caseImages.birthday, "家庭相册原页。照片中的两人是林一和妹妹小萍。"],
        ["image", caseImages.birthdayBack, "照片背面。蓝色圆珠笔留下日期和当时的约定。"],
        ["fields", [["拍摄日期", "2014 年 5 月 18 日"], ["背注", "小萍七岁生日，哥哥答应带我去看海。"]]],
        ["p", "林一在投稿说明里说，照片是在家里过生日时拍的。蛋糕边上一截断掉的蜡烛，后来一直夹在相册首页。"],
        ["link", "回到校友访谈", "alumni/return"],
      ],
    },
  },
  university: {
    courses: {
      title: "研究生项目一览",
      aliases: ["硕士课程 2024 秋", "海岬大学 研究生专业"],
      blocks: [
        ["p", "研究生院课程办公室 · 往届项目目录。下列项目均以学年归档。"],
        ["fields", [["港口运营与供应链", "2023 年秋及 2025 年秋入学，航运学院"], ["城市公共管理", "2024 年秋入学，社会科学学院"], ["国际企业管理硕士", "2024 年秋入学，企业合作与奖助资料可查"]]],
        ["link", "国际企业管理硕士 · 本届课程", "university/project"],
        ["link", "合作伙伴及奖助", "university/sponsorship"],
      ],
    },
  },
  press: {
    "east-campus-transit": {
      title: "松桥路站临时改停两周",
      byline: "京海晚报 · 2026 年 3 月 12 日 · 本地",
      aliases: ["松桥路 公交", "东院区 交通"],
      blocks: [
        ["p", "京海晚报 · 2026 年 3 月 12 日 · 本地"],
        ["p", "受路面施工影响，12 路公交双向松桥路站临时移到东侧辅道。从辅道下车到医院东门，步行约五分钟。原站牌保留临时方向标识。"],
        ["image", caseImages.campus, "松桥路东侧，医院门前仍保留无障碍通道。"],
        ["p", "社区门诊入口在路南。西侧住院楼入口安排照常，探视人员可按市立医院名录所列位置前往。"],
        ["link", "核对市立医院院区名录", "directory"],
      ],
    },
    "duoli-inquiry": {
      title: "王多丽生前曾问询家属照护安排",
      aliases: ["曲医生", "王多丽 问护士", "曲医生 麻醉科"],
      byline: "京海晚报 · 2026 年 4 月 23 日 · 本地",
      blocks: [
        ["p", "京海晚报 · 2026 年 4 月 23 日 · 本地"],
        ["p", "王多丽术后去世后，一位亲友向本报出示了她在住院期间发来的消息。王多丽说，她在走廊看到常去为林海照护的曲医生，顺口问护士对方是不是精神科医生。护士说他在麻醉科。"],
        ["quote", "我问完就回去了。他以前上门，家里收到的介绍页写的是精神科会诊。我想找那张纸，再问清楚到底由谁负责。"],
        ["p", "亲友称，王多丽当晚致电家属联络人索要旧说明。次日随访没有进行，随后亲属收到手术改期消息。记者未取得电话录音，无法确认问询内容怎样被转达。"],
        ["link", "医疗公示｜医师公开登记", "health-register/doctor-qu"],
        ["link", "往期归档｜家属照护介绍", "health-register/home-team"],
        ["link", "此前报道｜王多丽在手术后去世", "press/wang-duoli"],
      ],
    },
  },
  school: {
    "photo-notice": {
      title: "校刊摄影栏投稿说明",
      byline: "学生会宣传部 · 2023 年 8 月 28 日",
      blocks: [
        ["p", "新学期摄影栏征集校园生活照。照片可由手机或相机拍摄，附一小段拍摄说明。使用化名投稿的同学，请同时在纸质信封上写明班级。"],
        ["p", "采用的作品在校内展出两周，原件联系编辑部取回。校刊只保留经作者同意公开的电子稿和署名。"],
        ["link", "浏览秋季校园摄影展", "school/exhibition"],
      ],
    },
    "memorial-card": {
      title: "校友追思｜家属转发的纪念卡",
      indexed: false,
      blocks: [
        ["image", caseImages.birthday, "家属随卡附上的家庭旧照。"],
        ["p", "2023 年 11 月 20 日补档。这张卡由冯萍的家属交给班主任，原卡印在留给摄影社的信封上。"],
        ["fields", [["纪念服务", "往生纪念馆"], ["纪念档案编号", caseMemorial.entry], ["家属分享口令", caseMemorial.phrase]]],
        ["link", "返回校刊追思页", "school/memorial"],
      ],
    },
  },
  blog: {
    tree: {
      title: "放学那棵树", byline: "Ping_0518 · 2023 年 8 月 31 日",
      blocks: [
        ["image", "assets/feng-ping-photos-v2/school-tree.jpg", "从操场看教学楼旁的树。"],
        ["p", "新相机第一次带去学校。放学时我把包搁在跑道边，举了半天。拍完才想起来闪光灯没关，隔壁打球的男生问我拍到什么了。就是那棵树。他问哪一棵，我们学校也没几棵。"],
        ["p", "回家放到电脑上，右边黑了一块。明天我把曝光调亮一点，再去试试。妈说底片存一份就行，我还是又抄进了那张旧卡。"],
      ],
    },
    cat: {
      title: "它坐在我想坐的地方", byline: "Ping_0518 · 2023 年 9 月 3 日",
      blocks: [
        ["image", "assets/feng-ping-photos-v2/windowsill-cat.jpg", "下雨前蹲在窗台上的猫。"],
        ["p", "写作业写到第二题，窗台砰一声。我以为是哥哥把钥匙扔进来，抬头是一只猫。它盯着我，我盯着习题册。后来我把橡皮推过去，它没动，过一会儿自己钻进阳台去了。"],
        ["p", "我给它拍了三张。前两张全是玻璃上的我，最后一张才有猫。相机里没有我想的那个删掉反光的功能。"],
      ],
    },
    kitchen: {
      title: "妈说先把碗拿出来", byline: "Ping_0518 · 2023 年 9 月 15 日",
      blocks: [
        ["image", "assets/feng-ping-photos-v2/feng-ru-cooking.jpg", "妈妈在厨房，快到饭点了。"],
        ["p", "我在厨房门口拍妈，拍完还没收相机，她就让我拿碗。她没回头，大概听见快门就知道是我。锅里是番茄和蛋，酸得我吃了两口就去拿水。"],
        ["p", "哥哥晚回来，妈给他盖了一只倒扣的碗。我把照片传给她看。她说以后拍照站远一点，锅热，别总挤在门口。"],
      ],
    },
    condolences: {
      title: "今天又梦见了小时候", byline: "Ping_0518 · 2023 年 9 月 29 日",
      aliases: ["冯萍 悼念留言", "往生纪念馆"],
      blocks: [
        ["p", "梦里哥哥还在上小学。我放学等他，他嫌我走得慢，又怕我真跟不上。早上醒来，闹钟还响着，楼下有卖豆浆的。我想下楼买，忽然又不记得梦到哪一步了。"],
        ["h", "旧评论"],
        ["p", "远山 · 2023 年 11 月 18 日 23:41"],
        ["quote", "萍萍，叔叔在往生纪念馆给你留了个地方。学校来信，我把那张分享卡也寄过去了。你怕黑，我记得。"],
        ["link", "校刊保存的家属留言", "school/memorial"],
      ],
    },
  },
  correspondence: {
    "chat-2024": {
      byline: "林一授权分享 · 会话原始时区 UTC+8",
      blocks: [
        ["p", "账号备注原样保存。2024 年 1 月，林一仍在京海。"],
        ["messages", [
          ["01-14 22:38", "妈妈", "哥，我把闹钟改回七点了。你明天能不能别一直睡？"],
          ["01-14 22:39", "林一", "妈，要我过去吗？"],
          ["01-14 22:40", "妈妈", "你叫我什么？笨笨熊。"],
          ["01-15 07:46", "妈妈", "我看见你昨晚的消息了。我没给你发过这个。你来过家里吗？"],
          ["01-15 07:50", "林一", "没有。你再睡一会儿，我午饭过去。"],
        ]],
        ["link", "查看下一年记录", "correspondence/chat-2025"],
      ],
    },
    "chat-2025": {
      byline: "林一授权分享 · 会话原始时区 UTC+8",
      blocks: [
        ["p", "林一在海外，问起父亲与叔叔在国内见面的事。"],
        ["messages", [
          ["12-07 18:16", "妈妈", "你爸那边有人照看。博览接到人会告诉我，你不用再打过去。"],
          ["12-07 18:19", "林一", "是爸爸有哪里不舒服吗？"],
          ["12-07 18:27", "妈妈", "老毛病。过几天再问。"],
          ["12-08 00:51", "Ping_0518", "哥，林叔叔今天在门口站了好久。他看见我了，又问我妈在不在家。"],
          ["12-08 01:04", "林一", "哪扇门？"],
          ["12-08 01:06", "Ping_0518", "我们家呀。你毕业回来就知道了。"],
        ]],
        ["link", "查看回国前记录", "correspondence/chat-2026"],
      ],
    },
    "chat-2026": {
      byline: "林一授权分享 · 截至 2026 年 6 月 20 日",
      blocks: [
        ["messages", [
          ["06-17 19:03", "妈妈", "机票退掉。先别问我，等我给你电话。"],
          ["06-17 19:11", "林一", "表叔说有人来接。我已经收好东西了。"],
          ["06-18 01:02", "Ping_0518", "哥，你别把落地时间发到家里。你回来先找我。"],
          ["06-20 16:48", "妈妈", "你到了不要跟车走。有人问就说你改签了。"],
          ["06-20 18:35", "林一", "刚广播还在排队降落。等会儿打给你。"],
        ]],
        ["p", "本组为可以核对的文字段。语音未随档导出。"],
        ["link", "核对冯萍账号留存活动", "blog/history"],
      ],
    },
    mail: {
      access: "truth",
      blocks: [
        ["p", "会见后交还给林一。信封没有邮戳，收件人一栏写着「给哥哥」。"],
        ["quote", "笨笨熊，你好久没回家了。妈妈最近总是哭，我不知道她为什么难过。你答应过我，要带我去看海。"],
        ["p", "后一段笔迹换成了黑色，纸面多处划改。"],
        ["quote", "林一，妈妈当时已经知道了。我有很多次机会告诉你，还是没有开口。以后你若想起来，先记得自己不是回来错了。"],
      ],
    },
  },
  "health-register": {
    "doctor-qu": {
      title: "医师执业公开登记｜曲医生",
      aliases: ["曲医生 麻醉科", "曲医生 科室", "医师登记"],
      byline: "医师公开信息 · 2026 年 4 月留档",
      blocks: [
        ["p", "本页为机构公开名录留存件。登记字段经院方人事复核，按四月公开名单转录。"],
        ["fields", [["姓名显示", "曲医生"], ["所在科室", "**麻醉科**"], ["执业专业", "麻醉相关诊疗"], ["信息来源", "医务部门公开名录 · 2026-04-08"]]],
        ["p", "机构公开值班资料与家属书面介绍由不同部门维护。请按各自的形成日期对读。"],
        ["link", "照护团队介绍存档", "health-register/home-team"],
      ],
    },
    "home-team": {
      title: "林海家庭照护联络说明 · 四月版",
      aliases: ["林海 照护团队", "曲医生 精神科会诊"],
      byline: "服务窗口公示副本 · 2026 年 4 月 10 日",
      blocks: [
        ["image", caseImages.folder, "服务窗口留存的四月版说明封套。"],
        ["fields", [["联络对象", "林海一户"], ["家属接待联络", "国内业务办公室"], ["家属版岗位栏", "**精神科会诊负责人：曲医生**"], ["送达", "2026-04-10 · 家属窗口"]]],
        ["p", "底页只留有业务办公室经办章，未见医院医务科核验章。公开更正栏未有更新。"],
        ["link", "对照医师登记", "health-register/doctor-qu"],
        ["link", "媒体对家属问询的跟进", "press/duoli-inquiry"],
      ],
    },
    supervision: {
      blocks: [
        ["p", "例行检查单 QK-0606，2026 年 6 月 6 日。检查范围为青山康宁转介服务，重点抽查预约登记和交接件归档。"],
        ["fields", [["检查发现", "两套名单的留档时间不一致，复核人一栏多处空白"], ["整改要求", "保留首录时间、修改记录和交付签收"], ["复核日期", "6 月 24 日 · 补核中"]]],
        ["link", "机构登记", "health-register/operator"],
        ["link", "院区合作服务说明", "care-center/service-agreement"],
      ],
    },
  },
  feng: {
    "project-attachment": {
      title: "周末伴学计划 · 签收联",
      aliases: ["RC-23-017", "如初教育 签收"],
      blocks: [
        ["image", caseImages.folder, "如初教育旧项目材料。第一联为项目摘要，第二联为签收登记。"],
        ["fields", [["档案号", "**RC-23-017**"], ["活动记录", "松桥路周六阅读课，首期八次"], ["第三方联络", "林氏集团国内业务办公室"], ["旧签收", "教材、教室及场地款由林博览确认"], ["归档补记", "2024 年核对项目联系人时一并回查「院外康复转运」协作登记"]]],
        ["p", "补记沿用同一联系人。两项业务分册归档，附件的款项类别和登记者可分开核查。"],
        ["link", "如初教育旧项目查询", "feng/projects?code=RC-23-017"],
        ["link", "工商公示｜院外康复转运", "registry/project"],
      ],
    },
  },
  "care-center": {
    "service-agreement": {
      title: "外联服务与接转地点说明",
      aliases: ["青山康宁 东院区", "恒远健康 服务协议"],
      byline: "青山康宁院务办 · 2026 年 5 月生效",
      blocks: [
        ["image", caseImages.campus, "京海市立医院东院区接转入口。"],
        ["fields", [["运营登记", "恒远健康管理"], ["受托事项", "青山康宁服务团队承接资料协调和院外随访"], ["交接规则", "跨机构转介以原始回单记载的接转地点为准"], ["对外地点", "青山中心 B 栋为自有服务点，接转住院部由原始回单另行列明"]]],
        ["p", "家属收到带青山抬头的材料时，可以用公开回执查询服务核对交接部门。不同接转点的内部床位号不在公开页公布。"],
        ["link", "市立医院院区名录", "directory"],
        ["link", "查机构运营登记", "health-register/operator"],
      ],
    },
    wards: {
      blocks: [
        ["p", "本期施工范围为青山中心 B 栋西侧等候区，探访登记由大厅前台受理。住院转介仍由受托人员处理。"],
        ["fields", [["一层", "服务大厅与来访登记"], ["二层", "家属接谈室"], ["三层", "康复评估与随访"], ["对外接转", "院内坐标仅用于服务中心，跨机构接转另有回单"]]],
        ["link", "外联服务与接转地点说明", "care-center/service-agreement"],
      ],
    },
  },
  "care-guide": {
    "family-symptoms": {
      blocks: [
        ["p", "同一家庭有多人不舒服时，可分开记下每个人首次发现不舒服的时间、就诊和家族病史，供复诊时核对。"],
        ["fields", [["现行版", "2026-05-16 · 更新家属问答"], ["调整说明", "缩减登记字段，统一转介说明"], ["旧版留存", "2026-03-17 · 服务站编辑存档"]]],
        ["link", "查看三月版原稿", "care-guide/family-symptoms-old"],
      ],
    },
    "family-symptoms-old": {
      title: "家族成员出现相似症状怎么办？ · 三月版",
      byline: "健康资料留档 · 2026 年 3 月 17 日",
      blocks: [
        ["p", "每位成员分别记录开始的日期，家系病史和个人就诊记录应各自标注。"],
        ["quote", "一同生活、同桌吃饭或使用同一批物品等共同经历，也可以写在备注栏。请记录能查证的接触时间，以及没有共同经历的家属。"],
        ["p", "五月更新后，「共同环境和接触」不再列入表格。"],
        ["link", "比较五月现行版", "care-guide/family-symptoms"],
      ],
    },
  },
  registry: {
    hengyuan: {
      blocks: [
        ["fields", [["登记名称", "恒远健康管理"], ["业务", "健康管理、照护运营及转介协调"], ["投资登记", "林氏集团下属京海林氏实业投资公司认缴 35%"], ["运营事项", "青山康宁委托运营及外联服务"]]],
        ["p", "对外投资与服务合同分别列存。三成五为企业登记中的持股比例。青山康宁的接转窗口属服务合同事项。"],
        ["link", "投资企业与委派人员附录", "registry/holding"],
        ["link", "查看医疗机构公示", "health-register/operator"],
        ["link", "外联服务说明", "care-center/service-agreement"],
      ],
    },
    holding: {
      title: "京海林氏实业投资公司 · 任职与对外投资",
      aliases: ["林博览 恒远健康 实业投资", "恒远 股权"],
      blocks: [
        ["p", "集团全资投资子公司。2025 年度境内投资表存档。"],
        ["fields", [["控股股东", "林氏集团股份有限公司 · 100%"], ["对外投资", "恒远健康管理 · 35%"], ["派出管理代表", "林博览，按 2025-11-19 任职纪要负责境内健康投资事项"], ["业务往来", "如初文化为项目协作方，登记表未列持股"]]],
        ["link", "回恒远健康管理公开资料", "registry/hengyuan"],
      ],
    },
  },
  evidence: {
    "nurse-statement": {
      blocks: [
        ["p", "询问转录｜陈念，原东院区夜班护士。记录日期 2026 年 6 月 23 日。本人核对文字后签收。"],
        ["quote", "6 月 21 日，我是夜班接早班。三点四十左右有个女人到 201，登记叫冯如。她进门前叫了一声哥哥。我把门给她带上，又去给别床取被子。"],
        ["quote", "我回来时她正蹲在床边。她把一张折过的纸放在床沿，临走跟我说，等我哥哥醒过来，你别说我是来看他的。我当时以为她认错了房。"],
        ["p", "陈念没有看到纸上的字。201 的探视时间和签名可查当班登记。床边留下的纸条由林一提供。"],
        ["link", "对照 201 探视登记", "evidence/visitor-log"],
        ["link", "查看林一提交的纸条", "evidence/bedside-note"],
        ["link", "核对原始交班页", "evidence/handover"],
        ["link", "303 观察室监控回放", "evidence/ward-camera"],
      ],
    },
    "visitor-log": {
      title: "原件副本 · 夜班探视登记",
      access: "late",
      blocks: [
        ["fields", [["日期", "2026-06-21"], ["登记时间", "03:42"], ["访客姓名", "冯如"], ["床位", "201"], ["经手", "陈念"], ["归档备注", "原栏为临时探视，询问记录后补为家属访问"]]],
        ["link", "对照陈念笔录", "evidence/nurse-statement"],
        ["link", "查看纸条", "evidence/bedside-note"],
      ],
    },
    "bedside-note": {
      title: "林一提交 · 床边纸条",
      access: "late",
      blocks: [
        ["quote", "笨笨熊，别睡了。"],
        ["p", "林一离开医院后交给调查方。纸角有两道折痕。登记员注明，林一记得妹妹小时候总用这个称呼；他拿到纸条时没有看见送来的人。"],
        ["link", "比对陈念的询问记录", "evidence/nurse-statement"],
      ],
    },
    "independent-assessment": {
      title: "林画授权共享 · 海外评估摘要",
      access: "rescued",
      blocks: [
        ["p", "共享者 Katty。林画同意让调查者查看经删节的说明，只保留这次评估的时间、范围和接触史，不公布个人检查底稿。"],
        ["fields", [["评估时间", "2026 年 6 月下旬 · 离院后"], ["记录范围", "既往症状、离院情况及接触史"], ["记录说明", "林画称未领取家中该批补品；建议与国内同批发放和留样记录对照"]]],
        ["p", "Katty 来信说，听到说几个孩子都得了同样的病，她第一时间只问了林画。她在救援后把林画能回忆的住院日期同意交给办案人员。"],
        ["link", "核对批次检验", "evidence/lab"],
        ["link", "核对救援交接", "evidence/rescue"],
      ],
    },
  },
  archive: {
    "audit-2024": {
      blocks: [
        ["image", caseImages.folder, "内审工作底稿封套。底稿与凭证登记分装。"],
        ["p", "内审编号 LS-2024-A06。2024 年 11 月归档。业务负责人和第三方经办人请分栏核对。"],
        ["fields", [["抽查一", "2023 年项目 RC-23-017，公开用途为周末伴学，签收联由林博览确认"], ["抽查二", "院外康复转运，合作联系人为如初文化，另见历年付款"], ["未闭合事项", "请负责人就同期两笔经手款提交各自的用途佐证"], ["保留意见", "项目协作登记未反映实际管理指令，需核对后续接收人"]]],
        ["link", "旧项目签收联", "feng/project-attachment"],
        ["link", "查看转运付款单", "evidence/payment"],
        ["link", "对照投资企业历史登记", "registry/holding"],
      ],
    },
  },
  foundation: {
    "interview-2026": {
      title: "林博览谈国内项目交接 · 论坛发言整理",
      byline: "合作项目办公室 · 2026 年 5 月",
      blocks: [
        ["image", "assets/portraits/lin-bolan.webp", "林博览 · 基金会档案照", "portrait"],
        ["p", "主持人问到集团国内业务近况。林博览说自己在基金会跑了许多地方，当时没人问是谁批下的钱。大家见面第一句总说林海身体如何。"],
        ["quote", "替人守着的是别人的位置，自己要接的也只能是自己的。公司先要想清楚，这些年究竟是谁在做事。"],
        ["link", "回看基金会早期访谈", "foundation/interview"],
        ["link", "核对集团员工信", "company/founder-letter"],
      ],
    },
  },
};

const caseMemorialSite = {
  title: "往生纪念馆",
  domain: "wangsheng-memorial.local",
  description: "网上纪念册及家属分享卡核验。提供旧纪念页访问。",
  keywords: ["往生纪念馆", "网上纪念册", "家属分享卡", "网络纪念馆"],
  skin: "memorial",
  navigation: [["纪念档案查询", "memorial"]],
  pages: {
    "": { title: "纪念档案查询" },
    remembrance: {
      title: "留给小萍",
      access: "memorial",
      blocks: [
        ["image", caseImages.birthday, "家属上传的纪念照片。"],
        ["h", "2023 年 10 月 28 日"],
        ["p", "今天把你那张相片从相机里洗了出来。背面是你写的。我以前催你把相机收起来，反而忘了问你学了多久。"],
        ["h", "2023 年 11 月 18 日"],
        ["p", "你妈妈说家里就照之前一样。我从门口经过，听见你的闹钟。它还是响两遍。"],
        ["h", "2024 年 1 月 15 日"],
        ["p", "有人穿着你那件浅蓝外套，在厨房找一个掉了把的杯子。她说我又没敲门。我在厨房门边站了好一会儿。"],
        ["link", "回到档案查询", "memorial"],
      ],
    },
  },
};

function installCasePublication(sites) {
  sites.memorial = caseMemorialSite;
  for (const [section, pages] of Object.entries(casePages)) {
    for (const [id, content] of Object.entries(pages)) {
      sites[section].pages[id] = { ...sites[section].pages[id], ...content };
    }
  }
  const add = (route, ...blocks) => {
    const [section, id = ""] = route.split("/");
    sites[section].pages[id].blocks.push(...blocks);
  };
  add("university", ["link", "研究生项目一览", "university/courses"]);
  add("press/wang-duoli", ["link", "后续｜王多丽问询过照护安排", "press/duoli-inquiry"]);
  add("school", ["link", "摄影栏投稿说明", "school/photo-notice"]);
  add("school/memorial", ["link", "翻看家属随信寄来的旧纪念卡", "school/memorial-card"]);
  add("blog", ["link", "放学那棵树", "blog/tree"], ["link", "它坐在我想坐的地方", "blog/cat"],
    ["link", "妈说先把碗拿出来", "blog/kitchen"], ["link", "今天又梦见了小时候", "blog/condolences"]);
  add("blog/uncle", ["p", "我把动态设成自己可见了。原片留在卡里，今天不想再去问他。"]);
  add("blog/gift", ["link", "看哥哥交给校友会的生日旧照", "alumni/birthday"]);
  add("feng/projects", ["link", "查看项目签收联", "feng/project-attachment"]);
  add("company/founder-letter", ["p", "刚回京海那年，国内的路是博览带我去认的。我还记得他把每家办公室的门牌记在本子上。公司能走到今天，有他那几年跑出来的功劳。"]);
  add("foundation/interview", ["link", "2026 年发言整理", "foundation/interview-2026"]);
  add("care-center", ["image", caseImages.campus, "合作转介单位的东院区入口。"], ["link", "外联服务说明", "care-center/service-agreement"]);
  add("health-register", ["link", "医师执业登记｜曲医生", "health-register/doctor-qu"]);
  add("evidence", ["link", "201 探视登记", "evidence/visitor-log"], ["link", "林一提交的纸条", "evidence/bedside-note"],
    ["link", "林画授权的海外评估", "evidence/independent-assessment"]);
  add("evidence/handover", ["link", "核对 201 探视登记", "evidence/visitor-log"]);
  add("evidence/pickup", ["fields", [["接送确认", "6 月 17 日 · 林博览"], ["航班抵达", "6 月 20 日 18:40 · 机场到达台"], ["交接归档", "E-0620"]]]);
  add("evidence/consent", ["fields", [["首次登记", "6 月 20 日 17:10"], ["核验项", "现场核验本人同意（勾选）"], ["入院人签名", "空白"], ["交接归档", "E-0620"]]]);
  add("evidence/dispatch", ["fields", [["留样批号", "JH-2512"], ["林海、林晨、林心雨", "实收"], ["林画", "未领"], ["续供指令", "5 月 6 日 · 林博览签发"]]]);
  add("evidence/operation", ["link", "核对公开问询报道", "press/duoli-inquiry"]);
  add("evidence/rescue", ["link", "林画授权共享的海外评估", "evidence/independent-assessment"]);
  add("archive/letter", ["p", "来源说明：信封封皮写有冯萍的名字，内页没有投递记录。副本于 2026 年春归档，原稿没有可靠的落款日期。"]);
  for (const [id, page] of Object.entries(sites.evidence.pages)) {
    page.access ??= id === "payment" ? "receipt" : id === "rescue" ? "rescued" : "late";
  }
  for (const page of Object.values(sites.diary.pages)) page.access = "diary";
  sites.transfer.pages["05"].access = "receipt";
  sites.album.pages.private.access = "private-album";
  sites.press.pages["case-report"].blocks = [["p", "京海晚报 · 报道更新"]];
}
