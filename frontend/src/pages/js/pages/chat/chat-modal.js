import { userService } from "../../services/user.service.js";
import { friendService } from "../../services/friend.service.js";
import { conversationService } from "../../services/conversation.service.js";
import { uploadService } from "../../axios.js";

const DEFAULT_AVATAR = "/src/assets/avatar/images02.png";

// =========================================================
// HELPERS CHUNG
// =========================================================
function createEmptyEl(text, className = "empty-msg") {
  const p = document.createElement("p");
  p.className = className;
  p.textContent = text;
  return p;
}

function createUserItemEl(user, rightEl) {
  const item = document.createElement("div");
  item.className = "result-item";

  const img = document.createElement("img");
  img.src = user?.avatarUrl || DEFAULT_AVATAR;
  img.alt = user?.displayName || user?.username || "";

  const info = document.createElement("div");
  info.className = "result-info";

  const name = document.createElement("span");
  name.className = "result-name";
  name.textContent = user?.displayName || user?.username || "Người dùng";

  const username = document.createElement("span");
  username.className = "result-username";
  username.textContent = `@${user?.username || ""}`;

  info.append(name, username);
  item.append(img, info);
  if (rightEl) item.appendChild(rightEl);
  return item;
}

function setupTabs(container) {
  if (!container) return;
  const tabBtns = container.querySelectorAll(".tab-btn");
  const tabPanels = container.querySelectorAll(".tab-panel, .pf-pane");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((p) => p.classList.toggle("hidden", p.id !== targetId));
    });
  });
}

// =========================================================
// 1. MODAL TẠO HỘI THOẠI (DÙNG CHUNG 1-1 & NHÓM)
// =========================================================
function initConvModal({ getUser, closeAll }) {
  const modal = document.getElementById("conv-modal");
  const titleEl = document.getElementById("conv-title");
  const form = document.getElementById("conv-form");
  const groupField = document.getElementById("group-field");
  const groupNameInput = document.getElementById("group-name");
  const searchInput = document.getElementById("member-search");
  const listEl = document.getElementById("member-list");
  const submitBtn = document.getElementById("conv-submit");

  let cachedMembers = [];

  const renderOptions = (members, mode, keyword = "") => {
    if (!listEl) return;
    const q = keyword.trim().toLowerCase();
    const filtered = members.filter((m) =>
      (m.displayName || m.username || "").toLowerCase().includes(q),
    );

    if (filtered.length === 0) {
      listEl.replaceChildren(
        createEmptyEl("Không tìm thấy thành viên phù hợp."),
      );
      return;
    }

    const inputType = mode === "direct" ? "radio" : "checkbox";
    const fragment = document.createDocumentFragment();
    filtered.forEach((m) => {
      const label = document.createElement("label");
      label.className = "member-item";

      const input = document.createElement("input");
      input.type = inputType;
      input.name = "members";
      input.value = m._id;

      const img = document.createElement("img");
      img.src = m.avatarUrl || DEFAULT_AVATAR;
      img.alt = m.displayName || m.username || "";

      const span = document.createElement("span");
      span.textContent = m.displayName || m.username;

      label.append(input, img, span);
      fragment.appendChild(label);
    });

    listEl.replaceChildren(fragment);
  };

  searchInput?.addEventListener("input", (e) => {
    renderOptions(
      cachedMembers,
      modal?.dataset.mode || "group",
      e.target.value,
    );
  });

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const mode = modal?.dataset.mode || "group";
    const selectedIds = Array.from(
      form.querySelectorAll('input[name="members"]:checked'),
    ).map((i) => i.value);

    if (selectedIds.length === 0)
      return alert("Vui lòng chọn ít nhất 1 thành viên!");

    const groupName = groupNameInput?.value.trim() || "";
    if (mode === "group" && !groupName) return alert("Vui lòng nhập tên nhóm!");

    try {
      submitBtn.disabled = true;
      const res = await conversationService.createConversation(
        mode,
        mode === "group" ? groupName : undefined,
        selectedIds,
      );

      closeAll();
      document.dispatchEvent(new CustomEvent("chat:refresh-menu"));

      const newConv = res.data?.conversation;
      if (newConv) {
        document.dispatchEvent(
          new CustomEvent("chat:select-conversation", {
            detail: {
              conversationId: newConv._id,
              type: newConv.type,
              name:
                newConv.type === "group"
                  ? newConv.group?.name
                  : cachedMembers.find((m) => m._id === selectedIds[0])
                      ?.displayName || "",
            },
          }),
        );
      }
    } catch (error) {
      alert(error.response?.data?.message || "Không thể tạo cuộc trò chuyện!");
    } finally {
      submitBtn.disabled = false;
    }
  });

  return async function open(mode) {
    if (!modal) return;
    const isGroup = mode === "group";
    modal.dataset.mode = mode;
    form?.reset();
    titleEl.textContent = isGroup ? "Tạo Nhóm Chat Mới" : "Tin Nhắn Mới";
    submitBtn.textContent = isGroup ? "Tạo nhóm" : "Bắt đầu trò chuyện";
    groupField?.classList.toggle("hidden", !isGroup);
    if (groupNameInput) groupNameInput.required = isGroup;
    modal.classList.remove("hidden");

    try {
      const [me, listRes] = await Promise.all([
        getUser(),
        isGroup ? userService.getUser() : friendService.getAllFriends(),
      ]);

      if (isGroup) {
        cachedMembers = (listRes.data?.users || []).filter(
          (u) => String(u._id) !== String(me?._id),
        );
      } else {
        cachedMembers = (listRes.data?.allFriends || [])
          .map((rel) =>
            String(rel.userA?._id) === String(me?._id) ? rel.userB : rel.userA,
          )
          .filter(Boolean);
      }
      renderOptions(cachedMembers, mode);
    } catch (error) {
      console.error("Lỗi tải danh sách:", error);
      listEl?.replaceChildren(
        createEmptyEl("Không thể tải danh sách thành viên."),
      );
    }
  };
}

