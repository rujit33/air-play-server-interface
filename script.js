(() => {
  const button = document.querySelector("[data-copy]");
  const status = document.querySelector("[data-copy-status]");
  const source = button ? document.getElementById(button.dataset.copy) : null;

  if (!button || !source) return;

  button.hidden = false;

  let resetTimer;

  button.addEventListener("click", async () => {
    const value = source.textContent.trim();

    try {
      await navigator.clipboard.writeText(value);
      button.textContent = "Copied";
      if (status) status.textContent = "Checksum copied to clipboard.";
    } catch {
      const range = document.createRange();
      const selection = window.getSelection();

      range.selectNodeContents(source);
      selection.removeAllRanges();
      selection.addRange(range);

      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }

      button.textContent = copied ? "Copied" : "Selected";
      if (status) {
        status.textContent = copied
          ? "Checksum copied to clipboard."
          : "Checksum selected. Press Ctrl+C to copy.";
      }
    }

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      button.textContent = "Copy";
    }, 2000);
  });
})();
