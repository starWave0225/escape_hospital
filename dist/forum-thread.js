"use strict";

// 第一章「匿名来贴」文案。post 中每换一行，帖子就另起一段。
const HospitalForum = Object.freeze({
  name: "京海街坊",
  author: "白茶bxh",
  title: "京海有没有人认识我家里人，求你帮我打个电话",
  post: `我是京海的林一。这个号不是我的。
我被关在一家精神病医院，我没有精神病！
这里很偏，我连医院叫什么都不知道。他们说是家里人送我来的，可我说让我跟家里通个电话，他们又不肯。
谁认识我妈或者我叔叔，麻烦帮我给他们打个电话。
我不能等你们回了
求你们叫他们来接我`,
  published: "2026-06-23 02:47",
  thread: "index.html#thread/help",
  signature: "白天消息回得慢。大概在睡觉。",
  deleted: "发帖人已删除这条帖子。",
  blocked: "对方已将你加入黑名单，无法发送消息。",
  watcher: {
    name: "松桥北", joinedAt: "2026-06-23 02:50",
    reply: "楼主还在吗？这里人多，地址别发出来。你私信我，我帮你联系。",
  },
});

// 公开动态，最新的放在前面。每条 posts 的第一项是楼主正文，其余是回帖。
const nurseThreads = [
  {
    id: "post-shift", author: HospitalForum.author, title: "有没有人跟我一样，洗头老听见门铃",
    category: "街坊闲聊", activity: "06/16",
    posts: [
      [HospitalForum.author, "冲头发的时候响，关水就停。裹条毛巾跑出去两回，没人。后来想起来了，我家门铃就响两声，我听见的是病房的床头铃。"],
      ["午休别找我", "我休假第一天也这样。睡一觉，真的。"],
    ],
  },
  {
    id: "early-buns", author: HospitalForum.author, title: "买两个就能吃到一个热的",
    category: "街坊闲聊", activity: "06/09",
    posts: [
      [HospitalForum.author, "下夜班走到松桥路，正赶上第二笼笋丁包。阿姨问怎么每次都买两个。我说一个路上吃，一个回家吃。她今天给我分了两袋，第二个还裹了层纸。"],
      ["两站下车", "是公交站后面那家吗？我每次去都卖完了。"],
      [HospitalForum.author, "对，早春包子铺。今天又是两个都在路上吃掉了。"],
    ],
  },
];

// 三选一。reply 的每一项都会单独显示成一条消息。
const nurseMessages = [
  {
    question: "林一，你还在吗？",
    reply: ["你找谁？", "等一下。我手机刚才放在值班室。", "那条帖子不是我写的。你别再发了。"],
  },
  {
    question: "你叔叔叫什么？我帮你打。",
    reply: ["什么叔叔？你是不是发错人了", "我刚拿回手机……谁用我的号发的？", "先别打。也别把帖子转给别人。"],
  },
  {
    question: "窗外能看到路牌吗？我帮你查是哪家医院。",
    reply: ["你怎么知道我在医院？", "我看见帖子了。我出去换了袋水，手机没带。", "别问了。我不能跟你说这里的事。"],
  },
];
