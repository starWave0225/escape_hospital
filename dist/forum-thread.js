"use strict";

const HospitalForum = Object.freeze({
  name: "京海街坊",
  author: "白茶bxh",
  title: "求助，谁能联系到我的家人",
  post: "我是京海的林一。\n我被困住了，我没有精神病！\n如果有人看到，请帮我联系我的叔叔。\n告诉他，我在一处偏僻的精神病医院，请接我出去！",
  published: "2026-06-23 02:47",
  thread: "index.html#thread/help",
});

const nurseThreads = [
  {id: "early-buns", author: HospitalForum.author, title: "夜班散了，早春刚开门", category: "街坊闲聊", activity: "06/09",
    posts: [[HospitalForum.author, "今天交完住院部的班，绕到**松桥路**的**早春包子铺**。排第二笼时，口袋里的护士表还在响。阿姨递给我两个笋丁包，说先吃一个热的。"],
      ["两站下车", "我上回在公交站下车，绕了一圈才看见蒸笼。下次也尝笋丁的。"]]},
  {id: "night-luggage", author: HospitalForum.author, title: "六月夜班", category: "街坊闲聊", activity: "06/21",
    posts: [[HospitalForum.author, "六月二十日那晚接了个留学生。**刚读完海外硕士，六月回的京海**。他的箱子还在护士站。行李牌写着海岬大学，背面那一栏紧急联系人空着。他一直问能不能给家里打个电话。"]]},
];
