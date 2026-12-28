import {
  Award,
  BookOpen,
  Clock,
  FileCheck2,
  FileText,
  Frame,
  Gift,
  IdCard,
  Layers,
  Mail,
  Package,
  PenTool,
  Presentation,
  Shirt,
  ShoppingBag,
  Signpost,
  Sparkles,
  Truck,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

/** Service-specific copy that is not in the service catalogue. Layout logic lives in components/service-detail. */
export const ctaHeading: Record<string, string> = {
  'graphic-design': 'Ready to bring your brand to life?',
  'offset-printing': 'Ready to print your next big run?',
  'digital-printing': 'Need it printed fast?',
  signage: 'Ready to get your brand noticed?',
  'acrylic-displays': 'Ready to show off your products?',
  'wooden-displays': 'Ready to add a natural, premium touch?',
  'fabric-printing': 'Ready to put your brand on fabric?',
  'vehicle-branding': 'Ready to put your brand on the road?',
  'corporate-gifts': 'Ready to say thank you in style?',
  events: 'Ready to make your event stand out?',
}

/** Outline icon for an offering, chosen from its wording (first match wins). */
const iconRules: [RegExp, LucideIcon][] = [
  [/wrap|fleet|door logo|sticker|vehicle/i, Truck],
  [/logo|identity/i, PenTool],
  [/file check|print-ready/i, FileCheck2],
  [/business card/i, IdCard],
  [/letterhead|envelope/i, Mail],
  [/brochure|menu|catalogue|booklet|report/i, BookOpen],
  [/packag|label|boxes/i, Package],
  [/same-day/i, Clock],
  [/flyer|postcard|certificate|invitation|document|photocopy/i, FileText],
  [/installation|application/i, Wrench],
  [/shop front|sign/i, Signpost],
  [/banner|window|wall|backdrop|stage|booth|d[eé]cor/i, Frame],
  [/holder|stand|display/i, Presentation],
  [/award|plaque|plate|engrave/i, Award],
  [/t-shirt|uniform|team|fabric/i, Shirt],
  [/cap|tote|bag/i, ShoppingBag],
  [/pen|mug|diar|gift|seasonal|badge|lanyard/i, Gift],
  [/bulk|pricing/i, Layers],
]

export function featureIcon(text: string): LucideIcon {
  return iconRules.find(([re]) => re.test(text))?.[1] ?? Sparkles
}
