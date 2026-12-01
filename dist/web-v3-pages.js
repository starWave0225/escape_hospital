"use strict";

const V3Sites = {
  alumni: {
    domain: "beiqiao-alumni.local", title: "北桥大学校友网",
    description: "北桥大学校友办公室发布的毕业生档案、人物访谈与校友投稿。",
    keywords: ["北桥大学 校友 优秀毕业生 林一 京海 返国 看海"],
    skin: "campus",
    navigation: [["校友首页", "alumni"], ["毕业生档案", "alumni/lin-yi"], ["校友访谈", "alumni/return"]],
    pages: {
      "": {
        title: "校友动态",
        blocks: [["link", "优秀毕业生｜林一", "alumni/lin-yi"], ["link", "走出去，也要走回来", "alumni/return"]],
      },
      "lin-yi": {
        title: "优秀毕业生｜林一", byline: "校友工作办公室 · 2023 年 6 月",
        blocks: [
          ["fields", [["姓名", "林一"], ["入学年份", "2019"], ["毕业年份", "2023"]]],
          ["p", "林一本科毕业后参加了两届京海校友交流活动。后由本人更新去向，于 2024 年秋赴海岬大学攻读硕士。"],
          ["link", "核对公开履历", "career/lin-yi"], ["link", "阅读校友访谈", "alumni/return"],
        ],
      },
      return: {
        title: "走出去，也要走回来", byline: "北桥大学校友通讯 · 2026 年 5 月",
        blocks: [
          ["p", "本期回访 2023 届毕业生林一。采访由校友编辑部通过邮件完成。"],
          ["quote", "六月回京海。家里一直问我哪天到。我还没告诉他们几点落地，先等学校把最后一份手续办完。"],
          ["link", "同一位校友的旧照投稿", "alumni/birthday"],
        ],
      },
      birthday: {
        title: "旧照投稿｜七岁生日", byline: "投稿人 林一 · 相册说明",
        blocks: [
          ["fields", [["拍摄日期", "2014 年 5 月 18 日"], ["相片背面的字", "小萍七岁生日，哥哥答应带我去看海。"]]],
          ["p", "这条旧稿保留了相片背面的文字。原图链接在校友网改版后已失效。"],
          ["link", "返回校友访谈", "alumni/return"],
        ],
      },
    },
  },
  "health-watch": {
    domain: "jinghai-health-watch.local", title: "京海健康观察", skin: "health",
    description: "京海本地健康新闻、公开消息核对及专题整理。",
    keywords: ["健康观察 林家 病例时间线 遗传 财富的诅咒 王多丽 林海 林画"],
    navigation: [["首页", "health-watch"], ["事件时间线", "health-watch/timeline"], ["资料解读", "health-watch/family"]],
    pages: {
      "": {
        title: "健康新闻与资料",
        blocks: [["link", "林氏家族健康危机时间线", "health-watch/timeline"], ["link", "家族疾病真的会连续出现吗？", "health-watch/family"]],
      },
      timeline: {
        title: "林氏家族健康危机时间线", byline: "资料整理 · 2026 年 6 月",
        blocks: [
          ["fields", [["2026 年 4 月", "王多丽在手术中去世。家属披露为医疗事故。"], ["2026 年 5 月", "林海暂停公开活动。林晨、林心雨、林画的近况随后由家属陆续转达。"], ["2026 年 6 月", "媒体收到多份目的地说明，实际接收情况有待核实。"]]],
          ["link", "查阅京海晚报的家属公开资料", "press/lin-family"],
          ["link", "家族疾病真的会连续出现吗？", "health-watch/family"],
        ],
      },
      family: {
        title: "家族疾病真的会连续出现吗？", byline: "报道资料说明",
        blocks: [
          ["p", "坊间所说的「一家人都得了同一种病」没有附上诊断材料。目前报道谈到的人里，林海与王多丽也没有血缘关系。"],
          ["p", "报道时间线目前只记录姓名、事件和消息出处。共同因素仍需用原始资料核对。"],
          ["link", "回看事件时间线", "health-watch/timeline"],
        ],
      },
    },
  },
  foundation: {
    domain: "bolan-foundation.local", title: "博览公益基金会", skin: "foundation",
    description: "基金会介绍、发起人访谈及历年公益项目。",
    keywords: ["博览公益基金会 林博览 医学 发起人 公益 项目合作"],
    navigation: [["基金会首页", "foundation"], ["发起人", "foundation/background"], ["项目公示", "foundation/projects"]],
    pages: {
      "": {
        title: "关于基金会",
        blocks: [["p", "项目办公室负责公开历年活动及合作单位。"], ["link", "发起人访谈", "foundation/interview"], ["link", "公益项目目录", "foundation/projects"]],
      },
      interview: {
        title: "林博览：我只是替哥哥守好这个家", byline: "发起人专访 · 基金会旧稿",
        blocks: [
          ["image", "assets/portraits/lin-bolan.webp", "林博览（资料照片）", "portrait"],
          ["p", "访谈录于基金会一次志愿者活动后。谈到在省医学院读书和后来打理国内业务的经历，林博览说他和表兄林海从小一起长大。他读过省医学院，后来选择了经营。林海把国内的事交给他，让他慢慢学经营。"],
          ["quote", "我哥以前不放心我熬夜。后来他忙起来，倒是我提醒他按时吃饭。家里的事多了，总得有人记着。"],
          ["link", "发起人履历", "foundation/background"],
        ],
      },
      background: {
        title: "从医学生到企业管理者", byline: "发起人档案 · 对外简介",
        blocks: [
          ["fields", [["发起人", "林博览"], ["早年经历", "曾修读医学"], ["企业经历", "林氏集团国内业务负责人"]]],
          ["link", "阅读访谈原文", "foundation/interview"], ["link", "核对集团管理团队", "company/team"],
        ],
      },
      projects: {
        title: "历年公益项目公示", byline: "基金会项目办公室",
        blocks: [
          ["fields", [["公开项目", "社区阅读活动、家庭教育与志愿服务"], ["公开范围", "活动与合作单位摘要"], ["档案口径", "年度项目按各执行机构原编号保留"]]],
          ["link", "如初教育旧项目查询", "feng/projects"],
        ],
      },
    },
  },
  blog: {
    domain: "xiaoping-blog.local", title: "小萍的时光盒子", skin: "journal",
    description: "Ping_0518 的个人日志和旧相册。",
    keywords: ["小萍的时光盒子 Ping_0518 冯萍 博客 日志 摄影"],
    navigation: [["日志首页", "blog"], ["公开相册", "album"]],
    pages: {
      "": {
        title: "日志归档", byline: "Ping_0518 · 个人空间",
        blocks: [
          ["link", "今天哥哥又不理我", "blog/brother"], ["link", "林叔叔好奇怪", "blog/uncle"],
          ["link", "给哥哥的礼物", "blog/gift"], ["link", "查看 2023 年全部日志", "album/blog"],
        ],
      },
      brother: {
        title: "今天哥哥又不理我", byline: "Ping_0518 · 2023 年 9 月",
        blocks: [
          ["p", "哥说他只在沙发上眯五分钟。我问他相机能不能借他试一下，他嗯了一声，眼睛都没睁。等我从厨房出来，他还在原位。"],
          ["link", "相册《笨笨熊》", "album/bear"], ["link", "回日志首页", "blog"],
        ],
      },
      uncle: {
        title: "林叔叔好奇怪", byline: "Ping_0518 · 2023 年 9 月",
        blocks: [
          ["p", "林叔叔看到了我拍他加班的那条动态，非让我删掉。我问是不是我把他拍得太凶了，他又问我还拍了什么。我把那条动态设成了仅自己可见，原片还在。"],
          ["link", "查看隐藏的原片（需登录）", "album/overtime"], ["link", "回日志首页", "blog"],
        ],
      },
      gift: {
        title: "给哥哥的礼物", byline: "Ping_0518 · 2023 年 9 月",
        blocks: [
          ["p", "又翻到七岁生日那张。我想好了，等哥哥带我去看海，我就把海边拍的第一张给他。旧相册的登录名还是我给学校交照片时的署名。"],
          ["p", "写给自己：密码先写哥哥答应的那件事，只写那两个字的小写拼音。然后接上七岁照片背面那天的年月日，写满八位。中间什么都不用加。"],
          ["link", "还没有去过的海", "album/sealed"], ["link", "回日志首页", "blog"],
        ],
      },
      update: { title: "账号留言", access: "album" },
      history: {
        title: "留言历史", access: "shared", byline: "Ping_0518 · 旧账号记录",
        blocks: [
          ["fields", [["2023 年", "公开日志与旧相册"], ["2024 年初", "私密相册上传"], ["2026 年 6 月", "账号新增留言"]]],
          ["link", "核对新增留言", "blog/update"], ["link", "查看共享相册", "album/private"],
        ],
      },
    },
  },
  correspondence: {
    domain: "jinghai-mail.local", title: "私人通信存档", skin: "mail", searchable: false,
    description: "分享给调查者的消息与邮件副本。",
    navigation: [["通信目录", "correspondence"], ["回论坛私信", "inbox"]],
    pages: {
      "": {
        title: "共享通信",
        blocks: [
          ["link", "林博览的留言", "correspondence/bolan"],
          ["link", "2024 年聊天记录", "correspondence/chat-2024"], ["link", "2025 年聊天记录", "correspondence/chat-2025"],
          ["link", "2026 年回国前聊天记录", "correspondence/chat-2026"], ["link", "邮件与未寄出的信", "correspondence/mail"],
        ],
      },
      bolan: {
        title: "林博览的留言", access: "forum", byline: "林氏集团联络处 · 回信副本",
        blocks: [
          ["quote", "我是林一的表叔。你如果有他的消息，麻烦先告诉我那条帖是什么时候发的。涉及他现在的住处，请从集团联络处给我留言。"],
          ["link", "查看集团公开联络方式", "contacts/group"], ["link", "返回论坛私信", "inbox"],
        ],
      },
      "chat-2024": {
        title: "2024 年聊天记录", access: "shared", byline: "会话参与人 林一、冯如 · 按时间归档",
        blocks: [["fields", [["记录范围", "2024 年 · 家庭会话"], ["内容类型", "双方文字消息"], ["核对项", "称呼、发送时间与林一当时所在地点"]]], ["link", "查看下一年记录", "correspondence/chat-2025"]],
      },
      "chat-2025": {
        title: "2025 年聊天记录", access: "shared", byline: "会话参与人 林一、冯如 · 按时间归档",
        blocks: [["fields", [["记录范围", "2025 年 · 家庭会话"], ["内容类型", "双方文字消息"], ["核对项", "留学期间的联系与假期安排"]]], ["link", "查看回国前记录", "correspondence/chat-2026"]],
      },
      "chat-2026": {
        title: "2026 年回国前聊天记录", access: "shared", byline: "会话参与人 林一、冯如 · 按时间归档",
        blocks: [["fields", [["记录范围", "2026 年 6 月 · 回国前"], ["内容类型", "双方文字消息"], ["核对项", "回国决定、接机安排和最新联络时间"]]], ["link", "对照账号留言历史", "blog/history"]],
      },
      mail: {
        title: "邮件与未寄出的信", access: "late", byline: "只读副本 · 调查材料",
        blocks: [["fields", [["邮件", "林一的往来邮件"], ["手稿", "冯如未寄出的信"], ["编排", "按不同来源单独登记"]]], ["link", "返回案件资料", "evidence"]],
      },
    },
  },
  "care-center": {
    domain: "qingshan-care.local", title: "青山康宁疗养中心", skin: "clinic",
    description: "疗养中心介绍、院内服务和对外公告。",
    keywords: ["青山康宁疗养中心 青山 医院 病区 楼栋 公告"],
    navigation: [["中心首页", "care-center"], ["院区服务", "care-center/wards"], ["公告", "care-center/statement"]],
    pages: {
      "": {
        title: "来院服务与公告", byline: "中心办公室 · 对外服务信息",
        blocks: [
          ["p", "中心提供住院照护和康复服务。首次到访请在入口的服务台登记，探视安排以各病区当日通知为准。"],
          ["h", "来院服务"], ["link", "楼栋与服务窗口", "care-center/wards"],
          ["h", "公告栏"], ["link", "关于近日网络信息的说明", "care-center/statement"],
          ["link", "查阅机构公开登记", "health-register/operator"],
          ["link", "家属常见问题", "care-guide"],
        ],
      },
      wards: {
        title: "2026 年春季病区设施调整", byline: "院务办公室 · 设施通知",
        blocks: [
          ["fields", [["综合服务区", "来访登记、探视咨询"], ["住院区", "按照当日通知进入指定等候区"], ["B 栋", "楼层编号以院内导引牌为准"]]],
          ["p", "公开版附件列出楼栋和服务窗口。病房参观及其他进入安排由值班人员现场登记。"],
          ["link", "返回中心首页", "care-center"],
        ],
      },
      statement: {
        title: "关于近日网络信息的说明", byline: "青山康宁疗养中心 · 公告",
        blocks: [
          ["p", "近日网上出现有关本中心接收个别住院者的说法。中心称，相关入院手续按当时登记办理。应家属要求，院方暂未公布个人信息。"],
          ["p", "来访如需核对公示事项，可到服务窗口登记。"],
          ["link", "机构登记信息", "health-register/operator"],
        ],
      },
    },
  },
  "health-register": {
    domain: "jinghai-med-register.local", title: "京海医疗机构公示网", skin: "register",
    description: "公开查询医疗机构登记、经营主体及监督记录。",
    keywords: ["医疗机构 公示 登记 青山康宁 恒远健康管理 监督记录"],
    navigation: [["登记公示", "health-register"], ["机构登记", "health-register/operator"], ["监督记录", "health-register/supervision"]],
    pages: {
      "": {
        title: "医疗机构公开登记",
        blocks: [["link", "青山康宁疗养中心｜登记信息", "health-register/operator"], ["link", "青山康宁疗养中心｜监督记录", "health-register/supervision"]],
      },
      operator: {
        title: "青山康宁疗养中心｜登记信息", byline: "京海医疗机构公开登记",
        blocks: [
          ["fields", [["机构名称", "青山康宁疗养中心"], ["运营主体", "恒远健康管理"], ["公开事项", "机构名称、主体及变更记录"]]],
          ["link", "查询运营主体登记", "registry/hengyuan"], ["link", "打开监督记录", "health-register/supervision"],
        ],
      },
      supervision: {
        title: "青山康宁疗养中心｜监督记录", byline: "事项公开 · 检查记录",
        blocks: [
          ["fields", [["公开事项", "住院档案管理"], ["记录范围", "检查事项及后续整改状态"], ["附件范围", "个人就诊与住院资料由机构另行管理"]]],
          ["link", "返回机构登记", "health-register/operator"],
        ],
      },
    },
  },
  "care-guide": {
    domain: "qingshan-health.local", title: "青山健康科普站", skin: "guide",
    description: "青山健康科普文章与公开修订记录。",
    keywords: ["青山健康科普 家属 疾病 症状 共同环境 修订"],
    navigation: [["健康资料", "care-guide"], ["家属常见问题", "care-guide/family-symptoms"]],
    pages: {
      "": { title: "健康资料", blocks: [["link", "家族成员出现相似症状怎么办？", "care-guide/family-symptoms"]] },
      "family-symptoms": {
        title: "家族成员出现相似症状怎么办？", byline: "家属常见问题 · 修订稿",
        blocks: [
          ["p", "家属咨询时可备好各人首次出现异常的时间，以及已有的检查材料。公开问答仅供记录就诊前的基本情况。"],
          ["h", "版本记录"], ["fields", [["早期稿", "问答分为时间记录、家族病史和共同环境接触三项。"], ["现行稿", "页面标题与咨询方式保留，问题说明已重新整理。"]]],
          ["link", "返回健康资料", "care-guide"],
        ],
      },
    },
  },
  finance: {
    domain: "harbour-finance.local", title: "海港财经", skin: "finance",
    description: "海外业务、财经访谈和公开人物资料。",
    keywords: ["海外财经 海港财经 Katty 林画 林氏集团 海外业务"],
    navigation: [["财经首页", "finance"], ["人物专题", "finance/katty-lin-hua"]],
    pages: {
      "": { title: "海外业务与人物", blocks: [["link", "Katty 与林画｜公开资料索引", "finance/katty-lin-hua"]] },
      "katty-lin-hua": {
        title: "Katty 与林画｜公开资料索引", byline: "海港财经 · 海外业务资料",
        blocks: [
          ["image", "assets/press/lin-hua-alumni-interview.webp", "林画在海外校友开放日接受采访（资料照片）。"],
          ["p", "Katty 曾协办海外校友开放日，之后负责林氏集团的海外业务。林画出现在当年的活动报道和学生采访中。"],
          ["link", "查阅校友活动完整访谈", "press/lin-hua-interview"], ["link", "海外活动的联络方式", "press/alumni"],
        ],
      },
    },
  },
};

