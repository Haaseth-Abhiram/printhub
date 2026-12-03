import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Navigate, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { Field, Input } from '@/components/ui/field'
import { useAdminLogin, useAdminSession } from '@/hooks/use-admin'

const schema = z.object({
  email: z.email('Enter a valid email'),
  password: z.string().min(1, 'Enter your password'),
})
type FormValues = z.infer<typeof schema>

export default function AdminLoginPage() {
  const session = useAdminSession()
  const login = useAdminLogin()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  if (session.data) return <Navigate to="/admin" replace />

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink p-4">
      <form
        onSubmit={handleSubmit((v) =>
          login.mutate(v, { onSuccess: () => navigate('/admin', { replace: true }) }),
        )}
        className="w-full max-w-sm space-y-5 rounded-lg bg-paper p-8"
        noValidate
      >
        <div className="flex flex-col items-center gap-3 rounded-md bg-ink py-5">
          <Logo className="h-16" />
          <span className="text-xs tracking-widest text-paper/60 uppercase">Staff area</span>
        </div>
        <Field label="Email" htmlFor="a-email" error={errors.email?.message}>
          <Input id="a-email" type="email" autoComplete="username" {...register('email')} />
        </Field>
        <Field label="Password" htmlFor="a-password" error={errors.password?.message}>
          <Input
            id="a-password"
            type="password"
            autoComplete="current-password"
            {...register('password')}
          />
        </Field>
        {login.error && <p className="text-sm text-destructive">{login.error.message}</p>}
        <Button type="submit" variant="dark" className="w-full" disabled={login.isPending}>
          {login.isPending ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
    </div>
  )
}
