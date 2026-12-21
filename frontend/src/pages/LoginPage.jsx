import { Link } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import AuthHeader from '../components/auth/AuthHeader'
import FormInput from '../components/auth/FormInput'
import AuthLink from '../components/auth/AuthLink'
import { useForm } from "react-hook-form"
import { useNavigate } from 'react-router-dom'
function LoginPage() {
  const navigate = useNavigate()
  const{register,
      handleSubmit,
      setError,
      clearErrors,
      formState:{errors}
    } = useForm();

    const emailField = register('email',{
      required:'Enter Email',
      pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Enter Correct Email',
    }});

    const passwordField = register('password', {
    required:'Enter Password'
    })

    const onSubmit =(data)=>{
      console.log(data);
      const {email, password} = data;
      clearErrors()
      fetch('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: email.toLowerCase(), password }),
      })
      .then((res)=>{
         return res.json().then((data)=>{
          if(!res.ok){
            throw new Error(data?.error || 'Registration failed')
          }
          return data
        })
        
      })
      .then((data)=>{
        console.log(data);
        navigate('/users')
      })
      .catch((err) => {
        setError('root.server', {
          type: 'server',
          message: err.message || 'Login failed',
        })
      })
      
    }


  return (
    <AuthLayout>
      <AuthHeader
        title="Вход в аккаунт"
        description="Введите данные для входа в свой аккаунт."
      />

      <form className="mt-7 grid gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormInput
          id="login-email"
          label="Электронная почта"
          name={emailField.name}
          type="email"
          placeholder="name@company.com"
          autoComplete="email"
          onChange={emailField.onChange}
          onBlur={emailField.onBlur}
          inputRef={emailField.ref}
          error={errors.email?.message}
        />
        <FormInput
          id="login-password"
          label="Пароль"
          name={passwordField.name}
          type="password"
          placeholder="Введите пароль"
          autoComplete="current-password"
          onChange={passwordField.onChange}
          onBlur={passwordField.onBlur}
          inputRef={passwordField.ref}
          error={errors.password?.message}
        />
        {errors.root?.server?.message && (
          <p role="alert"
            className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {errors.root.server.message}
          </p>
        )}
        <button
          type="submit"
          className="mt-1 h-12 w-full cursor-pointer rounded-lg bg-blue-700 px-4 text-base font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900"
        >
          Войти
        </button>
      </form>

      <AuthLink text="Нет аккаунта?" linkText="Зарегистрироваться" to="/register" />

      <div className="mt-4 text-center text-sm">
        <Link to="/users" className="font-medium text-blue-700! hover:underline">
          Список пользователей
        </Link>
      </div>
    </AuthLayout>
  )
}

export default LoginPage
