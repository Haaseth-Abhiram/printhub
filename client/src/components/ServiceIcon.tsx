import {
  Gem,
  Gift,
  Layers,
  Palette,
  PartyPopper,
  Printer,
  Shirt,
  Signpost,
  Trees,
  Truck,
  type LucideProps,
} from 'lucide-react'

const icons = {
  palette: Palette,
  layers: Layers,
  printer: Printer,
  signpost: Signpost,
  gem: Gem,
  trees: Trees,
  shirt: Shirt,
  truck: Truck,
  gift: Gift,
  'party-popper': PartyPopper,
}

export function ServiceIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = icons[name as keyof typeof icons] ?? Printer
  return <Icon {...props} />
}
