import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { AlertCircle, ArrowRight, Loader2, Send } from 'lucide-react'
import { z } from 'zod'
import { Field, Input, Textarea } from '@/components/ui/field'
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

const control =
  'rounded-lg border-[#e2d8c9] bg-[#fffdfa] transition-colors duration-200 focus:border-[#101a31] focus:ring-2 focus:ring-[#c4a46c]/50'

export function MessageForm() {
  const [status, setStatus] = useState<'idle' | 'ok' | 'fail'>('idle')
  const [failure, setFailure] = useState('')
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
      setStatus('ok')
      reset() // only after the server confirmed
    },
    onError: (err) => {
      setFailure(err.message)
      setStatus('fail') // entered values stay in the form
    },
  })

  return (
    <form
      onSubmit={handleSubmit((v) => {
        if (send.isPending) return
        setStatus('idle')
        send.mutate(v)
      })}
      className="flex h-full flex-col gap-5 rounded-2xl border border-[#e2d8c9] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(16,26,49,.3)] md:p-8"
      noValidate
      aria-busy={send.isPending}
    >
      <div>
        <h2 className="text-2xl font-extrabold text-[#101a31] md:text-3xl">Send us a message</h2>
        <span aria-hidden className="mt-3 block h-1 w-10 rounded-full bg-[#c4a46c]" />
        <p className="mt-3 text-sm text-[#68635d]">
          Leave your details and we will reply, usually the same day.
        </p>
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status === 'ok' && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-[#23875C]/30 bg-[#EAF6EF] p-4 text-[#101a31]"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#23875C]">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
                <path
                  className="ct-tick"
                  d="M5 12.5l4.5 4.5L19 7.5"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <p className="text-sm">
              <strong className="block">Message sent</strong>
              Thank you. We have received your message and will get back to you soon.
            </p>
          </div>
        )}
        {status === 'fail' && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-[#101a31]"
          >
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" />
            <p className="text-sm">
              <strong className="block">We could not send your message</strong>
              {failure || 'Something went wrong.'} Your details are still here, so please try again.
            </p>
          </div>
        )}
      </div>

      <Field label="Your name" htmlFor="c-name" error={errors.name?.message} required>
        <Input id="c-name" autoComplete="name" className={control} {...register('name')} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" htmlFor="c-phone" error={errors.phone?.message}>
          <Input
            id="c-phone"
            type="tel"
            autoComplete="tel"
            className={control}
            {...register('phone')}
          />
        </Field>
        <Field label="Email" htmlFor="c-email" error={errors.email?.message}>
          <Input
            id="c-email"
            type="email"
            autoComplete="email"
            className={control}
            {...register('email')}
          />
        </Field>
      </div>
      <Field
        label="Message"
        htmlFor="c-message"
        error={errors.message?.message}
        required
        className="flex-1"
      >
        <Textarea id="c-message" className={`${control} min-h-36`} {...register('message')} />
      </Field>
      <button
        type="submit"
        disabled={send.isPending}
        className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#c4a46c] px-8 text-base font-semibold text-[#101a31] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_-8px_rgba(196,164,108,.7)] focus-visible:ring-2 focus-visible:ring-[#101a31] focus-visible:ring-offset-2 focus-visible:outline-none disabled:translate-y-0 disabled:opacity-80 disabled:shadow-none sm:w-fit"
      >
        {send.isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="size-4" /> Send message
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  )
}
