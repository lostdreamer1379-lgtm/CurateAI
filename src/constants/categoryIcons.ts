import {
  Code2,
  Palette,
  PenTool,
  Video,
  Image as ImageIcon,
  Bot,
  FlaskConical,
  Workflow,
  Zap,
  Music,
  Folder,
  type LucideIcon,
} from 'lucide-react';

const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  coding: Code2,
  design: Palette,
  writing: PenTool,
  video: Video,
  image: ImageIcon,
  agents: Bot,
  research: FlaskConical,
  automation: Workflow,
  productivity: Zap,
  audio: Music,
};

/** Best-effort icon lookup by category name — falls back to a plain folder glyph. */
export function getCategoryIcon(name: string): LucideIcon {
  return CATEGORY_ICON_MAP[name.trim().toLowerCase()] ?? Folder;
}
