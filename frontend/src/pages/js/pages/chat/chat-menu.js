export function initChatMenu() {
  /**
   *PHẦN 1: HEADER - CHUYỂN ĐỔI GIAO DIỆN DARK / BRIGHT
   */
  const toggleBtn = document.getElementById("theme-toggle-btn");
  if (!toggleBtn) return;

  const appleTheme = (theme) => {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", theme);
    toggleBtn.setAttribute("aria-checked", String(isDark));
  };

  // Khôi phục giao diện đã chọn từ trước
  const savedTheme = localStorage.getItem("theme") || "light";
  appleTheme(savedTheme);

  // Sử lý khi tắt bật Dark/Bright
  toggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    appleTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
  });
  /**
   *PHẦN 2: BODY - GỬI TIN NHẮN MỚI, NHÓM CHAT & BẠN BÈ
   */
  const btnNewMessage = document.getElementById("btn-new-message");
  const btnCreateGroup = document.getElementById("create-group");
  const groupList = document.getElementById("group-list");
  const btnAddFriend = document.getElementById("add-friend");
  const friendList = document.getElementById("friend-list");

  /** Nút Gửi Tin Nhắn*/

  /** Tạo Nhóm Chat*/

  /** Cuộc trò chuyện Bạn bè*/

  /**
   *PHẦN 3: Cửa sổ Profile
   */
  const profileBtn = document.getElementById("profile-summary-btn");
  const profileMenu = document.getElementById("profile-popover-menu");

  profileBtn.addEventListener("click", () => {
    profileMenu.classList.toggle("is-open");
  });
}
