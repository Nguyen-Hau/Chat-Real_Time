import { userService } from "../../services/user.service.js";
import { friendService } from "../../services/friend.service.js";
import { conversationService } from "../../services/conversation.service.js";
import { renderLucideIcons } from "../../utils/lucide.js";

const DEFAULT_AVATAR = "/src/assets/avatar/images02.png";

// Định dạng thời gian ngắn gọn cho sidebar
function formatTime(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";

  const isToday = date.toDateString() === new Date().toDateString();
  if (isToday) {
    return date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
  });
}

// =========================================================
// 1. HEADER: CHUYỂN ĐỔI GIAO DIỆN DARK / BRIGHT
// =========================================================
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle-btn");
  if (!toggleBtn) return false;

  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    toggleBtn.setAttribute("aria-checked", String(theme === "dark"));
  };

  applyTheme(localStorage.getItem("theme") || "light");

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });

  return true;
}

// =========================================================
// 2. FOOTER: PROFILE & POPOVER MENU
// =========================================================
function initFooterProfile(openModal) {
  const profileBtn = document.getElementById("profile-summary-btn");
  const profileMenu = document.getElementById("profile-popover-menu");
  const btnPersonalProfile = document.getElementById("btn-personal-profile");
  const btnNotifications = document.getElementById("btn-notifications");

  const updateFooterProfile = (user) => {
    if (!user) return;
    const displayName = user.displayName || user.username || "";

    const summaryName = document.querySelector(
      "#profile-summary-btn .profile-name",
    );
    const menuName = document.querySelector(
      "#profile-popover-menu .profile-menu-name",
    );
    const menuUsername = document.querySelector(
      "#profile-popover-menu .profile-menu-usename",
    );

    if (summaryName) summaryName.textContent = displayName;
    if (menuName) menuName.textContent = displayName;
    if (menuUsername) menuUsername.textContent = `@${user.username || ""}`;

    if (user.avatarUrl) {
      document
        .querySelectorAll(
          "#profile-summary-btn .avatar-cricle, #profile-popover-menu .avatar-cricle",
        )
        .forEach((el) => {
          el.style.backgroundImage = `url("${user.avatarUrl}")`;
        });
    }
  };

  profileBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    profileMenu?.classList.toggle("is-open");
  });

  btnPersonalProfile?.addEventListener("click", () => {
    profileMenu?.classList.remove("is-open");
    openModal("profile");
  });

  btnNotifications?.addEventListener("click", () => {
    profileMenu?.classList.remove("is-open");
    openModal("notif");
  });

  return { profileBtn, profileMenu, updateFooterProfile };
}

