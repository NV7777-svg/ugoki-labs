(() => {
  const id = (s) => document.getElementById(s),
    esc = (s) =>
      String(s ?? "").replace(
        /[&<>"']/g,
        (c) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[c],
      );
  const templates = window.UGOKI_TEMPLATES || [];
  id("templateGrid").innerHTML = templates
    .map(
      (t) =>
        '<article class="half"><a href="' +
        "/" +
        esc(t.preview) +
        '" target="_blank" rel="noopener"><img class="template-image" src="' +
        "/" +
        esc(t.preview) +
        '" alt="' +
        esc(t.title) +
        ' sample dashboard layout" loading="lazy" width="1280" height="720"></a><div class="pattern-meta"><span>' +
        esc(t.theme) +
        " theme</span><span>" +
        t.rows +
        " sample rows</span><span>" +
        t.visuals +
        " visuals</span></div><h3>" +
        esc(t.title) +
        "</h3><p>" +
        esc(t.description) +
        "</p><ul>" +
        t.contents.map((x) => "<li>" + esc(x) + "</li>").join("") +
        '</ul><span class="recipe-status">'+esc(t.status)+'</span><p class="template-validation"><span class="template-status-label">Validation:</span> ' +
        esc(t.validation) +
        '</p><a class="template-preview-link" href="' +
        "/" +
        esc(t.preview) +
        '" target="_blank" rel="noopener">Open full-size layout preview</a></article>',
    )
    .join("");
})();
