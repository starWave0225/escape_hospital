"use strict";

const PostcodeMap = (() => {
  const region = "京海";
  const bunShop = {
    name: "早春包子铺（松桥路店）", address: "京海市松桥路 32 号，公交站旁", postal: "969032",
    point: [721, 235], photo: "assets/map-entrances/zaochun-buns.webp", entrance: "街边的早餐窗口和蒸笼",
    route: "places/buns", routeLabel: "商户资料与食客点评",
    aliases: ["早春包子铺", "早春", "包子", "包子店", "包子铺", "松桥路包子", "松桥路包子店", "松桥路的包子店", "松桥路包子铺", "松桥路早春包子铺", "笋丁包", "松桥路笋丁包"],
  };
  const cityHospitals = [
    { id: "huimin",
      name: "惠民医院", aliases: ["京海惠民医院", "京海市惠民医院"], address: "京海市惠民路 56 号",
      postal: "969056", point: [765, 184], entrance: "门诊楼前的雨棚", photo: "assets/homepages/huimin-outpatient.webp",
    },
    { id: "first-peoples",
      name: "京海市第一人民医院", aliases: ["京海市一院", "市一院", "第一人民医院"], address: "京海市人民路 88 号",
      postal: "969088", point: [714, 187], entrance: "人民路南门的钢玻雨棚",
    },
    { id: "maternal-child",
      name: "京海市妇幼保健院", aliases: ["京海妇幼", "市妇幼", "妇幼保健院"], address: "京海市柳河路 16 号",
      postal: "969016", point: [721, 285], entrance: "弧形门诊楼旁的无障碍坡道",
    },
    { id: "stomatology",
      name: "京海市口腔医院", aliases: ["京海口腔医院", "市口腔医院", "口腔医院"], address: "京海市文昌路 27 号",
      postal: "969027", point: [790, 285], entrance: "浅青色外墙下的玻璃门厅",
    },
  ];
  const transferSites = [
    { id: "duan", name: "渡安中心医院", address: "岬汀群岛渡安港船坞路 21 号", postal: "962418", point: [208, 292], entrance: "红褐色砖楼与深绿色雨棚" },
    { id: "baishawan", name: "白沙湾康复医院", address: "岬汀群岛白沙湾潮生路 8 号", postal: "965307", point: [145, 172], entrance: "弧形阳台前的坡道与院名矮墙" },
    { id: "hebu", name: "河埠联合医院", address: "岬汀群岛河埠区石桥街 36 号", postal: "968152", point: [434, 305], entrance: "石桥边的红砖楼与石拱门" },
    { id: "beijia", name: "北岬综合医院", address: "岬汀群岛北岬区雾塔路 17 号", postal: "961784", point: [465, 115], entrance: "海雾中的灰色楼体与方形门檐" },
    { id: "qingshan", name: "青山康宁疗养中心", address: "京海市松桥路 18 号 · 东院区住院部", postal: "969623", point: [732, 252], photo: "assets/map-entrances/qingshan.webp", entrance: "白色住院楼前的雨棚" },
  ];
  // Public order is independent of the five records in the private transfer batch.
  const destinations = [
    ...transferSites,
    { id: "songqiao", name: "松桥康复医院", address: "京海市松桥路 42 号 · 南院区住院部", postal: "969218", point: [706,235], entrance: "米色外墙与连廊" },
    { id: "qinghe", name: "清和疗养中心", address: "京海市松桥路 91 号 · 北院区住院部", postal: "969451", point: [755,270], entrance: "白墙与灰瓦门廊" },
    { id: "nanpu", name: "南浦联合医院", address: "岬汀群岛渡安港南浦街 12 号", postal: "962736", point: [185,281], entrance: "浅灰楼体与蓝色玻璃窗" },
    { id: "wangchao", name: "望潮中心医院", address: "岬汀群岛白沙湾望潮路 29 号", postal: "965182", point: [176,129], entrance: "浅粉色门诊楼与白色雨棚" },
    { id: "shiwan", name: "石湾康复医院", address: "岬汀群岛河埠区石湾街 55 号", postal: "968405", point: [408,278], entrance: "树荫下的灰砖院门" },
  ].sort((a,b) => a.address.localeCompare(b.address, "zh-CN", {numeric:true}));
  const hospitals = [...cityHospitals, ...destinations].map(place => ({
    ...place, route: "clinical/" + place.id, routeLabel: "机构介绍",
  }));
  const islands = [
    [
      [52, 169], [71, 128], [115, 100], [156, 105], [185, 88], [229, 112], [262, 151],
      [280, 187], [256, 201], [231, 191], [193, 215], [202, 245], [239, 252],
      [264, 275], [233, 299], [215, 330], [178, 346], [159, 323], [123, 335],
      [94, 308], [100, 267], [77, 250], [83, 212], [49, 208],
    ],
    [
      [342, 133], [385, 101], [417, 104], [431, 72], [483, 61], [525, 82], [543, 117],
      [515, 142], [510, 174], [536, 198], [520, 222], [479, 214], [459, 239],
      [467, 264], [505, 279], [543, 279], [558, 314], [532, 347], [488, 347],
      [461, 376], [405, 365], [380, 331], [353, 309], [362, 274], [339, 235],
      [354, 213], [334, 181],
    ],
    [
      [647, 178], [680, 148], [715, 161], [755, 153], [778, 170], [811, 181],
      [822, 211], [801, 233], [759, 222], [744, 246], [772, 263], [799, 255],
      [819, 283], [799, 312], [756, 329], [730, 312], [698, 327], [674, 307],
      [683, 271], [654, 245], [660, 223], [639, 206],
    ],
    [[254, 381], [273, 362], [300, 368], [309, 388], [286, 401], [262, 396]],
    [[603, 347], [626, 341], [641, 361], [629, 384], [601, 377], [590, 361]],
    [[721, 87], [746, 80], [761, 94], [755, 109], [731, 116], [712, 103]],
  ];
  const roads = [
    [[75, 177], [121, 158], [145, 172], [168, 194], [150, 231], [163, 270], [208, 292], [232, 279]],
    [[112, 290], [163, 270], [177, 297], [170, 323]],
    [[116, 179], [157, 141], [184, 123], [222, 138], [250, 161]],
    [[371, 159], [412, 129], [465, 115], [509, 115]],
    [[465, 115], [477, 161], [446, 196], [422, 234], [419, 275], [434, 305], [454, 340]],
    [[377, 282], [419, 275], [434, 305], [480, 319], [519, 300]],
    [[675, 202], [714, 187], [765, 184], [793, 200]],
    [[714, 187], [714, 224], [732, 252], [721, 285], [751, 304], [790, 285]],
  ];
  const ferries = [
    [[243, 274], [286, 269], [325, 272], [356, 288]],
    [[531, 198], [577, 201], [611, 211], [656, 231]],
  ];

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function normalize(text) {
    return text.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  }

  function searchable(place) {
    return [place.name, region + place.name, place.address, place.address.replaceAll(" ", ""), place.postal].join(" ");
  }

  // 普通地点也有邮编。缓存两个方向，便于玩家在同一局里反查。
  const localPlaces = new Map();
  try {
    for (const place of JSON.parse(localStorage.getItem(GameSaves.key("case-map-places")) || "[]")) {
      localPlaces.set(place.postal, place);
      localPlaces.set(normalize(place.address).replaceAll(" ", ""), place);
    }
  } catch {}
  function ordinaryPlace(query, postal) {
    const key = normalize(query).replaceAll(" ", "");
    if (localPlaces.has(key)) return localPlaces.get(key);
    let hash = 0;
    for (const character of key) hash = (hash * 31 + character.codePointAt(0)) % 900000;
    if (!postal) {
      postal = String(hash).padStart(6, "0");
      while (localPlaces.has(postal)) postal = String((Number(postal) + 1) % 900000).padStart(6, "0");
    }
    const number = Number(postal);
    const district = ["渡安港", "河埠区", "东汐港"][number % 3];
    const street = ["兴港路", "海宁街", "长堤路", "沿江街"][number % 4];
    const address = /^\d{6}$/u.test(key)
      ? region + district + street + (Number(postal.slice(0, 3)) + 1) + "弄" + (Number(postal.slice(3)) + 1) + "号"
      : query.trim();
    const point = roads[number % 3 * 2][number % 4];
    const place = {name: address, address, postal, point};
    localPlaces.set(postal, place);
    localPlaces.set(normalize(address).replaceAll(" ", ""), place);
    try { localStorage.setItem(GameSaves.key("case-map-places"), JSON.stringify([...new Set(localPlaces.values())])); } catch {}
    return place;
  }

  function find(query) {
    const normalized = normalize(query);
    const compact = normalized.replaceAll(" ", "");
    const postal = /^\d+$/u.test(compact) ? compact : "";
    if (postal && postal.length !== 6) return { matches: [], message: "请输入六位邮编，或输入街道地址。" };
    if (!normalized) return { matches: [], message: "请输入地址或六位邮编。" };

    const matches = [bunShop, ...hospitals].filter(place => {
      if (postal) return place.postal === postal;
      const address = normalize(place.address).replaceAll(" ", "");
      return [place.name, region + place.name, ...(place.aliases || [])]
        .some(name => normalize(name).replaceAll(" ", "") === compact)
        || (compact === "松桥路" && address.includes(compact))
        || compact === address || (compact.includes("号") && address.includes(compact) && compact.length >= 5);
    });
    if (!matches.length) matches.push(ordinaryPlace(query, postal));
    return { matches, message: `找到 ${matches.length} 个地点。` };
  }

  function path(ctx, points) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (const point of points.slice(1)) ctx.lineTo(...point);
  }

  function drawMap(canvas, matches) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#dcecf3";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (const island of islands) {
      path(ctx, island);
      ctx.closePath();
      ctx.fillStyle = "#eef0df";
      ctx.fill();
      ctx.strokeStyle = "#a2bfc1";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "#87aeb9";
    ctx.lineWidth = 1.5;
    for (const ferry of ferries) {
      path(ctx, ferry);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    for (const road of roads) {
      path(ctx, road);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 8;
      ctx.strokeStyle = "#dedcc5";
      ctx.stroke();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#fffdf5";
      ctx.stroke();
    }
    ctx.fillStyle = "#537281";
    ctx.font = "600 16px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("岬汀湾", 432, 413);
    ctx.fillText("雾岬水道", 599, 123);
    ctx.textAlign = "left";
    ctx.fillText("北 ↑", 820, 54);

    for (const { point: [x, y], postal } of matches) {
      ctx.fillStyle = "#2c65af";
      ctx.beginPath();
      ctx.moveTo(x, y + 8);
      ctx.lineTo(x - 9, y - 5);
      ctx.arc(x, y - 8, 10, Math.PI * .92, Math.PI * .08);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(x, y - 9, 3.5, 0, Math.PI * 2);
      ctx.fill();
      if (matches.length > 1) continue;
      ctx.font = "700 17px system-ui";
      const width = ctx.measureText(postal).width + 14;
      ctx.fillStyle = "#fff";
      ctx.fillRect(x + 14, y - 22, width, 27);
      ctx.fillStyle = "#24476b";
      ctx.fillText(postal, x + 21, y - 3);
    }
  }

  function entrancePhoto(place) {
    return place.photo || "assets/map-entrances/" + place.postal + ".webp";
  }

  function resultCard(place) {
    const card = element("article", "", "map-result-card");
    if (place.entrance || place.route) card.append(element("h3", place.name));
    if (place.entrance) {
      const photo = element("img", "", "map-entrance-photo");
      photo.src = entrancePhoto(place);
      photo.alt = place.name + "正门，" + place.entrance;
      photo.width = 960;
      photo.height = 640;
      card.append(photo);
    }
    const fields = element("dl", "", "map-result");
    fields.append(element("dt", "地址"), element("dd", place.address),
      element("dt", "邮编"), element("dd", place.postal, "map-result-postcode"));
    card.append(fields);
    if (place.route) {
      const listing = element("a", place.routeLabel, "lead-card");
      listing.href = "#" + place.route;
      card.append(listing);
    }
    return card;
  }

  function mount(body, query, onSearch) {
    const form = element("form", "", "map-lookup-form lookup-form");
    form.setAttribute("role", "search");
    const label = element("label", "地点、地址或邮编");
    label.htmlFor = "map-lookup-input";
    const input = element("input");
    input.type = "search";
    input.id = label.htmlFor;
    input.autocomplete = "off";
    input.maxLength = 160;
    input.placeholder = "输入院名、街道地址或六位邮编";
    input.value = query;
    const submit = element("button", "查询");
    submit.type = "submit";
    form.append(label, input, submit);
    form.addEventListener("submit", event => {
      event.preventDefault();
      onSearch(input.value.trim());
    });

    const { matches, message } = query ? find(query) : { matches: [], message: "输入地点名称、地址或六位邮编，查看对应地点。" };
    const layout = element("div", "", "map-lookup-layout");
    const figure = element("figure", "", "map-lookup-figure");
    const canvas = element("canvas", "", "map-canvas");
    canvas.width = 900;
    canvas.height = 480;
    canvas.setAttribute("aria-hidden", "true");
    drawMap(canvas, matches);
    figure.append(canvas, element("figcaption", region));
    const panel = element("section", "", "map-lookup-panel");
    const feedback = element("p", message, "map-lookup-feedback");
    feedback.setAttribute("role", "status");
    panel.append(feedback, ...matches.map(resultCard));
    layout.append(figure, panel);
    const toolbar = element("header", "", "map-site-toolbar");
    toolbar.append(form);
    body.append(toolbar, layout);
    CaseDesk.map(body, panel, matches);
  }

  return { mount, region, destinations, transferSites, hospitals, entrancePhoto, bunShop, keywords: destinations.map(searchable) };
})();
