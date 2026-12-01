const HospitalCase = (() => {
  const nurseBirthday = { month: 7, day: 14 };
  const nursePhonePin = [nurseBirthday.month, nurseBirthday.day].map((part) => String(part).padStart(2, "0")).join("");
  const opening = [
    { shot: "airport", seconds: 7, text: "我叫林一。2026 年 6 月，我在国外办完毕业手续，买了回京海的机票。" },
    { shot: "airport", seconds: 7.8, text: "妈妈打过很多次电话。她说身体好转，想出国康养，家里有表叔照看，叫我别回去。" },
    { shot: "airport", seconds: 7, text: "我还是想回去看看他们。我给家里每个人都备了礼物。" },
    { shot: "car", seconds: 8.3, text: "来接我的是老周，从小看着我长大的司机。他说表叔有事，晚饭已经安排好了。我靠在后座上睡了过去。" },
    { shot: "black", seconds: 7.4, text: "中间我好像醒过一次。头顶有盏白灯，有人按着我的胳膊。再往后，我就记不清了。" },
  ];

  const documents = {
    wrist: ["林一的入院腕带", "201 病房", "林一，25 岁。床位 201。入院日期：2026 年 6 月。腕带背面有行小字：随身物品暂存一楼挂号室。"],
    note: ["床垫下的字条", "201 病房", "笨笨熊，别睡了。"],
    rounds: ["夜间巡查单", "201 病房", "201 床的病人醒后须送处置室复查。交接期间不得离开病区。附注：如遇林先生来电，直接转值班室。"],
    pickup: ["机场接送回执", "103 挂号室", "老周受林博览委派，接了林一送往青山康宁疗养中心。航班 18:40 落地，接机安排在三天前已经确认。"],
    photo: ["林海的家庭合照", "201 床尾旧书", "林海与王多丽带着三个孩子一起合影。背面写着林晨、林心雨、林画。"],
    contacts: ["值班号码簿", "202 值班室", "家属接送联系人：冯如、林博览。海外办公室总机附在林氏集团的回访联系人一栏。向院外拨号可用通讯室座机。"],
    nurseBirthday: ["夜班护士的交班便笺", "202 值班室 · 值班桌抽屉", `手机在 202 值班室充电，换班时帮我收一下。\n另一种笔迹在下面补了一句：${nurseBirthday.month} 月 ${nurseBirthday.day} 日你生日，别换班，我们给你留块蛋糕。`],
    consent: ["提前签好的入院同意记录", "203 处置室", "患者林一。办理时间 17:10。就诊原因栏写着‘家族病史’，意愿一栏已经勾选‘本人同意’。这份文件是在飞机降落前填完的。"],
    escort: ["冯如的探视申请", "203 处置室", "林一被送院以后，冯如才来要求见儿子。值班员接到林博览同意探视的通知，留了冯如的姓名。"],
    maintenance: ["住院部夜间维修交接单", "101 检查室", "地下室铁门钥匙暂存 101 检查室。三楼应急照明熔断器已拆下，备件在 B03 设备间。取到备件后，带到 B01 配电室恢复供电。"],
    lab: ["送检回执与签收单", "102 药房", "送检物来自林海、林晨和林心雨收到的同一批补品。回执注明检出同一种未列明的外来成分。签收人林博览。另一份留样标着冯如的名字，出自同一批货。"],
    route: ["后勤动线图", "B02 洗衣房", "救护车可以从东侧后勤门靠近住院楼。内门锁着，备用钥匙与应急照明备件都由 B03 设备间保管。图上标出了三楼还在使用的病房。"],
    wristHua: ["林画的海外转介回单", "二楼交接夹", "林画，2026 年 5 月。国内名单上的接收栏空白，海外办公室另附独立诊疗确认。经办人 Katty。"],
    morning: ["林晨的口述", "301 旧病房", "林晨记得爸爸先出现了症状，到了五月，自己与心雨也先后不舒服。他记得林画在 Katty 安排下出国检查。"],
    admissions: ["五月住院名册", "302 档案室", "林海、林晨、林心雨留有接收签名，名单上林画一栏附海外转介备注。安排人林博览。六月同册追加林一。"],
    transfer: ["当夜转送单", "302 档案室", "青山康宁疗养中心东院区，松桥路 18 号。林海在 303、林晨在 301。来电询问病房者转林博览。"],
    original: ["被抽走的原始交班页", "303 观察室", "林海在四月前已有失神和步态异常。林晨、林心雨后来也出现类似症状，均曾收到同批补品。原页还有一条：林博览要求对来访者隐去房号。落款下方写着‘此页不随正式记录归档’。\n\n夹页是 303 的来访监控转写。林博览在床边给林海读报，读着读着停了下来：“我努力了一辈子，所有人都觉得，那是因为我有个好哥哥。”"],
    surgery: ["王多丽的手术改期消息", "303 值班记录", "四月，王多丽在住院时问起曲医生。护士答他在麻醉科。林博览得知后给医生打了电话，王多丽随后死在手术台上。"],
    recording: ["国内办公室录音副本", "302 档案室", "办公室录音里，冯如问那些补品为什么没用。林博览拿出写着她名字的药方，提醒她，东西是她送去的。她追问为什么牵扯林一，他只问，如果事情败露，谁会相信她。"],
    letter: ["国内业务审计底稿", "302 档案室", "林海回京后要求全面审计国内业务，范围包括关联交易、公益资金和医疗投资。两笔合作款流向关联公司，缺少相应的服务凭据。"],
    board: ["2024 年董事会纪要", "Katty 回传", "林海拟将国内业务逐步交给林一、林晨等年轻人，林一回国先跟林博览工作。Katty 负责海外业务。"],
    forumPost: ["林一的论坛求救帖", `202 值班室 · 论坛账号「${HospitalForum.author}」`, HospitalForum.post],
    call: ["给 Katty 的求助电话", "202 值班室", "林一用值班室的手机联系 Katty，报出青山康宁的门牌与病房号。她从海外请京海同事联系警方到场接应。"],
  };

  const tools = {
    knife: ["餐刀", "从 201 床垫下找到，旁边有一张折得很小的纸条。"],
    phoneKey: ["通讯室钥匙", "打开 202 值班室内侧的通讯室。和门互动时自动使用。"],
    archiveKey: ["档案室钥匙", "打开三楼 302 档案室。和门互动时自动使用。"],
    basementKey: ["地下室钥匙", "从 101 检查室找到。打开一楼楼梯口通往地下室的铁门。"],
    fuse: ["应急照明备件", "从 B03 设备间找到。带去 B01 配电室，接通三楼的应急照明。"],
    exitKey: ["后勤门钥匙", "打开 B02 洗衣房外的后勤门。和门互动时自动使用。"],
  };

  const findings = [
    { title: "林一为何被送进医院", documents: ["wrist", "pickup", "consent", "admissions"], conclusion: "林博览提前安排接机和送院。所谓‘本人同意’的登记早于航班落地。" },
    { title: "所谓的家族遗传", documents: ["lab", "original", "morning", "transfer"], conclusion: "几人的症状与同一批补品有关。住院记录被删改，病房号被隐去。冯如自己的补品也牵涉其中。" },
    { title: "王多丽之死与冯如的选择", documents: ["surgery", "recording", "escort"], conclusion: "王多丽问起曲医生后，林博览给医生打了电话。冯如送过补品，受威胁后帮助隐瞒。她得知林一被关押后要求探视。" },
    { title: "林博览的夺权目的", documents: ["board", "letter", "original"], conclusion: "林海拟让年轻一代接手国内业务，并全面审计关联项目。林博览既怕旧账败露，也无法忍受总被当作哥哥的附属。" },
    { title: "床边的纸条与海外的回音", documents: ["note", "escort", "wristHua", "photo", "call"], conclusion: "冯萍于 2023 年去世。冯如探视之后记忆不全，林一在床垫下找到纸条。林画五月已赴海外，Katty 从海外联系了接应人员。" },
  ];

  const memories = {
    "1F-vision": {
      title: "门廊的灯",
      object: "钥匙",
      x: 598,
      top: 283,
      relations: [["冯如", "母亲", "我以为家里真出了事，她一定会打电话告诉我。"]],
      detail: "出国前，妈妈在门廊替我扣上领口那颗扣子。\n\n「你到那边把书念好。家里的事，我来管。」\n\n她没问我什么时候回来。我以为只要真出了事，她总会打电话告诉我。",
    },
    "2F-vision": {
      title: "切歪的蛋糕",
      object: "生日纸牌",
      x: 537,
      top: 338,
      relations: [["冯萍", "同母异父的妹妹", "我以为她随妈妈姓，是因为她爸爸一直没回来。"]],
      detail: "我把切得厚的那一块推给她。她低头用叉子拨着奶油。\n\n「哥，为什么你姓林，我姓冯？」\n「你随妈妈姓呀。来，看看下午那道题。」\n\n我当时以为，她只是又听谁问起那个从没回来过的人。",
    },
    "3F-vision": {
      title: "答应过的事",
      object: "袖扣",
      x: 617,
      top: 310,
      relations: [["林博览", "表叔", "爸爸不在的时候，我总觉得先找表叔就对了。他答应我的事都记得。"]],
      detail: "打雷的那晚，我从被子底下攥住他的袖口。\n\n「你明天还来吗？」\n「来。你安心睡，我答应你的事什么时候忘过？」\n\n第二天他果然赶来了。后来有事找不到爸爸，我也总是先给表叔打电话。",
    },
    "B1-vision": {
      title: "电话那头的碗筷",
      object: "听筒",
      x: 742,
      top: 331,
      relations: [
        ["林海", "父亲", "我以为回去吃顿饭，就能认识他在海外的家。"],
        ["林晨、林心雨、林画", "同父异母的弟妹", "爸爸和王多丽的三个孩子。我记得电话里他们的名字。"],
        ["王多丽", "父亲的妻子", "林晨、林心雨和林画的母亲。"],
      ],
      detail: "电话里有人摆了碗筷。爸爸用手捂了下话筒，又把声音放轻。\n\n「林晨、心雨，还有林画。等你回来，咱们一起吃顿饭。」\n\n我记住了三个名字。听他说起王阿姨，我很想见见这个在海外的家。我还以为那顿饭很快就能吃上。",
    },
  };

  function spot(id, label, x, top, icon = "档") {
    return { id, label, x, top, icon };
  }

  const locations = {
    "2F-hall": [spot("meet", "查看夜班交接夹", 1690, 358, "人")],
    "2F-room-2": [spot("phone", "打开通讯室并拨号", 778, 375, "话"), spot("rescue", "查看值班室的手机", 580, 365, "话")],
    "1F-room-3": [spot("front", "查看正门", 773, 348, "门")],
    "3F-room-1": [spot("morning", "和林晨说话", 598, 395, "人")],
    "3F-room-3": [spot("surgery", "查看护士记录的四月来电", 587, 397, "档")],
    "B1-room-1": [spot("power", "接通应急照明", 612, 345, "电")],
    "B1-room-2": [spot("exit", "打开后勤门", 754, 325, "门")],
  };

  function container(id, label, outline, contents, options = {}) {
    return { id, label, outline, contents, art: "drawer", ...options };
  }

  const storage = {
    "2F-room-1": [
      container("bedside", "床头柜抽屉", [331, 353, 63, 47], ["battery", "wrist", "rounds"]),
      container("old-book", "床尾的旧书", [258, 360, 45, 26], ["photo"], { art: "book", requires: "note" }),
    ],
    "2F-room-2": [container("desk", "值班桌抽屉", [658, 342, 61, 124], ["phoneKey", "archiveKey", "contacts", "nurseBirthday"])],
    "2F-room-3": [container("treatment", "处置台下的铁盒", [280, 376, 66, 40], ["consent", "escort", "medicine-2F-room-3"], { art: "case" })],
    "1F-room-1": [container("exam-drawer", "检查室柜子抽屉", [529, 338, 88, 35], ["spare-battery", "maintenance", "basementKey"], { cabinet: [521, 311, 104, 153] })],
    "1F-room-2": [container("pharmacy", "药柜抽屉", [812, 372, 79, 63], ["lab", "medicine-1F-room-2"])],
    "1F-room-3": [container("reception", "挂号台下面的抽屉", [473, 324, 203, 37], ["pickup"])],
    "3F-room-2": [container("filing", "档案柜抽屉", [812, 297, 73, 148], ["admissions", "transfer", "recording", "letter"])],
    "3F-room-3": [container("observation", "观察室床边柜", [477, 360, 117, 101], ["original"])],
    "B1-room-2": [container("linen", "洗衣房置物架上的铁盒", [780, 372, 60, 40], ["route"], { art: "case" })],
    "B1-room-3": [container("toolbox", "设备间工具箱", [567, 353, 91, 45], ["exitKey", "fuse"], { art: "case" })],
  };

  const icons = {
    memory: "memory",
    wrist: "wristband", wristHua: "wristband", note: "note", photo: "photo", nurseBirthday: "note",
    recording: "cassette", letter: "letter", contacts: "notebook", admissions: "notebook", route: "plan",
    morning: "transcript", surgery: "transcript", call: "transcript", forumPost: "transcript",
    phoneKey: "key", archiveKey: "key", basementKey: "key", exitKey: "key", knife: "knife", fuse: "fuse",
  };

  return { opening, documents, tools, findings, memories, locations, storage, icons, nursePhonePin };
})();
