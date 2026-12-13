import { setToken } from "../axios.js";
import { authService } from "../services/auth.service.js";
import { userService } from "../services/user.service.js";
import { adminService } from "../services/admin.service.js";

const DEFAULT_AVATAR = "/src/assets/avatar/images02.png";

function formatDateTime(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleString("vi-VN");
}

function getConvName(conv) {
  if (conv.type === "group") return conv.group?.name || "Nhóm chưa đặt tên";
  const names = (conv.participants || [])
    .map((p) => p.userId?.displayName || p.userId?.username)
    .filter(Boolean);
  return names.join(" ↔ ") || "Hội thoại 1-1";
}

document.addEventListener("DOMContentLoaded", async () => {
  let currentAdmin = null;

  // 1. Xác thực phiên & quyền Admin
  try {
    const refreshRes = await authService.refreshToken();
    const token = refreshRes.data?.accessToken;
    if (!token) throw new Error("Thiếu token");
    setToken(token);

    const profileRes = await userService.getProfile();
    currentAdmin = profileRes.data?.user || profileRes.data;
    if (!currentAdmin || currentAdmin.role !== "admin") {
      alert("Bạn không có quyền truy cập trang Admin!");
      window.location.href = "/chat";
      return;
    }

    document.getElementById("admin-name").textContent =
      currentAdmin.displayName || currentAdmin.username;
  } catch {
    sessionStorage.removeItem("currentUser");
    sessionStorage.removeItem("refreshToken");
    window.location.href = "/login";
    return;
  }

  // 2. Chuyển tab Sidebar
  const navBtns = document.querySelectorAll(".nav-btn");
  const panels = document.querySelectorAll(".admin-panel");
  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      navBtns.forEach((b) => b.classList.toggle("active", b === btn));
      panels.forEach((p) =>
        p.classList.toggle("hidden", p.id !== btn.dataset.tab),
      );
    });
  });

  // 3. Quản lý người dùng
  const userTbody = document.getElementById("user-tbody");
  const userStats = document.getElementById("user-stats");
  const userSearch = document.getElementById("user-search");
  let allUsers = [];

  const renderUsers = (keyword = "") => {
    const q = keyword.trim().toLowerCase();
    const filtered = allUsers.filter(
      (u) =>
        (u.displayName || "").toLowerCase().includes(q) ||
        (u.username || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q),
    );

    const activeCount = allUsers.filter((u) => u.isActive !== false).length;
    userStats.textContent = `Tổng: ${allUsers.length} | Hoạt động: ${activeCount} | Đã khóa: ${allUsers.length - activeCount}`;

    userTbody.replaceChildren();
    filtered.forEach((u) => {
      const tr = document.createElement("tr");
      const isSelf = String(u._id) === String(currentAdmin._id);
      const isActive = u.isActive !== false;

      // Cột User
      const tdUser = document.createElement("td");
      const cell = document.createElement("div");
      cell.className = "user-cell";
      const img = document.createElement("img");
      img.src = u.avatarUrl || DEFAULT_AVATAR;
      const nameSpan = document.createElement("span");
      nameSpan.textContent = u.displayName || u.username;
      cell.append(img, nameSpan);
      tdUser.appendChild(cell);

      const tdUsername = document.createElement("td");
      tdUsername.textContent = `@${u.username}`;

      const tdEmail = document.createElement("td");
      tdEmail.textContent = u.email || "-";

      const tdRole = document.createElement("td");
      tdRole.textContent = u.role || "user";

      const tdStatus = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `badge ${isActive ? "badge-ok" : "badge-lock"}`;
      badge.textContent = isActive ? "Hoạt động" : "Đã khóa";
      tdStatus.appendChild(badge);

      const tdAction = document.createElement("td");
      if (!isSelf) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-toggle";
        btn.dataset.userId = u._id;
        btn.textContent = isActive ? "Khóa" : "Mở khóa";
        tdAction.appendChild(btn);
      } else {
        tdAction.textContent = "(Bạn)";
      }

      tr.append(tdUser, tdUsername, tdEmail, tdRole, tdStatus, tdAction);
      userTbody.appendChild(tr);
    });
  };

  userSearch?.addEventListener("input", (e) => renderUsers(e.target.value));

  userTbody?.addEventListener("click", async (e) => {
    const btn = e.target.closest(".btn-toggle");
    if (!btn) return;
    try {
      btn.disabled = true;
      const res = await adminService.toggleUserStatus(btn.dataset.userId);
      const updated = res.data?.user;
      if (updated) {
        allUsers = allUsers.map((u) => (u._id === updated._id ? updated : u));
        renderUsers(userSearch?.value || "");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Thao tác thất bại!");
      btn.disabled = false;
    }
  });

  // 4. Xem lịch sử trò chuyện toàn hệ thống
  const convListEl = document.getElementById("admin-conv-list");
  const convStats = document.getElementById("conv-stats");
  const convSearch = document.getElementById("conv-search");
  const chatTitleEl = document.getElementById("audit-chat-title");
  const msgListEl = document.getElementById("admin-msg-list");
  let allConvs = [];

  const renderConvs = (keyword = "") => {
    const q = keyword.trim().toLowerCase();
    const filtered = allConvs.filter((c) =>
      getConvName(c).toLowerCase().includes(q),
    );
    convStats.textContent = `Tổng: ${allConvs.length} cuộc hội thoại`;

    convListEl.replaceChildren();
    filtered.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "audit-conv-item";
      btn.dataset.id = c._id;

      const title = document.createElement("div");
      title.className = "audit-conv-title";
      title.textContent = getConvName(c);

      const meta = document.createElement("div");
      meta.className = "audit-conv-meta";
      meta.textContent = `${c.type === "group" ? "Nhóm" : "1-1"} • ${c.participants?.length || 0} thành viên`;

      btn.append(title, meta);
      convListEl.appendChild(btn);
    });
  };

  convSearch?.addEventListener("input", (e) => renderConvs(e.target.value));

  convListEl?.addEventListener("click", async (e) => {
    const btn = e.target.closest(".audit-conv-item");
    if (!btn) return;

    convListEl
      .querySelectorAll(".active")
      .forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");

    const conv = allConvs.find((c) => c._id === btn.dataset.id);
    chatTitleEl.textContent = conv ? getConvName(conv) : "Lịch sử tin nhắn";
    msgListEl.textContent = "Đang tải tin nhắn...";

    try {
      const res = await adminService.getConversationMessagesAdmin(
        btn.dataset.id,
      );
      const messages = res.data?.messages || res.data?.message || [];

      if (messages.length === 0) {
        msgListEl.textContent = "Cuộc hội thoại này chưa có tin nhắn nào.";
        return;
      }

      msgListEl.replaceChildren();
      messages.forEach((m) => {
        const item = document.createElement("div");
        item.className = "audit-msg-item";

        const head = document.createElement("div");
        head.className = "audit-msg-head";
        const sender = document.createElement("strong");
        sender.textContent =
          m.senderId?.displayName || m.senderId?.username || "Người dùng";
        const time = document.createElement("span");
        time.textContent = formatDateTime(m.createdAt);
        head.append(sender, time);

        const body = document.createElement("div");
        body.className = "audit-msg-text";
        body.textContent = m.content || (m.imgUrl ? "[Hình ảnh]" : "");

        item.append(head, body);
        msgListEl.appendChild(item);
      });
    } catch (error) {
      msgListEl.textContent = "Không thể tải lịch sử tin nhắn.";
    }
  });

  // Tải dữ liệu ban đầu
  try {
    const [usersRes, convsRes] = await Promise.all([
      adminService.getAllUsers(),
      adminService.getAllConversations(),
    ]);
    allUsers = usersRes.data?.users || [];
    allConvs = convsRes.data?.conversations || [];
    renderUsers();
    renderConvs();
  } catch (error) {
    console.error("Lỗi tải dữ liệu Admin:", error);
  }
});
