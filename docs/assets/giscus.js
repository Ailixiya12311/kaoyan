/* 论坛评论区加载器（基于 GitHub Discussions + giscus）
   开启步骤：仓库 Settings → Features 勾选 Discussions；安装 https://github.com/apps/giscus ；
   在 https://giscus.app/zh-CN 填仓库 Ailixiya12311/kaoyan、选分类，复制 data-category-id 填到下面。 */
window.KY_GISCUS = {
  repo: "Ailixiya12311/kaoyan",
  repoId: "R_kgDOWN3UNQ",
  category: "General",
  categoryId: "" // ← 填 giscus.app 给出的 data-category-id，例如 "DIC_kwDO...."
};
window.kyMountComments = function (el, term) {
  var c = window.KY_GISCUS;
  var repoUrl = "https://github.com/" + c.repo + "/discussions";
  if (!c.categoryId) {
    el.innerHTML = '<div class="setup"><b>评论区还没接通</b><p>站长需要在 GitHub 开启 Discussions 并配置 giscus。现在可以先去 <a href="' + repoUrl + '">GitHub 讨论区</a> 发帖交流。</p></div>';
    return;
  }
  var s = document.createElement("script");
  var a = {
    "data-repo": c.repo, "data-repo-id": c.repoId, "data-category": c.category, "data-category-id": c.categoryId,
    "data-mapping": term ? "specific" : "pathname", "data-strict": "1", "data-reactions-enabled": "1",
    "data-emit-metadata": "0", "data-input-position": "top", "data-theme": "preferred_color_scheme",
    "data-lang": "zh-CN", "data-loading": "lazy", crossorigin: "anonymous"
  };
  if (term) a["data-term"] = term;
  s.src = "https://giscus.app/client.js"; s.async = true;
  for (var k in a) s.setAttribute(k, a[k]);
  el.appendChild(s);
};