// =========================================================
// 2. MODAL THÊM BẠN BÈ
// =========================================================
function initFriendModal({ getUser }) {
  const modal = document.getElementById("friend-modal");
  const form = document.getElementById("friend-form");
  const searchInput = document.getElementById("friend-search");
  const resultEl = document.getElementById("friend-result");
  const submitBtn = document.getElementById("friend-submit");

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const keyword = searchInput?.value.trim().toLowerCase();
    if (!keyword || !resultEl) return;

    try {
      submitBtn.disabled = true;
      const [me, res] = await Promise.all([getUser(), userService.getUser()]);
      const users = res.data?.users || res.data || [];

      const matched = users.filter(
        (u) =>
          String(u._id) !== String(me?._id) &&
          ((u.username || "").toLowerCase().includes(keyword) ||
            (u.displayName || "").toLowerCase().includes(keyword)),
      );

      if (matched.length === 0) {
        resultEl.replaceChildren(
          createEmptyEl("Không tìm thấy người dùng phù hợp.", "result-empty"),
        );
        return;
      }

      const fragment = document.createDocumentFragment();
      matched.forEach((u) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-accept js-send-req";
        btn.dataset.userId = u._id;
        btn.textContent = "Kết bạn";
        fragment.appendChild(createUserItemEl(u, btn));
      });
      resultEl.replaceChildren(fragment);
    } catch (error) {
      console.error("Lỗi tìm kiếm người dùng:", error);
      resultEl.replaceChildren(
        createEmptyEl("Chưa tải được danh sách người dùng.", "result-empty"),
      );
    } finally {
      submitBtn.disabled = false;
    }
  });

  resultEl?.addEventListener("click", async (e) => {
    const btn = e.target.closest(".js-send-req");
    if (!btn) return;
    try {
      btn.disabled = true;
      await friendService.sendFriendRequest(btn.dataset.userId);
      btn.textContent = "Đã gửi";
    } catch (error) {
      btn.disabled = false;
      alert(error.response?.data?.message || "Gửi lời mời thất bại!");
    }
  });

  return function open() {
    form?.reset();
    resultEl?.replaceChildren();
    modal?.classList.remove("hidden");
    searchInput?.focus();
  };
}

