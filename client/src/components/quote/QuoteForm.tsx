import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { AlertCircle, ArrowRight, Check, Loader2 } from 'lucide-react'
import { z } from 'zod'
import { CustomSelect } from '@/components/quote/CustomSelect'
import { DatePicker } from '@/components/quote/DatePicker'
import { SuccessDialog } from '@/components/quote/SuccessDialog'
import { UploadZone } from '@/components/quote/UploadZone'
import { Field, Input, Textarea } from '@/components/ui/field'
import { useServices } from '@/hooks/use-services'
import { api, ApiError } from '@/lib/api'
import { cn } from '@/lib/utils'

// Unchanged rules from the previous form.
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

const control =
  'h-11 rounded-lg border-[#e2d8c9] bg-white transition-colors duration-200 focus:border-[#101a31] focus:ring-2 focus:ring-[#c4a46c]/50'

/** Numbered section badge on the vertical rail. State comes from the real form values. */
function Badge({ n, done, active }: { n: number; done: boolean; active: boolean }) {
  return (
    <span
      className={cn(
        'relative z-[1] flex size-10 shrink-0 items-center justify-center rounded-full text-base font-bold transition-colors duration-300',
        done
          ? 'bg-[#23875C] text-white'
          : active
            ? 'bg-[#c4a46c] text-[#101a31]'
            : 'bg-[#101a31] text-[#c4a46c]',
      )}
    >
      {active && !done && (
        <span aria-hidden className="sv-pulse absolute inset-0 rounded-full bg-[#c4a46c]/50" />
      )}
      {done ? <Check className="size-5" strokeWidth={3} /> : n}
    </span>
  )
}

function Section({
  n,
  title,
  text,
  done,
  active,
  last,
  onFocus,
  children,
}: {
  n: number
  title: string
  text: string
  done: boolean
  active: boolean
  last?: boolean
  onFocus: () => void
  children: React.ReactNode
}) {
  return (
    <section
      aria-labelledby={`q-s${n}`}
      onFocusCapture={onFocus}
      className={cn('relative pl-14 md:pl-16', !last && 'pb-9')}
    >
      <div className="absolute top-0 left-0">
        <Badge n={n} done={done} active={active} />
      </div>
      {!last && (
        // grey connector to the next badge; fills yellow once this section is valid
        <span aria-hidden className="absolute top-10 bottom-0 left-[19px] w-0.5 bg-[#e2d8c9]">
          <span
            className="absolute inset-0 origin-top bg-[#c4a46c] transition-transform duration-500 ease-out"
            style={{ transform: `scaleY(${done ? 1 : 0})` }}
          />
        </span>
      )}
      <div className="flex min-h-10 flex-col justify-center">
        <h2 id={`q-s${n}`} className="text-lg font-extrabold text-[#101a31]">
          {title}
        </h2>
        <p className="text-sm text-[#68635d]">{text}</p>
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2">{children}</div>
    </section>
  )
}

