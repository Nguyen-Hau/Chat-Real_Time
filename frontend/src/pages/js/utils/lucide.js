import {
  createIcons,
  Video,
  Search,
  Ellipsis,
  PanelLeft,
  X,
  Camera,
  Save,
  ShieldCheck,
} from "lucide";

// Khởi tạo icon trong một vùng DOM cụ thể
export function renderLucideIcons(root = document) {
  createIcons({
    icons: {
      Video,
      Search,
      Ellipsis,
      PanelLeft,
      X,
      Camera,
      Save,
      ShieldCheck,
    },
    root,
  });
}
