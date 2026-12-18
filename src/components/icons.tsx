/* Icon set: Phosphor (MIT), light weight, exposed under the names the site already imports. */
import type { ComponentProps, ComponentType } from "react";
import * as P from "@phosphor-icons/react";

type IconProps = Omit<ComponentProps<typeof P.Check>, "weight"> & { strokeWidth?: number | string; absoluteStrokeWidth?: boolean };
export type LucideIcon = ComponentType<IconProps>;
function make(C: ComponentType<ComponentProps<typeof P.Check>>, weight: "light" | "regular" = "light"): LucideIcon {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  return function Icon({ strokeWidth, absoluteStrokeWidth, ...rest }: IconProps) { return <C weight={weight} {...rest} />; };
}
export const Activity = make(P.Pulse);
export const AlertTriangle = make(P.Warning);
export const ArrowLeft = make(P.ArrowLeft);
export const ArrowRight = make(P.ArrowRight);
export const ArrowUp = make(P.ArrowUp);
export const ArrowUpRight = make(P.ArrowUpRight);
export const AtSign = make(P.At);
export const Banknote = make(P.Money);
export const Bell = make(P.Bell);
export const Boxes = make(P.Cube);
export const Briefcase = make(P.Briefcase);
export const CalendarCheck = make(P.CalendarCheck);
export const CalendarDays = make(P.CalendarBlank);
export const CalendarX2 = make(P.CalendarX);
export const Car = make(P.Car);
export const Check = make(P.Check, "regular");
export const ChevronDown = make(P.CaretDown);
export const ChevronLeft = make(P.CaretLeft);
export const ChevronRight = make(P.CaretRight);
export const ChevronUp = make(P.CaretUp);
export const Circle = make(P.Circle, "regular");
export const ClipboardList = make(P.ClipboardText);
export const Copy = make(P.Copy);
export const CreditCard = make(P.CreditCard);
export const Dot = make(P.Dot, "regular");
export const Droplets = make(P.Drop);
export const ExternalLink = make(P.ArrowSquareOut);
export const Eye = make(P.Eye);
export const FileSignature = make(P.Signature);
export const FileText = make(P.FileText);
export const Globe = make(P.Globe);
export const GraduationCap = make(P.GraduationCap);
export const GripVertical = make(P.DotsSixVertical);
export const Hammer = make(P.Hammer);
export const Handshake = make(P.Handshake);
export const HardHat = make(P.HardHat);
export const Inbox = make(P.Tray);
export const LayoutGrid = make(P.SquaresFour);
export const LifeBuoy = make(P.Lifebuoy);
export const Link2 = make(P.Link);
export const Loader2 = make(P.CircleNotch);
export const Mail = make(P.Envelope);
export const MapPin = make(P.MapPin);
export const Menu = make(P.List);
export const MessageCircle = make(P.ChatCircle);
export const MessageSquare = make(P.ChatText);
export const Minus = make(P.Minus, "regular");
export const Monitor = make(P.Monitor);
export const Moon = make(P.Moon);
export const MoreHorizontal = make(P.DotsThree);
export const MousePointerClick = make(P.CursorClick);
export const Navigation = make(P.NavigationArrow);
export const Package = make(P.Package);
export const PackageCheck = make(P.Package);
export const PanelLeft = make(P.SidebarSimple);
export const Pencil = make(P.PencilSimple);
export const Percent = make(P.Percent);
export const Phone = make(P.Phone);
export const Plus = make(P.Plus, "regular");
export const Receipt = make(P.Receipt);
export const RefreshCw = make(P.ArrowsClockwise);
export const Rocket = make(P.RocketLaunch);
export const RotateCcw = make(P.ArrowCounterClockwise);
export const Scissors = make(P.Scissors);
export const Search = make(P.MagnifyingGlass);
export const Send = make(P.PaperPlaneTilt);
export const ShieldCheck = make(P.ShieldCheck);
export const ShoppingBag = make(P.ShoppingBag);
export const Smartphone = make(P.DeviceMobile);
export const Sparkles = make(P.Sparkle);
export const Store = make(P.Storefront);
export const Sun = make(P.Sun);
export const Truck = make(P.Truck);
export const Users = make(P.Users);
export const Wallet = make(P.Wallet);
export const Wrench = make(P.Wrench);
export const X = make(P.X, "regular");
export const Zap = make(P.Lightning);

/** Duotone set for the Solutions menu: two-tone fills read as small illustrations rather than line icons. */
function duo(C: ComponentType<ComponentProps<typeof P.Check>>): LucideIcon {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  return function Icon({ strokeWidth, absoluteStrokeWidth, ...rest }: IconProps) { return <C weight="duotone" {...rest} />; };
}
export const DuoScissors = duo(P.Scissors);
export const DuoStorefront = duo(P.Storefront);
export const DuoBrowser = duo(P.AppWindow);
export const DuoCar = duo(P.Car);
export const DuoSquares = duo(P.SquaresFour);