export function QuoteForm() {
  const [params] = useSearchParams()
  const { data: services } = useServices()
  const [files, setFiles] = useState<File[]>([])
  const [reference, setReference] = useState<string | null>(null)
  const [active, setActive] = useState(0)

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    control: formControl,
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

  const v = useWatch({ control: formControl }) as FormValues
  const done = useMemo(
    () => [
      schema.pick({ name: true, phone: true, email: true }).safeParse(v).success,
      schema.pick({ details: true }).safeParse(v).success,
      files.length > 0, // optional section: ticked once files are attached, never required
    ],
    [v, files.length],
  )

  const submit = useMutation({
    mutationFn: (values: FormValues) => {
      const body = new FormData()
      Object.entries(values).forEach(([k, val]) => body.append(k, val))
      files.forEach((f) => body.append('files', f))
      return api<{ reference: string }>('/quotes', { method: 'POST', body })
    },
    onSuccess: ({ reference }) => {
      setReference(reference)
      reset()
      setFiles([])
    },
    onError: (err) => {
      if (err instanceof ApiError && err.fields) {
        Object.entries(err.fields).forEach(([k, msgs]) =>
          setError(k as keyof FormValues, { message: msgs[0] }),
        )
      }
    },
  })

  const serviceOptions = [
    { value: '', label: 'Not sure / other' },
    ...(services?.map((s) => ({ value: s.slug, label: s.name })) ?? []),
  ]

  return (
    <>
      <form
        onSubmit={handleSubmit((vals) => {
          if (!submit.isPending) submit.mutate(vals)
        })}
        noValidate
        aria-busy={submit.isPending}
        className="rounded-[14px] border border-[#e2d8c9] bg-white p-5 shadow-[0_10px_30px_-18px_rgba(16,26,49,.3)] sm:p-8"
      >
        <Section
          n={1}
          title="Your details"
          text="So we know who to reply to."
          done={done[0]!}
          active={active === 0}
          onFocus={() => setActive(0)}
        >
          <Field label="Your name" htmlFor="name" error={errors.name?.message} required>
            <Input id="name" autoComplete="name" className={control} {...register('name')} />
          </Field>
          <Field label="Phone / WhatsApp" htmlFor="phone" error={errors.phone?.message} required>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="05X XXX XXXX"
              className={control}
              {...register('phone')}
            />
          </Field>
          <Field label="Email" htmlFor="email" error={errors.email?.message}>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              className={control}
              {...register('email')}
            />
          </Field>
          <Field label="Company" htmlFor="company">
            <Input
              id="company"
              autoComplete="organization"
              className={control}
              {...register('company')}
            />
          </Field>
        </Section>

        <Section
          n={2}
          title="Your job"
          text="The more we know, the more accurate the price."
          done={done[1]!}
          active={active === 1}
          onFocus={() => setActive(1)}
        >
          <Field label="Service" htmlFor="service" className="md:col-span-2">
            <CustomSelect
              id="service"
              value={v.service}
              onChange={(s) => setValue('service', s, { shouldDirty: true })}
              options={serviceOptions}
            />
          </Field>
          <Field label="Quantity" htmlFor="quantity" hint="e.g. 500 cards, 2 banners">
            <Input id="quantity" className={control} {...register('quantity')} />
          </Field>
          <Field label="Size" htmlFor="size" hint="e.g. A4, 85×55 mm, 2×1 m">
            <Input id="size" className={control} {...register('size')} />
          </Field>
          <Field
            label="Needed by"
            htmlFor="deadline"
            className="md:col-span-2 md:max-w-[calc(50%-0.625rem)]"
          >
            <DatePicker
              id="deadline"
              value={v.deadline}
              onChange={(d) => setValue('deadline', d, { shouldDirty: true })}
            />
          </Field>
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
              className={`${control} h-auto min-h-32`}
              {...register('details')}
            />
          </Field>
        </Section>

        <Section
          n={3}
          title="Artwork"
          text="Optional. Attach your files if you have them."
          done={done[2]!}
          active={active === 2}
          last
          onFocus={() => setActive(2)}
        >
          <div className="md:col-span-2">
            <UploadZone files={files} onChange={setFiles} />
          </div>
        </Section>

        {submit.isError && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-[#101a31]"
          >
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" />
            <p>
              <strong className="block">We could not send your request</strong>
              {submit.error.message} Your details and files are still here, so please try again.
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={submit.isPending}
          className="group mt-6 inline-flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#c4a46c] py-3.5 text-base font-bold text-[#101a31] transition-all duration-200 hover:bg-[#a98648] hover:shadow-[0_10px_26px_-8px_rgba(196,164,108,.7)] focus-visible:ring-2 focus-visible:ring-[#101a31] focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-80 disabled:shadow-none"
        >
          {submit.isPending ? (
            <>
              <Loader2 className="size-5 animate-spin" /> Sending request...
            </>
          ) : (
            <>
              Send quote request
              <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
            </>
          )}
        </button>
      </form>
      {reference && <SuccessDialog reference={reference} onClose={() => setReference(null)} />}
    </>
  )
}
