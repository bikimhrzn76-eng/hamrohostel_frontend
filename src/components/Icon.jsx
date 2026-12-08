import { ArrowRight, BedDouble, Building2, Check, ChevronDown, ClipboardCheck, DoorOpen, HeartHandshake, Lock, Menu, MessagesSquare, Package, Plus, Receipt, Search, ShieldCheck, Smartphone, Sparkles, Store, TrendingUp, UtensilsCrossed, Users, Wallet, WifiOff, Wrench, X, Zap } from "lucide-react";

const MAP = {
  bed: BedDouble, receipt: Receipt, clipboard: ClipboardCheck, meal: UtensilsCrossed, wrench: Wrench, users: Users,
  check: Check, sparkles: Sparkles, trend: TrendingUp, shield: ShieldCheck, box: Package, wallet: Wallet, door: DoorOpen,
  store: Store, heart: HeartHandshake, zap: Zap, offline: WifiOff, chat: MessagesSquare, building: Building2,
  arrow: ArrowRight, plus: Plus, menu: Menu, close: X, lock: Lock, smartphone: Smartphone, search: Search, chevron: ChevronDown,
};

export function Icon({ name, size = 22 }) {
  const Glyph = MAP[name];
  return <Glyph size={size} strokeWidth={1.8} aria-hidden="true" />;
}
