"use strict";

// 第一章「匿名来贴」文案。post 中每换一行，帖子就另起一段。
const HospitalForum = Object.freeze({
  name: "京海街坊",
  author: "白茶bxh",
  title: "求助，我被困在一处医院里！",
  post: `我是京海的林一。
我被困住在一处偏僻的精神病医院，我没有精神病！
如果有人看到，请帮我联系我的家人。`,
  published: "2026-06-23 02:47",
  thread: "index.html#thread/help",
  signature: "白天消息回得慢。大概在睡觉。",
  deleted: "发帖人已删除这条帖子。",
  blocked: "对方已将你加入黑名单，无法发送消息。",
});

// 公开动态，最新的放在前面。每条 posts 的第一项是楼主正文，其余是回帖。
const nurseThreads = [
  {
    id: "post-shift", author: HospitalForum.author, title: "有没有人跟我一样，工作魔怔了的",
    category: "街坊闲聊", activity: "06/16", boardPosition: 10,
    posts: [
      [HospitalForum.author, "洗头的时候门铃响了，特别着急就去卧室看，后来想起来了，是我点的外卖。就怪那个门铃太像病号铃了。"],
      ["午休别找我", "我休假第一天也这样。补个觉才能好。"],
    ],
  },
  {
    id: "early-buns", author: HospitalForum.author, title: "松桥路的包子店真的顶级",
    category: "街坊闲聊", activity: "06/09", boardPosition: 14,
    posts: [
      [HospitalForum.author, "下夜班走到松桥路，正赶上第二笼笋丁包。下夜班能吃到热气腾腾的包子，真的很幸福。"],
      ["下一站，幸福", "是公交站后面那家吗？我每次去都卖完了。"],
      [HospitalForum.author, "对，想吃要趁早。"],
    ],
  },
];

// 三选一。reply 的每一项都会单独显示成一条消息。
const nurseMessages = [
  {
    question: "林一，你具体位置在哪？",
    reply: ["你找谁？"],
  },
  {
    question: "你家人手机号有吗？",
    reply: ["什么？你是不是发错人了"],
  },
  {
    question: "窗外能看到什么嘛地标吗？我帮你查是哪家医院。",
    reply: ["？"],
  },
];
