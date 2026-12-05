export function initChatBox() {
  const chatActive = document.getElementById("chat-active");

  if (!chatActive) {
    console.warn("Không tìm thấy #chat-active");
    return;
  }

  // Tránh đăng ký sự kiện nhiều lần
  if (chatActive.dataset.initialized === "true") {
    return;
  }

  chatActive.dataset.initialized = "true";

  const chatLayout = document.querySelector(".chat-layout");

  // Toggle sidebar
  const toggleSidebarBtn = chatActive.querySelector("#btn-toggle-sidebar");

  toggleSidebarBtn?.addEventListener("click", () => {
    chatLayout?.classList.toggle("sidebar-collapsed");

    const isCollapsed = chatLayout?.classList.contains("sidebar-collapsed");

    toggleSidebarBtn.setAttribute("aria-expanded", String(!isCollapsed));
  });

  // Tìm kiếm tin nhắn
  const searchBtn = chatActive.querySelector("#btn-search-chat");

  searchBtn?.addEventListener("click", () => {
    chatActive.dispatchEvent(
      new CustomEvent("chat:search-toggle", {
        bubbles: true,
      }),
    );
  });

  // Menu tùy chọn cuộc trò chuyện
  const moreBtn = chatActive.querySelector("#btn-chat-more");

  moreBtn?.addEventListener("click", () => {
    chatActive.dispatchEvent(
      new CustomEvent("chat:options-toggle", {
        bubbles: true,
      }),
    );
  });

  console.log("Chat Box initialized");
}