const V3PageAdditions = {
  press: {
    "lin-study": {
      title: "林氏长子林一赴海外深造",
      blocks: [
        ["p", "京海晚报 · 2024 年 8 月 30 日 · 人物"],
        ["p", "林氏集团创办人林海的长子林一将赴海岬大学攻读国际企业管理硕士。林一本科毕业于北桥大学。校友工作办公室证实，他已办妥 2024 年秋季入学手续。"],
        ["link", "北桥大学毕业生档案", "alumni/lin-yi"], ["link", "京海校友交流会旧照", "press/lin-family"],
      ],
    },
    "lin-health": {
      title: "林氏家族多名成员近况引发关注",
      blocks: [
        ["p", "京海晚报 · 2026 年 6 月 16 日 · 本地"],
        ["p", "林海自五月起暂停公开活动。林晨、林心雨与林画的近况由家属先后通过集团联络处转达。有报道把这几则消息合称为「林家集体患病」，本报尚未取得各人的检查记录。"],
        ["p", "王多丽于四月去世。家属称她的手术与其余几人的休养安排没有直接关系。相关说明仍未公布医院名称。"],
        ["link", "集团最早回应", "press/lin-hai"], ["link", "查阅公开消息时间线", "health-watch/timeline"],
      ],
    },
    "case-report": {
      title: "京海案件特别报道", access: "ending",
      blocks: [["p", "本专题根据已核实的救援与调查通报更新。"]],
    },
  },
  company: {
    team: {
      title: "管理团队",
      blocks: [
        ["fields", [["创办人", "林海"], ["国内业务负责人", "林博览"], ["海外业务负责人", "Katty"]]],
        ["p", "旧版通讯录保留的归档短号：林海 LH003，林博览 **LB017**，Katty KT028。新通讯录改用邮箱，旧附件仍沿用这些编号。"],
        ["link", "法定代表人变更公告", "company/representative"], ["link", "创办人致员工的一封信", "company/founder-letter"],
      ],
    },
    "founder-letter": {
      title: "创办人林海致员工的一封信",
      blocks: [
        ["p", "林氏集团 · 员工通讯存档 · 2024 年"],
        ["quote", "这两年我想多带一批年轻人到实际业务里。他们先从项目做起，做过了才知道每个人能负责什么。新安排会在各部门会议上逐步公布。"],
        ["link", "查看管理团队", "company/team"], ["link", "查阅最新公司公告", "company/representative"],
      ],
    },
  },
  album: {
    bear: { title: "笨笨熊" },
    overtime: { title: "林叔叔又在加班" },
  },
  feng: {
    founder: {
      title: "冯如：从一间教室到如初教育",
      blocks: [
        ["p", "如初文化 · 创办人旧稿"],
        ["p", "冯如最初只租了一间教室。放学后家长还没来接，孩子们就坐在原来的座位上等，她把书架上能借出去的书都做了登记。后来，周末课和家庭活动也从这里开始。"],
        ["link", "查询如初教育旧项目", "feng/projects"], ["link", "节目访谈《育儿经》", "parenting"],
      ],
    },
  },
  registry: {
    hengyuan: {
      title: "恒远健康管理｜企业登记",
      blocks: [
        ["fields", [["登记名称", "恒远健康管理"], ["公示范围", "主体信息、历次变更、对外投资目录"], ["关联核对", "青山康宁疗养中心运营主体"]]],
        ["link", "查看医疗机构公示", "health-register/operator"], ["link", "对照林氏集团公开登记", "registry/lin"],
      ],
    },
  },
  archive: {
    "audit-2024": {
      title: "2024 年内部审计计划", access: "late",
      blocks: [
        ["p", "林氏集团 · 归档索引 · 2024 年"],
        ["fields", [["档案类别", "计划与审查范围"], ["列入事项", "如初教育合作、公益款项及医疗相关合作"], ["附件", "历史项目摘要、付款凭证、审计工作底稿"]]],
        ["link", "核对如初教育旧编号", "feng/projects"], ["link", "查阅历年项目付款单", "evidence/payment"],
      ],
    },
  },
  evidence: {
    "ward-camera": { title: "303 观察室 · 监控回放", access: "late" },
    "nurse-statement": {
      title: "陈念的证言", access: "late",
      blocks: [
        ["p", "询问记录 · 陈念／原病区护士"],
        ["fields", [["记录类别", "口述证言"], ["核对对象", "访客登记、当班人员、病区交接记录"], ["归档方式", "证言与原始记录分开保存"]]],
        ["link", "核对原始交班页", "evidence/handover"], ["link", "303 观察室监控回放", "evidence/ward-camera"], ["link", "返回案件资料", "evidence"],
      ],
    },
  },
};
