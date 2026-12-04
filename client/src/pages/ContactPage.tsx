import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { toast } from 'sonner'
import { z } from 'zod'
import { InstagramIcon } from '@/components/InstagramIcon'
import { Reveal } from '@/components/Reveal'
import { PageHero } from '@/components/sections'
import { Button } from '@/components/ui/button'
import { Field, Input, Textarea } from '@/components/ui/field'
import { business, whatsappHref } from '@/content/business'
import { images } from '@/content/images'
import { api } from '@/lib/api'

const schema = z
  .object({
    name: z.string().trim().min(2, 'Please enter your name'),
    phone: z.string().trim(),
    email: z.union([z.literal(''), z.email('Enter a valid email')]),
    message: z.string().trim().min(5, 'Please write a message'),
  })
  .refine((v) => v.phone || v.email, { message: 'Give a phone number or email', path: ['phone'] })
type FormValues = z.infer<typeof schema>

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', phone: '', email: '', message: '' },
  })

  const send = useMutation({
    mutationFn: (values: FormValues) =>
      api('/contact', { method: 'POST', body: JSON.stringify(values) }),
    onSuccess: () => {
      toast.success('Message sent. We will get back to you soon.')
      reset()
    },
    onError: (err) => toast.error(err.message),
  })

  const whatsapp = whatsappHref()

  const quick = [
    { icon: Phone, label: 'Call us', value: business.phoneDisplay, href: business.phoneHref },
    whatsapp
      ? { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: whatsapp }
      : business.email
        ? { icon: Mail, label: 'Email', value: business.email, href: `mailto:${business.email}` }
        : { icon: MapPin, label: 'Visit', value: 'Al Danah, Abu Dhabi', href: business.mapLink },
    { icon: Clock, label: 'Open', value: business.hours },
    business.instagram
      ? {
          icon: InstagramIcon,
          label: 'Instagram',
          value: '@printhubprintingservices',
          href: business.instagram,
        }
      : { icon: MapPin, label: 'Visit', value: business.addressLines[0], href: business.mapLink },
  ] as { icon: typeof Phone; label: string; value: string; href?: string }[]

  return (
    <>
      <PageHero
        image={images.contactHero}
        eyebrow="Contact us"
        title="Let's bring your ideas to life"
      >
        Questions, a custom quote or a project to discuss? Call, visit or send us a message.
      </PageHero>

      <section className="relative z-10 -mt-16 md:-mt-20">
        <div className="container-page">
          <ul className="grid grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
            {quick.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ink text-brand transition duration-300 group-hover:bg-brand group-hover:text-ink">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs tracking-widest text-muted-foreground uppercase">
                      {label}
                    </span>
                    <span className="block font-semibold">{value}</span>
                  </span>
                </>
              )
              const cls = 'group flex items-center gap-4 px-6 py-6 transition hover:bg-paper'
              return (
                <li key={label + value}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className={cls}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <form
              onSubmit={handleSubmit((v) => send.mutate(v))}
              className="space-y-5 rounded-2xl border bg-white p-6 shadow-xl md:p-10"
              noValidate
            >
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-brand-deep uppercase">
                  Get in touch
                </p>
                <h2 className="text-2xl font-bold md:text-3xl">Send us a message</h2>
                <span aria-hidden className="mt-4 block h-[3px] w-12 rounded-full bg-brand" />
                <p className="mt-4 text-sm text-muted-foreground">
                  Leave your details and we will reply, usually the same day.
                </p>
              </div>
              <Field label="Your name" htmlFor="c-name" error={errors.name?.message} required>
                <Input id="c-name" autoComplete="name" {...register('name')} />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Phone" htmlFor="c-phone" error={errors.phone?.message}>
                  <Input id="c-phone" type="tel" autoComplete="tel" {...register('phone')} />
                </Field>
                <Field label="Email" htmlFor="c-email" error={errors.email?.message}>
                  <Input id="c-email" type="email" autoComplete="email" {...register('email')} />
                </Field>
              </div>
              <Field label="Message" htmlFor="c-message" error={errors.message?.message} required>
                <Textarea id="c-message" {...register('message')} />
              </Field>
              <Button
                type="submit"
                variant="dark"
                size="lg"
                disabled={send.isPending}
                className="rounded-full px-9"
              >
                <Send className="size-4 text-brand" />{' '}
                {send.isPending ? 'Sending…' : 'Send message'}
              </Button>
            </form>
          </Reveal>

          <Reveal delay={120} className="overflow-hidden rounded-2xl bg-ink text-paper shadow-xl">
            <div className="p-6 md:p-8">
              <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-brand uppercase">
                Visit our shop
              </p>
              <h2 className="text-2xl font-bold">{business.legalName}</h2>
              <p className="mt-4 flex gap-3 text-paper/85">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand" />
                {business.addressLines.join(', ')}
              </p>
              <p className="mt-3 flex gap-3 text-paper/85">
                <Clock className="mt-0.5 size-5 shrink-0 text-brand" />
                {business.hours}
              </p>
              <a
                href={business.mapLink}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
              >
                Get directions <ArrowUpRight className="size-4" />
              </a>
            </div>
            <iframe
              title="Print Hub location map"
              src={business.mapEmbed}
              className="h-80 w-full border-t border-white/10"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}
