import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { toast } from 'sonner'
import { z } from 'zod'
import { InstagramIcon } from '@/components/InstagramIcon'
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
  const details = [
    {
      icon: MapPin,
      label: 'Address',
      value: business.addressLines.join(', '),
      href: business.mapLink,
    },
    { icon: Phone, label: 'Phone', value: business.phoneDisplay, href: business.phoneHref },
    whatsapp && { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: whatsapp },
    business.email && {
      icon: Mail,
      label: 'Email',
      value: business.email,
      href: `mailto:${business.email}`,
    },
    { icon: Clock, label: 'Opening hours', value: business.hours },
    business.instagram && {
      icon: InstagramIcon,
      label: 'Instagram',
      value: '@printhubprintingservices',
      href: business.instagram,
    },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href?: string }[]

  return (
    <>
      <PageHero
        image={images.contactHero}
        eyebrow="Contact us"
        title="Let's bring your ideas to life"
      >
        Questions, a custom quote or a project to discuss? Call, visit or send us a message.
      </PageHero>
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <ul className="space-y-4">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4 rounded-lg border bg-white p-5">
                <Icon className="mt-0.5 size-5 shrink-0 text-brand-deep" />
                <div>
                  <p className="text-xs tracking-wider text-muted-foreground uppercase">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="font-medium hover:text-brand-deep"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <iframe
            title="Print Hub location map"
            src={business.mapEmbed}
            className="h-72 w-full rounded-lg border"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <form
          onSubmit={handleSubmit((v) => send.mutate(v))}
          className="h-fit space-y-5 rounded-lg border bg-white p-6 md:p-10"
          noValidate
        >
          <h2 className="text-2xl font-semibold">Send us a message</h2>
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
          <Button type="submit" variant="dark" size="lg" disabled={send.isPending}>
            {send.isPending ? 'Sending…' : 'Send message'}
          </Button>
        </form>
      </section>
    </>
  )
}
