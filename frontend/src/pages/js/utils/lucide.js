import { createIcons, Video, Search, Ellipsis, PanelLeft } from "lucide";

// Khởi tạo icon trong một vùng DOM cụ thể
export function renderLucideIcons(root = document) {
  createIcons({
    icons: {
      Video,
      Search,
      Ellipsis,
      PanelLeft,
    },
    root,
  });
}