// =========================================================
// 3. MODAL THÔNG BÁO (LỜI MỜI KẾT BẠN)
// =========================================================
function initNotifModal() {
  const modal = document.getElementById("notif-modal");
  const reqInEl = document.getElementById("req-in");
  const reqOutEl = document.getElementById("req-out");
  setupTabs(modal);

  async function open() {
    if (!modal) return;
    modal.classList.remove("hidden");

    try {
      const res = await friendService.getFriendRequests();
      const received = res.data?.received || [];
      const sent = res.data?.sent || [];

      if (reqInEl) {
        if (received.length === 0) {
          reqInEl.replaceChildren(
            createEmptyEl("Bạn chưa có lời mời kết bạn nào."),
          );
        } else {
          const frag = document.createDocumentFragment();
          received.forEach((req) => {
            const actions = document.createElement("div");
            actions.className = "req-actions";

            const accept = document.createElement("button");
            accept.type = "button";
            accept.className = "btn-accept js-accept-req";
            accept.dataset.id = req._id;
            accept.textContent = "Chấp nhận";

            const decline = document.createElement("button");
            decline.type = "button";
            decline.className = "btn-decline js-decline-req";
            decline.dataset.id = req._id;
            decline.textContent = "Từ chối";

            actions.append(accept, decline);
            frag.appendChild(createUserItemEl(req.from, actions));
          });
          reqInEl.replaceChildren(frag);
        }
      }

      if (reqOutEl) {
        if (sent.length === 0) {
          reqOutEl.replaceChildren(
            createEmptyEl("Bạn chưa gửi lời mời kết bạn nào."),
          );
        } else {
          const frag = document.createDocumentFragment();
          sent.forEach((req) => {
            const status = document.createElement("span");
            status.className = "result-username";
            status.textContent = "Đang chờ";
            frag.appendChild(createUserItemEl(req.to, status));
          });
          reqOutEl.replaceChildren(frag);
        }
      }
    } catch (error) {
      console.error("Lỗi tải lời mời kết bạn:", error);
    }
  }

  reqInEl?.addEventListener("click", async (e) => {
    const acceptBtn = e.target.closest(".js-accept-req");
    const declineBtn = e.target.closest(".js-decline-req");
    if (!acceptBtn && !declineBtn) return;

    const requestId = (acceptBtn || declineBtn).dataset.id;
    try {
      if (acceptBtn) {
        await friendService.acceptFriendRequest(requestId);
        document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
      } else {
        await friendService.declineFriendRequest(requestId);
      }
      await open();
    } catch (error) {
      alert(error.response?.data?.message || "Thao tác thất bại!");
    }
  });

  return open;
}

