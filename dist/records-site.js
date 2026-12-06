"use strict";

const recordsSiteIdentity = {
  archive: { skin: "archive", label: "个人档案", source: "只读副本", mark: "档" },
  evidence: { skin: "evidence", label: "京海案件资料", source: "材料室", mark: "证" },
  transfer: { skin: "transport", label: "院外康复转运", source: "回执查询", mark: "运" },
  endings: { skin: "receipt", label: "联络记录", source: "消息回执", mark: "信" },
};

function createRecordsMark(identity) {
  const mark = node("span", identity.mark, "records-mark");
  mark.setAttribute("aria-hidden", "true");
  return mark;
}

function renderRecordsSite(container, section, id, params, renderContent) {
  const identity = recordsSiteIdentity[section];
  if (!identity) {
    renderContent(container);
    return;
  }

  const site = node("div", "", "records-site");
  site.dataset.records = identity.skin;
  if (id) site.dataset.recordId = id;

  const masthead = node("div", "", "records-masthead");
  masthead.append(createRecordsMark(identity), node("strong", identity.label), node("span", identity.source, "records-context"));
  const content = node("div", "", "records-content");
  site.append(masthead);
  if (section === "evidence" || section === "archive") {
    const navigation = node("nav", "", "case-records-navigation");
    navigation.setAttribute("aria-label", "调查资料导航");
    if (id) navigation.append(link("返回材料目录", section, "record-link"));
    if (navigation.childElementCount) site.append(navigation);
  }
  site.append(content);
  container.append(site);
  renderContent(content);

}
