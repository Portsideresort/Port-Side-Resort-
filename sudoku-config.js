(function () {
  const localPreview = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
  window.PORT_SIDE_SUDOKU_API = window.PORT_SIDE_SUDOKU_API || (localPreview
    ? `${window.location.origin}/__preview/sudoku`
    : "https://port-side-sudoku.cream-melon-9853.chatgpt.site");
})();