// =========================================================
// 3. HÀNH ĐỘNG XÓA / CHỌN NHIỀU HỘI THOẠI
// =========================================================
function initDeleteActions({ sidebarContainer, onDeleted }) {
  const actionMenu = document.getElementById("action-menu");
  const deleteBar = document.getElementById("delete-bar");
  const selectedCountEl = document.getElementById("selected-count");
  const btnCancelDelete = document.getElementById("btn-cancel");
  const btnConfirmDelete = document.getElementById("btn-delete");

  let isSelectMode = false;
  let targetConvId = null;

  const updateSelectedCount = () => {
    const count = document.querySelectorAll(
      ".conversation-checkbox:checked",
    ).length;
    if (selectedCountEl) selectedCountEl.textContent = `Đã chọn ${count}`;
  };

  const exitSelectMode = () => {
    isSelectMode = false;
    sidebarContainer?.classList.remove("select-mode");
    deleteBar?.classList.add("hidden");
    document
      .querySelectorAll(".conversation-checkbox")
      .forEach((cb) => (cb.checked = false));
    updateSelectedCount();
  };

  const deleteByIds = async (ids) => {
    if (!ids || ids.length === 0) return;

    const msg =
      ids.length === 1
        ? "Bạn có chắc muốn xóa cuộc trò chuyện này?"
        : `Xóa ${ids.length} cuộc trò chuyện đã chọn?`;
    if (!confirm(msg)) return;

    try {
      if (ids.length === 1) {
        await conversationService.removeConversation(ids[0]);
      } else {
        await conversationService.deleteConversations(ids);
      }
      exitSelectMode();
      await onDeleted?.(ids);
    } catch (error) {
      alert(error.response?.data?.message || "Xóa cuộc trò chuyện thất bại!");
    }
  };

  // Mở #action-menu cạnh nút ...
  document.addEventListener("chat:conversation-options", (e) => {
    const { conversationId, anchorEl } = e.detail || {};
    if (!conversationId || !actionMenu || !anchorEl) return;

    targetConvId = conversationId;
    const rect = anchorEl.getBoundingClientRect();
    actionMenu.style.top = `${rect.bottom + 4}px`;
    actionMenu.style.left = `${Math.max(8, rect.right - 140)}px`;
    actionMenu.classList.remove("hidden");
  });

  // Chọn "Xóa" hoặc "Chọn nhiều" trong #action-menu
  actionMenu?.addEventListener("click", async (e) => {
    const btn = e.target.closest(".action-item");
    if (!btn) return;
    actionMenu.classList.add("hidden");

    if (btn.dataset.action === "delete-one") {
      await deleteByIds(targetConvId ? [targetConvId] : []);
    }

    if (btn.dataset.action === "select-many") {
      isSelectMode = true;
      sidebarContainer?.classList.add("select-mode");
      deleteBar?.classList.remove("hidden");

      const targetRow = document
        .querySelector(
          `.conversation-item[data-conversation-id="${targetConvId}"]`,
        )
        ?.closest(".conversation-row");
      const cb = targetRow?.querySelector(".conversation-checkbox");
      if (cb) cb.checked = true;
      updateSelectedCount();
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.classList.contains("conversation-checkbox")) {
      updateSelectedCount();
    }
  });

  btnCancelDelete?.addEventListener("click", exitSelectMode);

  btnConfirmDelete?.addEventListener("click", async () => {
    const selectedIds = Array.from(
      document.querySelectorAll(".conversation-checkbox:checked"),
    )
      .map(
        (cb) =>
          cb.closest(".conversation-row")?.querySelector(".conversation-item")
            ?.dataset.conversationId,
      )
      .filter(Boolean);

    if (selectedIds.length === 0) {
      alert("Vui lòng chọn ít nhất 1 cuộc trò chuyện để xóa!");
      return;
    }
    await deleteByIds(selectedIds);
  });

  return {
    actionMenu,
    isInSelectMode: () => isSelectMode,
    toggleRowCheckbox: (itemBtn) => {
      const cb = itemBtn
        .closest(".conversation-row")
        ?.querySelector(".conversation-checkbox");
      if (cb) {
        cb.checked = !cb.checked;
        updateSelectedCount();
      }
    },
  };
}