// =========================================================
// 4. MODAL PROFILE & CÀI ĐẶT
// =========================================================
function initProfileModal({ getUser, setUser }) {
  const modal = document.getElementById("pf-modal");
  const themeCheckbox = document.getElementById("pf-theme");
  const accountForm = document.getElementById("pf-account");
  const securityForm = document.getElementById("pf-security");
  const fileInput = document.getElementById("pf-file");
  setupTabs(modal);

  const syncProfileUI = (user) => {
    if (!user) return;
    document.getElementById("pf-name").textContent =
      user.displayName || user.username || "";
    document.getElementById("pf-bio").textContent = user.bio || "";
    document.getElementById("pf-img").src = user.avatarUrl || DEFAULT_AVATAR;
    document.getElementById("pf-display").value = user.displayName || "";
    document.getElementById("pf-user").value = user.username || "";
    document.getElementById("pf-email").value = user.email || "";
    document.getElementById("pf-phone").value = user.phone || "";
    document.getElementById("pf-bio-input").value = user.bio || "";
  };

  themeCheckbox?.addEventListener("change", (e) => {
    const nextTheme = e.target.checked ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    document
      .getElementById("theme-toggle-btn")
      ?.setAttribute("aria-checked", String(e.target.checked));
  });

  accountForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = accountForm.querySelector('button[type="submit"]');
    const displayName = document.getElementById("pf-display")?.value.trim();
    const phone = document.getElementById("pf-phone")?.value.trim();
    const bio = document.getElementById("pf-bio-input")?.value.trim();

    if (!displayName) return alert("Tên hiển thị không được để trống!");

    try {
      if (submitBtn) submitBtn.disabled = true;
      const res = await userService.updateProfile({ displayName, phone, bio });
      if (res.data?.user) {
        setUser(res.data.user);
        syncProfileUI(res.data.user);
        document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
      }
      alert(res.data?.message || "Cập nhật hồ sơ thành công!");
    } catch (error) {
      alert(error.response?.data?.message || "Cập nhật hồ sơ thất bại!");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  securityForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = securityForm.querySelector('button[type="submit"]');
    const currentPassword = document.getElementById("pf-pass-old")?.value;
    const newPassword = document.getElementById("pf-pass-new")?.value;

    try {
      if (submitBtn) submitBtn.disabled = true;
      const res = await userService.changePassword(
        currentPassword,
        newPassword,
      );
      securityForm.reset();
      alert(res.data?.message || "Đổi mật khẩu thành công!");
    } catch (error) {
      alert(error.response?.data?.message || "Đổi mật khẩu thất bại!");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  fileInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      fileInput.value = "";
      return alert("Vui lòng chọn tệp hình ảnh!");
    }

    try {
      const uploaded = await uploadService.uploadFile(file, "avatars");

      const pfImg = document.getElementById("pf-img");
      if (pfImg) pfImg.src = uploaded.url;

      const res = await userService.updateAvatar(
        uploaded.url,
        uploaded.publicId,
      );

      if (res.data?.user) {
        setUser(res.data.user);
        document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
      }
      alert("Đổi ảnh đại diện thành công!");

      if (res.data?.user) {
        setUser(res.data.user);
        document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
      }
      alert("Đổi ảnh đại diện thành công!");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          error.message ||
          "Đổi ảnh đại diện thất bại!",
      );
    } finally {
      fileInput.value = "";
    }
  });

  return async function open() {
    if (!modal) return;
    modal.classList.remove("hidden");
    if (themeCheckbox) {
      themeCheckbox.checked =
        document.documentElement.getAttribute("data-theme") === "dark";
    }
    try {
      const user = await getUser(true);
      syncProfileUI(user);
    } catch (error) {
      console.error("Lỗi tải hồ sơ:", error);
    }
  };
}

