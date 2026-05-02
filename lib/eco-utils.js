/* =========================================================
   GreenableITS Utilities
   File: lib/eco-utils.js
   ========================================================= */

window.ECO_UTILS = {
  rupiah(value) {
    return new Intl.NumberFormat("id-ID").format(value);
  },

  createElement(tag, className, html) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (html) element.innerHTML = html;
    return element;
  },

  safeText(text) {
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
};
