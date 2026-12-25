import { defineComponent, h } from "vue";
import { Icon as IconifyIcon } from "@iconify/vue";

/** 创建固定名称的 Iconify 图标组件 */
export function createIconifyIcon(icon: string) {
  return defineComponent({
    name: `Icon-${icon}`,
    setup(_, { attrs }) {
      return () => h(IconifyIcon, { icon, ...attrs });
    }
  });
}

export {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bell,
  Bold,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleAlert,
  CircleCheckBig,
  CircleHelp,
  CircleX,
  Copy,
  Download,
  Ellipsis,
  Expand,
  ExternalLink,
  Eye,
  EyeOff,
  GripVertical,
  Info,
  Italic,
  Languages,
  Link2,
  List,
  ListOrdered,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  Maximize,
  Menu,
  Minimize,
  MoonStar,
  Palette,
  PanelLeft,
  PanelRight,
  Pin,
  PinOff,
  Plus,
  Redo2,
  RotateCw,
  Search,
  Settings,
  Shrink,
  Strikethrough,
  Sun,
  SunMoon,
  Trash2,
  Underline,
  Undo2,
  X
} from "@lucide/vue";
