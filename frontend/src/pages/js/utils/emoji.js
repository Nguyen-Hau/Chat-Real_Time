import data from "@emoji-mart/data";
import { Picker } from "emoji-mart";

export function initEmojiPicker({ buttonEl, containerEl, inputEl }) {
  if (!buttonEl || !containerEl || !inputEl) return;

  let picker = null;

  const insertAtCursor = (emojiText) => {
    const start = inputEl.selectionStart ?? inputEl.value.length;
    const end = inputEl.selectionEnd ?? inputEl.value.length;

    inputEl.value =
      inputEl.value.slice(0, start) + emojiText + inputEl.value.slice(end);

    const nextPos = start + emojiText.length;
    inputEl.setSelectionRange(nextPos, nextPos);
    inputEl.dispatchEvent(new Event("input"));
    inputEl.focus();
  };

  const buildPicker = () => {
    const theme =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";

    picker = new Picker({
      data,
      theme,
      locale: "vi",
      previewPosition: "none",
      onEmojiSelect: (emoji) => {
        if (emoji?.native) insertAtCursor(emoji.native);
      },
    });
    containerEl.replaceChildren(picker);
  };

  buttonEl.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = containerEl.classList.contains("hidden");
    if (isHidden) {
      buildPicker(); // Dựng lại theo theme Sáng/Tối hiện tại
      containerEl.classList.remove("hidden");
    } else {
      containerEl.classList.add("hidden");
    }
  });

  // Đóng bảng emoji khi click ra ngoài
  document.addEventListener("click", (e) => {
    if (
      !containerEl.classList.contains("hidden") &&
      !containerEl.contains(e.target) &&
      !buttonEl.contains(e.target)
    ) {
      containerEl.classList.add("hidden");
    }
  });
}