/// =========================================================
// 4.5. MODAL THÔNG TIN CUỘC TRÒ CHUYỆN (1-1 & NHÓM)
// =========================================================
function initInfoModal({ getUser, closeAll }) {
  const modal = document.getElementById("info-modal");
  const titleEl = document.getElementById("info-title");
  const imgEl = document.getElementById("info-img");
  const nameEl = document.getElementById("info-name");
  const subEl = document.getElementById("info-sub");

  const directBox = document.getElementById("info-direct");
  const groupBox = document.getElementById("info-group");
  const membersEl = document.getElementById("info-members");
  const mediaGridEl = document.getElementById("info-media-grid");
  const fileListEl = document.getElementById("info-file-list");
  const mediaEmptyEl = document.getElementById("info-media-empty");

  const btnDeleteChat = document.getElementById("btn-delete-chat");
  const btnLeaveGroup = document.getElementById("btn-leave-group");
  const btnUnfriend = document.getElementById("btn-unfriend");
  const avatarEditBtn = document.getElementById("info-avatar-edit");
  const avatarFileInput = document.getElementById("info-avatar-file");

  setupTabs(modal);

  let currentConvId = null;
  let currentPeerId = null;

  const handleDeleteOrLeave = async (confirmMsg) => {
    if (!currentConvId || !confirm(confirmMsg)) return;
    try {
      await conversationService.removeConversation(currentConvId);
      closeAll();
      document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
      document.dispatchEvent(
        new CustomEvent("chat:conversation-deleted", {
          detail: { ids: [currentConvId] },
        }),
      );
    } catch (error) {
      alert(error.response?.data?.message || "Thao tác thất bại!");
    }
  };

  btnDeleteChat?.addEventListener("click", () =>
    handleDeleteOrLeave("Bạn có chắc muốn xóa cuộc trò chuyện này?"),
  );

  btnLeaveGroup?.addEventListener("click", () =>
    handleDeleteOrLeave("Bạn có chắc muốn thoát khỏi nhóm chat này?"),
  );

  btnUnfriend?.addEventListener("click", async () => {
    if (
      !currentPeerId ||
      !confirm("Bạn có chắc muốn hủy kết bạn với người này?")
    ) {
      return;
    }
    try {
      await friendService.unFriend(currentPeerId);
      closeAll();
      document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
      if (currentConvId) {
        document.dispatchEvent(
          new CustomEvent("chat:conversation-deleted", {
            detail: { ids: [currentConvId] },
          }),
        );
      }
    } catch (error) {
      alert(error.response?.data?.message || "Hủy kết bạn thất bại!");
    }
  });

  avatarFileInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file || !currentConvId) return;
    if (!file.type.startsWith("image/")) {
      avatarFileInput.value = "";
      return alert("Vui lòng chọn tệp hình ảnh!");
    }

    try {
      const uploaded = await uploadService.uploadFile(file, "avatars");
      const res = await conversationService.updateGroupAvatar(
        currentConvId,
        uploaded.url,
        uploaded.publicId,
      );
      const newUrl = res.data?.groupIMG || uploaded.url;
      if (imgEl) imgEl.src = newUrl;
      document.dispatchEvent(
        new CustomEvent("chat:group-avatar-updated", {
          detail: { conversationId: currentConvId, groupIMG: newUrl },
        }),
      );
      document.dispatchEvent(new CustomEvent("chat:refresh-menu"));
      alert("Đổi ảnh nhóm thành công!");
    } catch (error) {
      alert(error.response?.data?.message || "Đổi ảnh nhóm thất bại!");
    } finally {
      avatarFileInput.value = "";
    }
  });

  return async function open(activeChat) {
    if (!modal || !activeChat) return;
    currentConvId = activeChat.conversationId || null;
    currentPeerId = activeChat.userId || null;
    const isGroup = activeChat.type === "group";

    titleEl.textContent = isGroup ? "Thông tin nhóm" : "Thông tin liên hệ";
    imgEl.src = activeChat.avatar || DEFAULT_AVATAR;
    nameEl.textContent = activeChat.name || "Cuộc trò chuyện";
    subEl.textContent = isGroup ? "Đang tải..." : "Trò chuyện 1-1";

    avatarEditBtn?.classList.toggle("hidden", !isGroup);
    directBox?.classList.toggle("hidden", isGroup);
    groupBox?.classList.toggle("hidden", !isGroup);
    modal.classList.remove("hidden");

    try {
      const [me, convRes] = await Promise.all([
        getUser(),
        conversationService.getConversations(),
      ]);

      const conversations = convRes.data?.conversations || [];
      const conv = conversations.find(
        (c) => String(c._id) === String(currentConvId),
      );

      if (!isGroup) {
        const peer = conv?.participants?.find(
          (p) => String(p._id) !== String(me?._id),
        );
        currentPeerId = activeChat.userId || peer?._id || null;
        subEl.textContent = peer?.username ? `@${peer.username}` : "Bạn bè";
        document.getElementById("info-username").textContent =
          peer?.username || "-";
        document.getElementById("info-email").textContent = peer?.email || "-";
        document.getElementById("info-phone").textContent = peer?.phone || "-";
        document.getElementById("info-bio").textContent = peer?.bio || "-";
        return;
      }

      // Chế độ nhóm: hiển thị thành viên + ảnh/file đã gửi
      const members = conv?.participants || [];
      subEl.textContent = `${members.length} thành viên`;

      if (membersEl) {
        if (members.length === 0) {
          membersEl.replaceChildren(createEmptyEl("Chưa có thành viên."));
        } else {
          const frag = document.createDocumentFragment();
          const creatorId = String(conv?.group?.createBy || "");
          members.forEach((m) => {
            const roleBadge = document.createElement("span");
            roleBadge.className = "result-username";
            roleBadge.textContent =
              String(m._id) === creatorId ? "Trưởng nhóm" : "Thành viên";
            frag.appendChild(createUserItemEl(m, roleBadge));
          });
          membersEl.replaceChildren(frag);
        }
      }

      if (mediaGridEl && currentConvId) {
        const msgRes = await conversationService.getMessages(currentConvId);
        const messages = msgRes.data?.message || [];
        const imgs = messages.filter((m) => m.imgUrl && !m.isDeleted);
        const files = messages.filter((m) => m.fileUrl && !m.isDeleted);

        mediaGridEl.replaceChildren();
        fileListEl?.replaceChildren();
        mediaEmptyEl?.classList.toggle(
          "hidden",
          imgs.length > 0 || files.length > 0,
        );

        imgs.forEach((m) => {
          const img = document.createElement("img");
          img.src = m.imgUrl;
          img.alt = "Ảnh đã gửi";
          mediaGridEl.appendChild(img);
        });

        files.forEach((m) => {
          const a = document.createElement("a");
          a.className = "file-item";
          a.href = m.fileUrl;
          a.download = m.fileName || "tep-dinh-kem";
          a.textContent = `📎 ${m.fileName || "Tải tệp"}`;
          fileListEl?.appendChild(a);
        });
      }
    } catch (error) {
      console.error("Lỗi tải thông tin hội thoại:", error);
    }
  };
}

