"use strict";

const WebEvidenceSites = {
  diary: {
    domain: "feng-diary.local",
    title: "冯如的育儿日记",
    description: "冯萍扫描的日记副本。",
    keywords: [],
    searchable: false,
    pages: {
      "": {
        title: "冯如的育儿日记",
        blocks: [
          ["diary-note", "冯萍：我按原来的顺序扫了几页。正文和夹页都是她的。我用铅笔在薄纸背面写了三行字，正面扫出来是反的。对着灯从另一侧看就清楚。"],
          ["link", "翻开第一页 · 等他回家", "diary/waiting"],
        ],
      },
      waiting: {
        title: "日记 · 等他回家",
        blocks: [
          ["p", "2005 年秋。我给林一留了厨房的灯。他问他爸几点回来，我说航班晚了。后来我才想起来，这回没人说要回来。"],
          ["diary-photo", "kitchen-2005", "2005 年秋。厨房的灯亮着，四岁的林一趴在桌边等父亲。"],
          ["diary-imprint", "①", "nalob"],
          ["link", "翻开折起的夹页", "diary/talisman"],
        ],
      },
      talisman: {
        title: "日记 · 折起的夹页",
        blocks: [
          ["p", "林海又寄来一张照片，餐桌上摆了四副碗筷。我数了两遍，也没看见林一那副。"],
          ["diary-photo", "four-place-settings-night", "林海寄来的照片。桌上正好摆了四副碗筷。"],
          ["scene", "talisman", "红黑两色的符纹渗进了黄纸。"],
          ["quote", "林一小时候总等他回来吃饭。后来我只好先把他的那碗收起来。"],
          ["link", "翻到下一页", "diary/school"],
        ],
      },
      school: {
        title: "日记 · 林一放学",
        blocks: [
          ["p", "林一放学回来踩了一脚泥。我叫他换鞋，他说今天考了满分。我把卷子晾在窗边，又给他煮了一碗面。"],
          ["diary-photo", "after-school", "林一放学回家。卷子晾在窗边，厨房里有一碗刚煮好的面。"],
          ["link", "翻看夹在后面的照片", "diary/photo"],
        ],
      },
      photo: {
        title: "日记 · 照片背面",
        blocks: [
          ["diary-photo", "floral-dress", "碎花裙、齐刘海的小女孩对着镜头。两只眼睛只有乌黑的眼珠。"],
          ["quote", "小萍小时候最爱穿这条裙子。她嫌我举相机太久，差点从镜头里跑出去。"],
          ["diary-note", "冯萍：这条裙子我记得。哥说拍这张的时候，我的鞋带还散着呢。"],
          ["diary-imprint", "②", "evihcra"],
          ["link", "翻到最后一条抄录", "diary/bolan"],
        ],
      },
      bolan: {
        title: "日记 · 那笔公事",
        blocks: [
          ["p", "林一寄回一张学校的照片。窗户后面那个人看不清。我问冷不冷，他说宿舍供暖早就开了。今天**博览**说，公司的事他来处理。"],
          ["diary-photo", "campus-window", "林一寄回的学校照片。窗后的人影看不清。"],
          ["diary-imprint", "③", "lacol"],
          ["diary-note", "边上留了一个地址的空位：**①-②.③**。填好后在 Edge 地址栏里打开。"],
          ["diary-note", "我把副本封皮那行也抄下来了：用户名用他在集团旧通讯录里的归档短号。密码先写如初教育那份周末伴学签收联的档案号，把里面的短横线都去掉，再加一个短横线，接林海休养公告的月日四位。"],
          ["link", "查集团旧通讯录", "company/team"],
          ["link", "看如初教育周末伴学签收联", "feng/project-attachment"],
          ["link", "核对林海的休养公告", "company/health"],
          ["link", "回看日记第一页", "diary/waiting"],
          ["link", "在企查查核对企业", "registry"],
        ],
      },
    },
  },
  registry: {
    domain: "qcc.local",
    title: "企查查 · 企业公示信息",
    description: "通过企业全称查询负责人、历史任职和公开项目。",
    keywords: ["企查查", "企业", "京海如初文化传播有限公司", "林氏集团", "院外康复转运", "恒远健康管理"],
    pages: {
      "": {
        title: "企查查 · 企业公示信息",
        blocks: [
          ["p", "京海企业档案。可查询企业登记、曾任负责人和公开合作项目。"],
          ["link", "京海如初文化传播有限公司", "registry/ruchu"],
          ["link", "林氏集团股份有限公司", "registry/lin"],
          ["link", "恒远健康管理", "registry/hengyuan"],
        ],
      },
      ruchu: {
        title: "京海如初文化传播有限公司",
        blocks: [
          ["p", "创办人及法定代表人：**冯如**。早年登记为家庭专题节目制作，后参与林氏集团的家属沟通与转运协调项目。"],
          ["p", "历史备案：涉及**院外康复转运**时，两家单位均保留各自经手签字页。"],
          ["link", "查看共同项目", "registry/project"],
          ["link", "核对林氏集团登记", "registry/lin"],
          ["link", "联系冯如", "contacts/mother"],
        ],
      },
      lin: {
        title: "林氏集团股份有限公司",
        blocks: [
          ["p", "创办人：**林海**。林博览曾任国内业务负责人，后登记为法定代表人并接管日常经营。"],
          ["p", "项目历史：京海如初文化传播有限公司是**院外康复转运**项目的协作方。"],
          ["link", "查看共同项目", "registry/project"],
          ["link", "核对如初文化登记", "registry/ruchu"],
          ["link", "查看集团公告", "company"],
        ],
      },
      project: {
        title: "关联项目 · 院外康复转运",
        blocks: [
          ["p", "登记委托方为林氏集团，合作方为京海如初文化传播有限公司。双方的历年结算与 2026 年补款记录保留了同一项目全称。"],
          ["link", "查看集团往年项目附件", "company/transport"],
          ["link", "查看历年项目付款单", "evidence/payment"],
          ["link", "01 · 林海", "transfer/01"],
          ["link", "02 · 林晨", "transfer/02"],
          ["link", "03 · 林心雨", "transfer/03"],
          ["link", "04 · 林画", "transfer/04"],
          ["p", "公开附件到 04 为止。冯萍看过这批回执的校对稿，可以把项目名交给她核对。"],
          ["link", "拿项目名问冯萍", "contacts/ping"],
        ],
      },
    },
  },
  archive: {
    domain: "bolan-archive.local",
    title: "林博览个人档案 · 只读副本",
    description: "冯萍保留的档案副本。",
    keywords: [],
    searchable: false,
    pages: {
      login: { title: "个人档案 · 访问权限", indexed: false },
      "": {
        title: "林博览个人档案",
        blocks: [
          ["scene", "altar", "灵堂照片"],
          ["p", "源文件信息：创建于 **2026 年 5 月 8 日**。"],
          ["link", "查看集团官网休养公告", "company/health"],
          ["link", "录音 · 冯如", "archive/control"],
          ["link", "录音 · 王多丽手术", "archive/surgery"],
          ["link", "录音 · 家里那批补品", "archive/medicine"],
          ["link", "录音 · 五月转送与六月接机", "archive/transfer"],
          ["link", "文件 · 写给冯萍的信", "archive/letter"],
          ["link", "2024 年内部审计计划", "archive/audit-2024"],
          ["link", "打开调查资料目录", "evidence"],
        ],
      },
      control: {
        title: "档案录音 · 冯如",
        blocks: [
          ["p", "办公室录音一｜林一回国以前"],
          ["quote", "冯如问起送去的补品，林博览把写着她名字的药方摊在桌上。\n林博览：这些东西都是你送过去的。\n冯如：可不是你让我送的吗？\n林博览：我当然记得。但别人会相信谁？"],
          ["p", "办公室录音二｜6 月 20 日接机以后"],
          ["quote", "冯如：我说，他没有病！你答应过我，不碰林一。\n林博览：是他自己要回来的。我给过他机会。\n冯如：至少让我见见他。"],
          ["link", "核对院方收到的探视申请", "evidence/escort"],
          ["link", "返回录音目录", "archive"],
        ],
      },
      surgery: {
        title: "档案录音 · 王多丽手术",
        blocks: [
          ["p", "录音副本｜**2026 年 4 月 17 日**｜提到手术安排 **QD-0418**"],
          ["quote", "值班员：王女士问过曲医生是不是精神科的，护士告诉她了。\n记录员：林博览听完给医生拨了电话。通联时间和手术件号都在附页。"],
          ["h", "夹页 · 当晚的回电"],
          ["fields", [["回电时间", "4 月 17 日　21:10"], ["收话人", "林博览"], ["术前复核件", "QD-0418"], ["病案号", wangDuoliRecordNumber]]],
          ["quote", "林主任，医生已经按您电话里说的换了。林海先生的签字，明早再补。"],
          ["link", "查阅院方的公开处理记录", "clinical/inquiry"],
          ["link", "核对术前记录和王多丽的改期消息", "evidence/operation"],
          ["link", "核对经手日期与项目付款", "evidence/payment"],
          ["link", "返回录音目录", "archive"],
        ],
      },
      medicine: {
        title: "档案录音 · 家里那批补品",
        blocks: [
          ["p", "录音副本｜**2026 年 5 月 6 日**｜提到批号 **JH-2512**"],
          ["quote", "佣人：药房说样品查出了问题。林先生走路已经不稳了，林晨和心雨也开始说头晕。先停两天行吗？\n林博览：报告我收到了。你收的是我的钱，给谁用，照我签的单子。林画那盒她没收，记下来。"],
          ["link", "核对签署的发放记录", "evidence/dispatch"],
          ["link", "核对送检回执", "evidence/lab"],
          ["link", "返回录音目录", "archive"],
        ],
      },
      transfer: {
        title: "档案录音 · 五月转送与六月接机",
        blocks: [
          ["p", "摘录 A｜**2026 年 5 月 12 日**｜入院交接 **E-0512**"],
          ["quote", "值班员：林画已由海外办公室安排独立诊疗，她的名字怎么还在拟转名单上？\n林博览：名单照留。有家属来问病房，把电话接给我。"],
          ["p", "摘录 B｜**2026 年 6 月 20 日**｜交接代号 **E-0620**"],
          ["quote", "值班员：落地之前，表上的本人同意怎么填？\n林博览：勾上。接机的车我已经安排好了。放到 201，来问的人先转给我。"],
          ["transfer-stub", "揭开录音盒内衬"],
          ["link", "核对五月入院名册", "evidence/admissions"],
          ["link", "核对六月接机和入院时间", "evidence/pickup"],
          ["link", "返回录音目录", "archive"],
        ],
      },
      letter: {
        title: "档案文件 · 写给冯萍的信",
        blocks: [
          ["p", "林博览手写信副本｜原信未署日期"],
          ["quote", "你出生在二〇〇七年五月，跟了妈妈的姓。我告诉你哥哥，你爸爸走了。我一直没有告诉你，你是我的女儿。你拍的那张照片，我那天下午不该对你发脾气。"],
          ["link", "核对集团会议纪要", "evidence/board"],
          ["link", "返回档案目录", "archive"],
        ],
      },
    },
  },
  evidence: {
    domain: "jinghai-evidence.local",
    title: "京海案件资料 · 原件副本",
    description: "可供警方调查交叉核对的记录。",
    keywords: [],
    searchable: false,
    pages: {
      "": {
        title: "京海案件资料",
        blocks: [
          ["p", "材料编号保留在各页。录音里的日期、单号和实际执行记录可以并排核对。"],
          ["h", "送院与隐匿"],
          ["link", "机场接送回执", "evidence/pickup"],
          ["link", "入院同意原件", "evidence/consent"],
          ["link", "五月住院名册", "evidence/admissions"],
          ["link", "当夜转送单与原始交班页", "evidence/handover"],
          ["link", "冯如的探视申请", "evidence/escort"],
          ["link", "陈念的证言", "evidence/nurse-statement"],
          ["link", "303 观察室监控回放", "evidence/ward-camera"],
          ["h", "补品与手术"],
          ["link", "补品发放与签收", "evidence/dispatch"],
          ["link", "检验回执", "evidence/lab"],
          ["link", "手术改期与术前复核", "evidence/operation"],
          ["h", "审计与救援"],
          ["link", "国内业务审计计划", "archive/audit-2024"],
          ["link", "董事会纪要", "evidence/board"],
          ["link", "历年项目付款单", "evidence/payment"],
          ["link", "前往警方调查入口", "contacts/report"],
          ["link", "京海案件特别报道", "press/case-report"],
        ],
      },
      pickup: {
        title: "机场接送回执",
        blocks: [
          ["p", "件号 **E-0620**。林博览提前指定老周接机。林一认得这位从小看着自己长大的司机，还问表叔怎么没来。老周告诉他，林总临时有事，晚饭已经安排好了。"],
          ["p", "机场当日记录：林一乘坐的航班于京海当地时间 **6 月 20 日 18:40 实际落地**。"],
          ["link", "核对同一天的入院登记", "evidence/consent"],
        ],
      },
      consent: {
        title: "林一的入院同意原件",
        blocks: [
          ["p", "件号 **E-0620**。床位 **201**。2026 年 6 月 20 日 **17:10**，首次写入时已勾选「**现场核验本人同意**」。登记理由填为「家族病史」，签署人一栏没有林一的签名。"],
          ["link", "回看机场的实际落地时间", "evidence/pickup"],
        ],
      },
      admissions: {
        title: "五月住院名册",
        blocks: [
          ["p", "2026 年 **5 月 12 日**｜E-0512。林海、林晨和林心雨有接收栏签名。预列的第四人林画，接收栏空白，另附海外办公室的转介备注。名单由林博览签发。"],
          ["p", "六月同册追加登记林一，编号 **E-0620**。两组记录的院外联系人均为林博览。"],
          ["link", "核对当夜转送和交班", "evidence/handover"],
        ],
      },
      handover: {
        title: "当夜转送单与原始交班页",
        blocks: [
          ["p", "6 月 20 日值班记录。林晨在 301，林海在 303，林心雨的交接另附续页。林画没有在院床位。"],
          ["p", "原交班页记着林海先出现健忘和步态不稳，五月林晨、林心雨先后出现异常。同批补品登记号 JH-2512。值班人员接到指令，家属询问房号时转林博览。"],
          ["link", "核对四人的住院名册", "evidence/admissions"],
          ["link", "303 观察室监控回放", "evidence/ward-camera"],
          ["link", "核对检验回执", "evidence/lab"],
        ],
      },
      escort: {
        title: "冯如的探视申请",
        blocks: [
          ["p", "6 月 20 日接机后。冯如获知林一被送入青山康宁，前来要求探视。林博览同意后，院方将她的姓名交给值班人员登记。"],
          ["link", "核对林一的接机回执", "evidence/pickup"],
        ],
      },
      dispatch: {
        title: "补品发放与签收",
        blocks: [
          ["p", "批号 **JH-2512**。实收登记：**林海、林晨、林心雨**。林画未收。另有同批一份标记冯如，未随这份交接单登记使用情况。"],
          ["p", "2026 年 5 月 6 日复核栏：已收到检验回执；继续给前三名登记人供应。要求与签发均落款 **林博览**。"],
          ["link", "查看同批检验回执", "evidence/lab"],
          ["link", "核对原始交班页", "evidence/handover"],
        ],
      },
      lab: {
        title: "检验回执 · 批次 JH-2512",
        blocks: [
          ["p", "**2026 年 5 月 6 日**。林海、林晨和林心雨收到的补品留样来自 **JH-2512**，均检出同一种标识以外的有害成分。检验备注：建议立即停用，由医师追踪接触史。"],
          ["p", "送达签收栏：**林博览**。另附冯如姓名的同批留样，记录未注明她的接触时间。"],
          ["link", "核对签署的发放记录", "evidence/dispatch"],
          ["link", "核对原始交班页", "evidence/handover"],
        ],
      },
      operation: {
        title: "术前复核 · 王多丽",
        blocks: [
          ["p", "王多丽给家人留过话，说常来照顾林海的曲医生在医院麻醉科工作。病区登记把这次问询与术前通话归入同一件号。"],
          ["p", "复核件 **QD-0418**。护士说明科室后，林博览随即致电医生。4 月 18 日王多丽在手术台上去世。术前记录可以和办公室通联单逐项核对。"],
          ["p", "调查方核实了林博览的来电和医院经手记录。冯如承认帮助隐瞒事实，她的笔录另卷存放。"],
          ["link", "核对 4 月 17 日付款记录", "evidence/payment"],
        ],
      },
      board: {
        title: "2024 年董事会纪要",
        blocks: [
          ["p", "林海准备退居二线，海外业务交由 Katty 管理。国内业务拟由林一、林晨等年轻人逐步接手，林一学成后先跟林博览工作。同期启动关联交易、公益资金和医疗投资的全面审计。"],
          ["link", "查看国内审计底稿", "archive/audit-2024"],
          ["link", "听林博览在 303 对林海说过什么", "evidence/ward-camera"],
          ["link", "查看集团官网公开公告", "company"],
        ],
      },
      payment: {
        title: "院外康复转运 · 历年项目付款单",
        blocks: [
          ["p", "2024 年 11 月｜**林氏集团股份有限公司 → 京海如初文化传播有限公司**｜项目常规结算。"],
          ["p", "2026 年 **4 月 17 日**｜林氏集团 → 如初文化｜补款备注 QD-0418。国内办公室确认人林博览。审计底稿列出该笔转出款，未附相应服务凭据。"],
          ["p", "2026 年 **5 月 12 日**｜同两家企业｜补款备注 **E-0512**。收款与入院名册日期一致。"],
          ["link", "核对企查查项目登记", "registry/project"],
          ["link", "查看项目回执与校验入口", "transfer"],
        ],
      },
      rescue: {
        title: "救援交接回单",
        blocks: [
          ["p", "接应地点：**青山康宁疗养中心东侧后勤门**。接应人员见到林一本人并记录了他的陈述。他交出了床垫下找到的纸条。"],
          ["p", "附记：林画正在海外接受独立诊疗。经她同意，Katty 将海外评估一并转交给调查人员。"],
          ["call", "拨打 110 求助", "police"],
          ["link", "核对证据并提交调查报告", "contacts/report"],
        ],
      },
    },
  },
};
