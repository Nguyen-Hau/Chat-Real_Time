import { setToken } from "../axios.js";
import { authService } from "../services/auth.service.js";
import { connectSocket } from "../utils/socket.js";

import chatMenuHtml from "../../html/pages-chat/chat-menu.html?raw";
import chatBoxHtml from "../../html/pages-chat/chat-box.html?raw";
import chatModalHtml from "../../html/pages-chat/chat-modal.html?raw";

import { initChatBox } from "./chat/chat-box.js";
import { initChatMenu } from "./chat/chat-menu.js";
import { initChatModals } from "./chat/chat-modal.js";
import { renderLucideIcons } from "../utils/lucide.js";

document.addEventListener("DOMContentLoaded", async () => {
  // 1. Khôi phục accessToken từ cookie refreshToken trước khi gọi bất kỳ API nào
  try {
    const res = await authService.refreshToken();
    const token = res.data?.accessToken;
    if (!token) {
      window.location.href = "/login";
      return;
    }
    setToken(token);
    connectSocket();
  } catch {
    sessionStorage.removeItem("currentUser");
    sessionStorage.removeItem("refreshToken");
    window.location.href = "/login";
    return;
  }

  // 2. Sau khi đã có token trong RAM mới nạp HTML và khởi chạy API
  const chatMenuSlot = document.getElementById("slot-chat-menu");
  const chatBoxSlot = document.getElementById("slot-chat-box");
  const chatModalSlot = document.getElementById("slot-chat-modal");

  chatMenuSlot.innerHTML = chatMenuHtml;
  chatBoxSlot.innerHTML = chatBoxHtml;
  chatModalSlot.innerHTML = chatModalHtml;

  renderLucideIcons(chatMenuSlot);
  renderLucideIcons(chatBoxSlot);
  renderLucideIcons(chatModalSlot);

  initChatMenu();
  initChatBox();
  initChatModals();
});
