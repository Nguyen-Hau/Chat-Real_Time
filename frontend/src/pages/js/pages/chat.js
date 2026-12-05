/*
import { setToken } from "../axios.js";
import { authService } from "../services/auth.service.js";
import { chatService } from "../services/chat.service.js";
import logoUrl from "../../../assets/logos/logo.png";
*/

import chatMenuHtml from "../../html/pages-chat/chat-menu.html?raw";
import chatBoxHtml from "../../html/pages-chat/chat-box.html?raw";
import chatModalHtml from "../../html/pages-chat/chat-modal.html?raw";

import { initChatBox } from "./chat/chat-box.js";
import { initChatMenu } from "./chat/chat-menu.js";
import { initChatModals } from "./chat/chat-modal.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Nạp đồng thời 3 file giao diện từ pages-chat/ vào chat.html
  document.getElementById("slot-chat-menu").innerHTML = chatMenuHtml;
  document.getElementById("slot-chat-box").innerHTML = chatBoxHtml;
  document.getElementById("slot-chat-modal").innerHTML = chatModalHtml;

  // 2. Khởi chạy logic cho từng phân khu sau khi DOM đã nạp xong
  initChatMenu();
  initChatBox();
  initChatModals();
});
