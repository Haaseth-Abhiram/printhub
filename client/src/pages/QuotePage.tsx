import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle2, Paperclip, X } from 'lucide-react'
import { toast } from 'sonner'
import { z } from 'zod'
import { PageHero } from '@/components/sections'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/button-variants'
import { Field, Input, Select, Textarea } from '@/components/ui/field'
import { business } from '@/content/business'
import { images } from '@/content/images'
import { useServices } from '@/hooks/use-services'
import { api, ApiError } from '@/lib/api'

const MAX_FILES = 5
const MAX_SIZE = 25 * 1024 * 1024
const ACCEPT = '.pdf,.ai,.eps,.psd,.svg,.png,.jpg,.jpeg,.tif,.tiff,.cdr,.zip,.docx'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  phone: z.string().trim().min(7, 'Please enter a phone number'),
  email: z.union([z.literal(''), z.email('Enter a valid email')]),
  company: z.string().trim(),
  service: z.string(),
  quantity: z.string().trim(),
  size: z.string().trim(),
  deadline: z.string(),
  details: z.string().trim().min(5, 'Tell us a little about the job'),
})
type FormValues = z.infer<typeof schema>

export default function QuotePage() {
  const [params] = useSearchParams()
  const { data: services } = useServices()
  const [files, setFiles] = useState<File[]>([])
  const [reference, setReference] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      company: '',
      quantity: '',
      size: '',
      deadline: '',
      details: '',
      service: params.get('service') ?? '',
    },
  })

  const submit = useMutation({
    mutationFn: (values: FormValues) => {
      const body = new FormData()
      Object.entries(values).forEach(([k, v]) => body.append(k, v))
      files.forEach((f) => body.append('files', f))
      return api<{ reference: string }>('/quotes', { method: 'POST', body })
    },
    onSuccess: ({ reference }) => {
      setReference(reference)
      reset()
      setFiles([])
      window.scrollTo(0, 0)
    },
    onError: (err) => {
      if (err instanceof ApiError && err.fields) {
        Object.entries(err.fields).forEach(([k, msgs]) =>
          setError(k as keyof FormValues, { message: msgs[0] }),
        )
      }
      toast.error(err.message)
    },
  })

  const addFiles = (list: FileList | null) => {
    if (!list) return
    const next = [...files]
    for (const f of Array.from(list)) {
      if (f.size > MAX_SIZE) toast.error(`${f.name} is over 25 MB`)
      else if (next.length >= MAX_FILES) toast.error(`Up to ${MAX_FILES} files`)
      else next.push(f)
    }
    setFiles(next)
  }

  if (reference) {
    return (
      <section className="container-page flex flex-col items-center py-32 text-center">
        <CheckCircle2 className="mb-6 size-16 text-brand-deep" />
        <h1 className="text-4xl font-semibold">Thank you! We have your request.</h1>
        <p className="mt-4 max-w-lg text-muted-foreground">
          Your reference is <strong className="text-ink">{reference}</strong>. Our team will contact
          you with a price shortly. For anything urgent, call {business.phoneDisplay}.
        </p>
        <div className="mt-8 flex gap-3">
          <Button variant="dark" onClick={() => setReference(null)}>
            Request another quote
          </Button>
          <Link to="/" className={buttonVariants({ variant: 'outline' })}>
            Back to home
          </Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <PageHero
        image={images.quoteHero}
        eyebrow="Request a quote"
        title="Tell us about your print job"
      >
        Fill in what you know; we will follow up on the rest. Attach your artwork if you have it.
      </PageHero>
      <section className="container-page py-16">
        <form
          onSubmit={handleSubmit((v) => submit.mutate(v))}
          className="mx-auto grid max-w-3xl gap-6 rounded-lg border bg-white p-6 md:grid-cols-2 md:p-10"
          noValidate
        >
          <Field label="Your name" htmlFor="name" error={errors.name?.message} required>
            <Input id="name" autoComplete="name" {...register('name')} />
          </Field>
          <Field label="Phone / WhatsApp" htmlFor="phone" error={errors.phone?.message} required>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="05X XXX XXXX"
              {...register('phone')}
            />
          </Field>
          <Field label="Email" htmlFor="email" error={errors.email?.message}>
            <Input id="email" type="email" autoComplete="email" {...register('email')} />
          </Field>
          <Field label="Company" htmlFor="company">
            <Input id="company" autoComplete="organization" {...register('company')} />
          </Field>
          <Field label="Service" htmlFor="service" className="md:col-span-2">
            <Select id="service" {...register('service')}>
              <option value="">Not sure / other</option>
              {services?.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Quantity" htmlFor="quantity" hint="e.g. 500 cards, 2 banners">
            <Input id="quantity" {...register('quantity')} />
          </Field>
          <Field label="Size" htmlFor="size" hint="e.g. A4, 85×55 mm, 2×1 m">
            <Input id="size" {...register('size')} />
          </Field>
          <Field label="Needed by" htmlFor="deadline">
            <Input
              id="deadline"
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              {...register('deadline')}
            />
          </Field>
          <div />
          <Field
            label="Job details"
            htmlFor="details"
            error={errors.details?.message}
            required
            className="md:col-span-2"
          >
            <Textarea
              id="details"
              placeholder="Paper or material, single/double sided, finishing, delivery or pickup…"
              {...register('details')}
            />
          </Field>
          <div className="space-y-2 md:col-span-2">
            <span className="text-sm font-medium">Artwork files</span>
            <label
              htmlFor="files"
              className="flex cursor-pointer flex-col items-center justify-center gap-1 rounded-md border-2 border-dashed border-input p-6 text-center text-sm hover:border-brand"
            >
              <Paperclip className="size-5 text-brand-deep" />
              <span>Click to attach files</span>
              <span className="text-xs text-muted-foreground">
                PDF, AI, EPS, PSD, CDR, SVG, PNG, JPG, TIFF, ZIP: up to {MAX_FILES} files, 25 MB
                each
              </span>
            </label>
            <input
              id="files"
              type="file"
              multiple
              accept={ACCEPT}
              className="sr-only"
              onChange={(e) => {
                addFiles(e.target.files)
                e.target.value = ''
              }}
            />
            {files.length > 0 && (
              <ul className="space-y-1">
                {files.map((f, i) => (
                  <li
                    key={`${f.name}-${i}`}
                    className="flex items-center justify-between rounded bg-paper px-3 py-2 text-sm"
                  >
                    <span className="truncate">
                      {f.name}{' '}
                      <span className="text-muted-foreground">
                        ({(f.size / 1024 / 1024).toFixed(1)} MB)
                      </span>
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${f.name}`}
                      onClick={() => setFiles(files.filter((_, j) => j !== i))}
                    >
                      <X className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="md:col-span-2">
            <Button
              type="submit"
              variant="dark"
              size="lg"
              disabled={submit.isPending}
              className="w-full md:w-auto"
            >
              {submit.isPending ? 'Sending…' : 'Send quote request'}
            </Button>
          </div>
        </form>
      </section>
    </>
  )
}