// =========================================================
// 5. HÀM CHÍNH ĐIỀU PHỐI TẤT CẢ MODAL
// =========================================================
export function initChatModals() {
  const modals = [
    "conv-modal",
    "friend-modal",
    "notif-modal",
    "pf-modal",
    "info-modal",
  ]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (modals.length === 0) return;

  let currentUser = null;
  const getUser = async (forceRefresh = false) => {
    if (currentUser && !forceRefresh) return currentUser;
    const res = await userService.getProfile();
    currentUser = res.data?.user || res.data;
    return currentUser;
  };
  const setUser = (user) => {
    currentUser = user;
  };

  const closeAll = () => modals.forEach((m) => m.classList.add("hidden"));

  modals.forEach((modal) => {
    modal.querySelectorAll(".modal-close, [data-close]").forEach((btn) => {
      btn.addEventListener("click", () => modal.classList.add("hidden"));
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });

  const openConv = initConvModal({ getUser, closeAll });
  const openFriend = initFriendModal({ getUser });
  const openNotif = initNotifModal();
  const openProfile = initProfileModal({ getUser, setUser });
  const openInfo = initInfoModal({ getUser, closeAll });

  document.addEventListener("modal:open", async (e) => {
    const type = e.detail?.type;
    closeAll();
    if (type === "direct" || type === "group") await openConv(type);
    else if (type === "friend") openFriend();
    else if (type === "notif") await openNotif();
    else if (type === "profile") await openProfile();
  });

  document.addEventListener("chat:options-toggle", async (e) => {
    if (!e.detail) return;
    closeAll();
    await openInfo(e.detail);
  });
}