// =========================================================
// 4. HÀM CHÍNH KHỞI TẠO CHAT MENU
// =========================================================
export async function initChatMenu() {
  if (!initThemeToggle()) return;

  const sidebarContainer = document.querySelector(".sidebar-container");
  const groupListEl = document.getElementById("group-list");
  const friendListEl = document.getElementById("friend-list");
  const itemTemplate = document.getElementById("conversation-item-template");

  let currentUserId = null;
  let activeConversationId = null;
  let onlineUserIds = new Set();

  const openModal = (type) => {
    document.dispatchEvent(new CustomEvent("modal:open", { detail: { type } }));
  };

  document
    .getElementById("btn-new-message")
    ?.addEventListener("click", () => openModal("direct"));
  document
    .getElementById("create-group")
    ?.addEventListener("click", () => openModal("group"));
  document
    .getElementById("add-friend")
    ?.addEventListener("click", () => openModal("friend"));

  const { profileBtn, profileMenu, updateFooterProfile } =
    initFooterProfile(openModal);

  const createConversationElement = (item) => {
    const fragment = itemTemplate.content.cloneNode(true);
    const row = fragment.querySelector(".conversation-row");
    const btn = row.querySelector(".conversation-item");
    const moreBtn = row.querySelector(".conversation-more-btn");

    if (item.conversationId && item.conversationId === activeConversationId) {
      btn.classList.add("active");
    }

    btn.dataset.conversationId = item.conversationId || "";
    btn.dataset.userId = item.userId || "";
    btn.dataset.type = item.type;
    btn.dataset.participantIds = (item.participantIds || []).join(",");
    moreBtn.dataset.conversationId = item.conversationId || "";

    const img = row.querySelector(".conversation-avatar img");
    img.src = item.avatar || DEFAULT_AVATAR;
    img.alt = item.name;

    row
      .querySelector(".status-indicator")
      .classList.toggle("hidden", !(item.type === "direct" && item.isOnline));
    row.querySelector(".conversation-name").textContent = item.name;
    row.querySelector(".conversation-time").textContent = item.time || "";
    row.querySelector(".conversation-preview").textContent = item.preview;

    const badge = row.querySelector(".unread-badge");
    if (item.unreadCount > 0) {
      badge.textContent = item.unreadCount;
      badge.classList.remove("hidden");
    }

    return row;
  };

  const renderList = (container, items, emptyText) => {
    if (!container || !itemTemplate) return;

    if (items.length === 0) {
      const p = document.createElement("p");
      p.className = "empty-list-msg";
      p.textContent = emptyText;
      container.replaceChildren(p);
      return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((item) =>
      fragment.appendChild(createConversationElement(item)),
    );
    container.replaceChildren(fragment);
    renderLucideIcons(container);
  };

  const loadSidebarData = async () => {
    try {
      const [profileRes, convRes, friendRes] = await Promise.all([
        userService.getProfile(),
        conversationService.getConversations(),
        friendService.getAllFriends(),
      ]);

      const user = profileRes.data?.user || profileRes.data;
      currentUserId = user?._id || null;
      updateFooterProfile(user);

      const conversations = convRes.data?.conversations || [];
      const allFriends = friendRes.data?.allFriends || [];

      const groupItems = conversations
        .filter((c) => c.type === "group")
        .map((conv) => {
          const lastMsg = conv.lastMessage;
          const prefix = lastMsg?.senderId?.displayName
            ? `${lastMsg.senderId.displayName}: `
            : "";
          return {
            conversationId: conv._id,
            type: "group",
            name: conv.group?.name || "Nhóm chưa đặt tên",
            participantIds: (conv.participants || []).map((p) => p._id),
            avatar: conv.group?.groupIMG || DEFAULT_AVATAR,
            preview: lastMsg?.content
              ? `${prefix}${lastMsg.content}`
              : "Chưa có tin nhắn",
            time: formatTime(lastMsg?.createdAt || conv.lastMessageAt),
            unreadCount: conv.unreadCounts?.[currentUserId] || 0,
          };
        });

      const directConvs = conversations.filter((c) => c.type === "direct");
      const friendItems = allFriends.map((rel) => {
        const friend =
          String(rel.userA?._id) === String(currentUserId)
            ? rel.userB
            : rel.userA;
        const conv = directConvs.find((c) =>
          c.participants?.some((p) => String(p._id) === String(friend?._id)),
        );
        const lastMsg = conv?.lastMessage;
        return {
          conversationId: conv?._id || "",
          userId: friend?._id || "",
          type: "direct",
          name: friend?.displayName || friend?.username || "Người dùng",
          participantIds: friend?._id ? [friend._id] : [],
          avatar: friend?.avatarUrl || DEFAULT_AVATAR,
          preview: lastMsg?.content || "Bắt đầu cuộc trò chuyện",
          time: formatTime(lastMsg?.createdAt || conv?.lastMessageAt),
          unreadCount: conv?.unreadCounts?.[currentUserId] || 0,
          isOnline: onlineUserIds.has(String(friend?._id)),
        };
      });

      renderList(groupListEl, groupItems, "Chưa có nhóm chat nào.");
      renderList(friendListEl, friendItems, "Chưa có bạn bè nào.");
    } catch (error) {
      console.error("Lỗi khi tải dữ liệu chat-menu:", error);
    }
  };

  const { actionMenu, isInSelectMode, toggleRowCheckbox } = initDeleteActions({
    sidebarContainer,
    onDeleted: async (deletedIds) => {
      if (deletedIds.includes(activeConversationId)) {
        activeConversationId = null;
      }
      await loadSidebarData();
    },
  });

  const handleSelectConversation = (event) => {
    const moreBtn = event.target.closest(".conversation-more-btn");
    if (moreBtn) {
      document.dispatchEvent(
        new CustomEvent("chat:conversation-options", {
          detail: {
            conversationId: moreBtn.dataset.conversationId,
            anchorEl: moreBtn,
          },
        }),
      );
      return;
    }

    const itemBtn = event.target.closest(".conversation-item");
    if (!itemBtn) return;

    if (isInSelectMode()) {
      toggleRowCheckbox(itemBtn);
      return;
    }

    document
      .querySelectorAll(".conversation-item.active")
      .forEach((el) => el.classList.remove("active"));
    itemBtn.classList.add("active");
    activeConversationId = itemBtn.dataset.conversationId || null;
    const participantIds = (itemBtn.dataset.participantIds || "")
      .split(",")
      .filter(Boolean);
    document.dispatchEvent(
      new CustomEvent("chat:select-conversation", {
        detail: {
          conversationId: itemBtn.dataset.conversationId || null,
          userId: itemBtn.dataset.userId || null,
          type: itemBtn.dataset.type,
          participantIds,
          name: itemBtn.querySelector(".conversation-name")?.textContent || "",
          avatar:
            itemBtn.querySelector("img")?.getAttribute("src") || DEFAULT_AVATAR,
        },
      }),
    );
  };

  groupListEl?.addEventListener("click", handleSelectConversation);
  friendListEl?.addEventListener("click", handleSelectConversation);
  document.addEventListener("chat:refresh-menu", loadSidebarData);

  // Gộp 1 listener đóng mọi menu nổi khi click ra ngoài
  document.addEventListener("click", (e) => {
    if (
      actionMenu &&
      !actionMenu.classList.contains("hidden") &&
      !actionMenu.contains(e.target) &&
      !e.target.closest(".conversation-more-btn")
    ) {
      actionMenu.classList.add("hidden");
    }

    if (
      profileMenu?.classList.contains("is-open") &&
      !profileMenu.contains(e.target) &&
      !profileBtn?.contains(e.target)
    ) {
      profileMenu.classList.remove("is-open");
    }
  });

  // Cập nhật trạng thái online theo thời gian thực
  document.addEventListener("socket:online-users", (e) => {
    onlineUserIds = new Set((e.detail || []).map(String));
    document
      .querySelectorAll("#friend-list .conversation-item")
      .forEach((btn) => {
        const uid = btn.dataset.userId;
        const dot = btn.querySelector(".status-indicator");
        if (!dot || !uid) return;
        dot.classList.toggle("hidden", !onlineUserIds.has(String(uid)));
      });
  });
  const btnNotifications = document.getElementById("btn-notifications");
  // Nhận lời mời kết bạn real-time
  document.addEventListener("socket:friend-request", (e) => {
    const fromName =
      e.detail?.from?.displayName || e.detail?.from?.username || "Ai đó";
    if (btnNotifications) {
      btnNotifications.innerHTML = `<span class="menu-item-icon">🔔</span><span>Thông báo (Mới)</span>`;
    }
    console.log(`${fromName} đã gửi lời mời kết bạn!`);
  });

  // Khi mở modal thông báo thì trả lại chữ bình thường
  btnNotifications?.addEventListener("click", () => {
    btnNotifications.innerHTML = `<span class="menu-item-icon">🔔</span><span>Thông báo</span>`;
  });

  // Khi lời mời kết bạn được chấp nhận -> tự cập nhật danh sách bạn bè
  document.addEventListener("socket:friend-accepted", () => {
    loadSidebarData();
  });

  await loadSidebarData();
}
