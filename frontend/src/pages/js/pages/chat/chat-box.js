import { conversationService } from "../../services/conversation.service.js";
import { messageService } from "../../services/message.service.js";
import { userService } from "../../services/user.service.js";
import { initEmojiPicker } from "../../utils/emoji.js";
import { emitTyping, emitStopTyping } from "../../utils/socket.js";
import { uploadService } from "../../axios.js";

const DEFAULT_AVATAR = "/src/assets/avatar/images02.png";

function formatTime(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateLabel(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";

  const now = new Date();
  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);

  if (date.toDateString() === now.toDateString()) return "Hôm nay";
  if (date.toDateString() === yesterday.toDateString()) return "Hôm qua";
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

// Tạo dòng phân cách ngày / thông báo
function createDividerEl(text) {
  const div = document.createElement("div");
  div.className = "message-date-divider";
  const span = document.createElement("span");
  span.textContent = text;
  div.appendChild(span);
  return div;
}

// Tạo phần tử DOM cho 1 tin nhắn (thuần JS, tự động chống XSS)
function createMessageEl(msg, currentUserId, peerAvatar) {
  const senderId = msg.senderId?._id || msg.senderId;
  const isMine = currentUserId && String(senderId) === String(currentUserId);

  const row = document.createElement("div");
  row.className = `message-row ${isMine ? "sender" : "received"}`;
  row.dataset.messageId = msg._id || "";

  // Vẽ Avatar
  if (!isMine) {
    const avatarBox = document.createElement("div");
    avatarBox.className = "message-avatar";
    const img = document.createElement("img");
    img.src = msg.senderId?.avatarUrl || peerAvatar || DEFAULT_AVATAR;
    img.alt = "Avatar người gửi";
    avatarBox.appendChild(img);
    row.appendChild(avatarBox);
  }

  const content = document.createElement("div");
  content.className = "message-content";

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  if (msg.isDeleted) bubble.classList.add("recalled");

  if (msg.imgUrl && !msg.isDeleted) {
    const img = document.createElement("img");
    img.className = "message-image";
    img.src = msg.imgUrl;
    img.alt = "Ảnh đính kèm";
    bubble.appendChild(img);
  }

  if (msg.fileUrl && !msg.isDeleted) {
    const link = document.createElement("a");
    link.className = "message-file";
    link.href = msg.fileUrl;
    link.download = msg.fileName || "tep-dinh-kem";
    link.textContent = `📎 ${msg.fileName || "Tải tệp"}`;
    bubble.appendChild(link);
  }

  if (msg.content) {
    const textSpan = document.createElement("span");
    textSpan.textContent = msg.content;
    bubble.appendChild(textSpan);
  }
  content.appendChild(bubble);

  const timeSpan = document.createElement("span");
  timeSpan.className = "message-time";
  timeSpan.textContent = formatTime(msg.createdAt);

  if (isMine) {
    const meta = document.createElement("div");
    meta.className = "message-meta";
    meta.appendChild(timeSpan);

    if (!msg.isDeleted) {
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-delete-msg";
      delBtn.title = "Thu hồi tin nhắn";
      delBtn.textContent = "Thu hồi";
      meta.appendChild(delBtn);
    }

    content.appendChild(meta);
  } else {
    content.appendChild(timeSpan);
  }

  row.appendChild(content);
  return row;
}

// =========================================================
// 1. ĐIỀU KHIỂN HEADER & SIDEBAR TOGGLE
// =========================================================
function initHeaderControls(chatActive) {
  const chatLayout = document.querySelector(".chat-layout");
  const toggleSidebarBtn = chatActive.querySelector("#btn-toggle-sidebar");
  const toggleWelcomeBtn = document.getElementById(
    "btn-toggle-sidebar-welcome",
  );

  const handleToggleSidebar = () => {
    chatLayout?.classList.toggle("sidebar-collapsed");
    const expanded = String(
      !chatLayout?.classList.contains("sidebar-collapsed"),
    );
    toggleSidebarBtn?.setAttribute("aria-expanded", expanded);
    toggleWelcomeBtn?.setAttribute("aria-expanded", expanded);
  };

  toggleSidebarBtn?.addEventListener("click", handleToggleSidebar);
  toggleWelcomeBtn?.addEventListener("click", handleToggleSidebar);

  chatActive
    .querySelector("#btn-search-chat")
    ?.addEventListener("click", () => {
      chatActive.dispatchEvent(
        new CustomEvent("chat:search-toggle", { bubbles: true }),
      );
    });
}

// =========================================================
// 2. HÀM CHÍNH KHỞI TẠO CHAT BOX
// =========================================================
export async function initChatBox() {
  const chatActive = document.getElementById("chat-active");
  if (!chatActive) {
    console.warn("Không tìm thấy #chat-active");
    return;
  }
  if (chatActive.dataset.initialized === "true") return;
  chatActive.dataset.initialized = "true";

  initHeaderControls(chatActive);

  const chatWelcome = document.getElementById("chat-welcome");
  const peerNameEl = chatActive.querySelector(".chat-peer-name");
  const peerAvatarEl = chatActive.querySelector(".chat-peer-avatar img");
  const chatBodyEl = document.getElementById("chat-message-body");
  const messageListEl = chatActive.querySelector(".message-list");
  const sendForm = document.getElementById("send-message-form");
  const textInput = document.getElementById("chat-text-input");
  const submitBtn = document.getElementById("btn-submit");

  const searchBar = document.getElementById("chat-search-bar");
  const searchInput = document.getElementById("chat-search-input");
  const searchCount = document.getElementById("chat-search-count");
  const btnCloseSearch = document.getElementById("btn-close-search");

  const clearSearch = () => {
    if (searchInput) searchInput.value = "";
    if (searchCount) searchCount.textContent = "";
    messageListEl
      ?.querySelectorAll(".message-row.search-match")
      .forEach((el) => el.classList.remove("search-match"));
  };

  chatActive.addEventListener("chat:search-toggle", () => {
    const willShow = searchBar?.classList.contains("hidden");
    searchBar?.classList.toggle("hidden");
    if (willShow) searchInput?.focus();
    else clearSearch();
  });

  btnCloseSearch?.addEventListener("click", () => {
    searchBar?.classList.add("hidden");
    clearSearch();
  });

  searchInput?.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    const rows = Array.from(
      messageListEl?.querySelectorAll(".message-row") || [],
    );
    let firstMatch = null;
    let count = 0;

    rows.forEach((row) => {
      const bubble = row.querySelector(".message-bubble");
      const text = bubble?.textContent.toLowerCase() || "";
      const matched =
        q && !bubble?.classList.contains("recalled") && text.includes(q);
      row.classList.toggle("search-match", Boolean(matched));
      if (matched) {
        count++;
        if (!firstMatch) firstMatch = row;
      }
    });

    if (searchCount) searchCount.textContent = q ? `${count} kết quả` : "";
    firstMatch?.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  let currentUserId = null;
  let activeChat = null;

  const ensureCurrentUser = async () => {
    if (currentUserId) return currentUserId;
    try {
      const res = await userService.getProfile();
      currentUserId = (res.data?.user || res.data)?._id || null;
    } catch (error) {
      console.error("Không lấy được thông tin người dùng hiện tại:", error);
    }
    return currentUserId;
  };

  const scrollToBottom = () => {
    if (chatBodyEl) chatBodyEl.scrollTop = chatBodyEl.scrollHeight;
  };

  const showNotice = (text) => {
    messageListEl?.replaceChildren(createDividerEl(text));
  };

  const appendMessage = (msg) => {
    if (!messageListEl) return;
    if (!messageListEl.querySelector(".message-row")) {
      messageListEl.replaceChildren(createDividerEl("Hôm nay"));
    }
    messageListEl.appendChild(
      createMessageEl(msg, currentUserId, activeChat?.avatar),
    );
    scrollToBottom();
  };

  const renderMessages = (messages) => {
    if (!messageListEl) return;
    if (!messages || messages.length === 0) {
      showNotice("Chưa có tin nhắn nào. Hãy gửi lời chào!");
      return;
    }

    const fragment = document.createDocumentFragment();
    let lastDate = "";
    messages.forEach((msg) => {
      const label = formatDateLabel(msg.createdAt);
      if (label && label !== lastDate) {
        fragment.appendChild(createDividerEl(label));
        lastDate = label;
      }
      fragment.appendChild(
        createMessageEl(msg, currentUserId, activeChat?.avatar),
      );
    });

    messageListEl.replaceChildren(fragment);
    scrollToBottom();
  };

  // Chọn cuộc trò chuyện từ chat-menu / chat-modal
  document.addEventListener("chat:select-conversation", async (e) => {
    const detail = e.detail;
    if (!detail) return;

    activeChat = {
      conversationId: detail.conversationId || null,
      userId: detail.userId || null,
      type: detail.type || "direct",
      name: detail.name || "Cuộc trò chuyện",
      participantIds: detail.participantIds || [],
      avatar: detail.avatar || DEFAULT_AVATAR,
    };

    if (peerNameEl) peerNameEl.textContent = activeChat.name;
    if (peerAvatarEl) peerAvatarEl.src = activeChat.avatar;
    chatWelcome?.classList.add("hidden");
    chatActive.classList.remove("hidden");

    await ensureCurrentUser();
    if (!activeChat.conversationId) {
      renderMessages([]);
      return;
    }

    try {
      const res = await conversationService.getMessages(
        activeChat.conversationId,
      );
      renderMessages(res.data?.message || []);
      conversationService
        .markAsSeen(activeChat.conversationId)
        .then(() =>
          document.dispatchEvent(new CustomEvent("chat:refresh-menu")),
        )
        .catch(() => {});
    } catch (error) {
      console.error("Lỗi khi tải tin nhắn:", error);
      showNotice("Không thể tải tin nhắn.");
    }
  });

  // Co giãn ô nhập & Enter để gửi
  textInput?.addEventListener("input", () => {
    textInput.style.height = "auto";
    textInput.style.height = `${Math.min(textInput.scrollHeight, 120)}px`;
  });

  textInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendForm?.requestSubmit();
    }
  });

  const fileInput = document.getElementById("chat-file-input");

  const sendPayload = async (payload) => {
    if (!activeChat) {
      alert("Hãy chọn một cuộc trò chuyện trước khi gửi!");
      return;
    }
    await ensureCurrentUser();

    if (submitBtn) submitBtn.disabled = true;
    try {
      const res =
        activeChat.type === "group"
          ? await messageService.sendGroupMessage(
              activeChat.conversationId,
              payload,
            )
          : await messageService.sendDirectMessage(
              activeChat.userId,
              payload,
              activeChat.conversationId,
            );

      const sentMsg = res.data?.message;
      if (sentMsg) {
        if (!activeChat.conversationId && sentMsg.conversationId) {
          activeChat.conversationId = sentMsg.conversationId;
        }
        appendMessage(sentMsg);
      }
      document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  };

  fileInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 3 * 1024 * 1024) {
      alert("Vui lòng chọn tệp nhỏ hơn 3MB!");
      fileInput.value = "";
      return;
    }

    try {
      const uploaded = await uploadService.uploadFile(file, "messages");
      const payload = file.type.startsWith("image/")
        ? { imgUrl: uploaded.url }
        : { fileUrl: uploaded.url, fileName: file.name };

      await sendPayload(payload);
    } catch (error) {
      alert(
        error.response?.data?.message || error.message || "Gửi tệp thất bại!",
      );
    } finally {
      fileInput.value = "";
    }
  });

  // Gửi tin nhắn chữ
  sendForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const content = textInput?.value.trim();
    if (!content) return;

    try {
      await sendPayload({ content });
      if (textInput) {
        textInput.value = "";
        textInput.style.height = "auto";
      }
    } catch (error) {
      console.error("Lỗi khi gửi tin nhắn:", error);
      alert(error.response?.data?.message || "Gửi tin nhắn thất bại!");
    } finally {
      textInput?.focus();
    }
  });

  initEmojiPicker({
    buttonEl: document.getElementById("btn-toggle-emoji"),
    containerEl: document.getElementById("emoji-picker-box"),
    inputEl: textInput,
  });

  // Nhận tin nhắn real-time từ Socket.IO
  document.addEventListener("socket:new-message", (e) => {
    const { conversationId, message } = e.detail || {};
    conversationService.markAsSeen(conversationId).catch(() => {});
    if (!message) return;

    if (
      activeChat &&
      String(activeChat.conversationId) === String(conversationId)
    ) {
      appendMessage(message);
    }
    document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
  });

  chatActive.querySelector("#btn-chat-more")?.addEventListener("click", () => {
    if (!activeChat) return;
    document.dispatchEvent(
      new CustomEvent("chat:options-toggle", { detail: activeChat }),
    );
  });

  // Quay về màn hình chào mừng khi cuộc trò chuyện hiện tại bị xóa / rời nhóm
  document.addEventListener("chat:conversation-deleted", (e) => {
    const deletedIds = (e.detail?.ids || []).map(String);
    if (activeChat && deletedIds.includes(String(activeChat.conversationId))) {
      activeChat = null;
      messageListEl?.replaceChildren();
      chatActive.classList.add("hidden");
      chatWelcome?.classList.remove("hidden");
    }
  });

  const markMessageRecalled = (
    messageId,
    text = "Tin nhắn đã được thu hồi",
  ) => {
    const row = messageListEl?.querySelector(
      `.message-row[data-message-id="${messageId}"]`,
    );
    if (!row) return;
    const bubble = row.querySelector(".message-bubble");
    if (bubble) {
      bubble.textContent = text;
      bubble.classList.add("recalled");
    }
    row.querySelector(".btn-delete-msg")?.remove();
  };

  messageListEl?.addEventListener("click", async (e) => {
    const delBtn = e.target.closest(".btn-delete-msg");
    if (!delBtn) return;

    const row = delBtn.closest(".message-row");
    const messageId = row?.dataset.messageId;
    if (!messageId || !confirm("Bạn muốn thu hồi tin nhắn này?")) return;

    try {
      await messageService.removeMessage(messageId);
      markMessageRecalled(messageId);
      document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
    } catch (error) {
      alert(error.response?.data?.message || "Thu hồi tin nhắn thất bại!");
    }
  });

  document.addEventListener("socket:message-deleted", (e) => {
    const { conversationId, messageId, content } = e.detail || {};
    if (
      activeChat &&
      String(activeChat.conversationId) === String(conversationId)
    ) {
      markMessageRecalled(messageId, content);
    }
    document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
  });
  const typingEl = document.getElementById("typing-indicator");
  let typingTimer = null;

  textInput?.addEventListener("input", () => {
    if (!activeChat?.conversationId || !activeChat.participantIds?.length)
      return;
    emitTyping(activeChat.conversationId, activeChat.participantIds);
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => {
      emitStopTyping(activeChat.conversationId, activeChat.participantIds);
    }, 1500);
  });

  document.addEventListener("socket:typing", (e) => {
    if (
      activeChat &&
      String(e.detail?.conversationId) === String(activeChat.conversationId)
    ) {
      typingEl?.classList.remove("hidden");
      scrollToBottom();
    }
  });

  document.addEventListener("socket:stop-typing", (e) => {
    if (
      activeChat &&
      String(e.detail?.conversationId) === String(activeChat.conversationId)
    ) {
      typingEl?.classList.add("hidden");
    }
  });

  document.addEventListener("socket:conversation-seen", (e) => {
    if (
      !activeChat ||
      String(e.detail?.conversationId) !== String(activeChat.conversationId)
    )
      return;
    const lastMeta = messageListEl?.querySelector(
      ".message-row.sender:last-of-type .message-meta",
    );
    if (lastMeta && !lastMeta.querySelector(".message-status")) {
      const status = document.createElement("span");
      status.className = "message-status";
      status.textContent = "Đã xem";
      lastMeta.appendChild(status);
    }
  });

  const handleGroupAvatarUpdate = (e) => {
    const { conversationId, groupIMG } = e.detail || {};
    if (!groupIMG) return;
    if (
      activeChat &&
      String(activeChat.conversationId) === String(conversationId)
    ) {
      activeChat.avatar = groupIMG;
      if (peerAvatarEl) peerAvatarEl.src = groupIMG;
    }
    if (e.type === "socket:group-avatar-updated") {
      document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
    }
  };
  document.addEventListener("chat:group-avatar-updated", handleGroupAvatarUpdate);
  document.addEventListener(
    "socket:group-avatar-updated",
    handleGroupAvatarUpdate,
  );
  await ensureCurrentUser();
}
