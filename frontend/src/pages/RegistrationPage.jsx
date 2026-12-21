import AuthLayout from '../components/auth/AuthLayout'
import AuthHeader from '../components/auth/AuthHeader'
import FormInput from '../components/auth/FormInput'
import AuthLink from '../components/auth/AuthLink'
import { useForm } from "react-hook-form"
import { useNavigate } from 'react-router-dom'

function RegistrationPage() {
  const navigate = useNavigate()

  const{register,
    handleSubmit,
    setError,
    clearErrors,
    formState:{errors}
  } = useForm();

  const loginField = register('login', {
    required: 'Enter Name',
    minLength: {
      value: 2,
      message: 'Name must contain at least 2 characters',
    },
    maxLength: {
      value: 80,
      message: 'Name must contain at most 80 characters',
    },
  })
  const emailField = register('email',{
    required:'Enter Email',
    pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Enter Correct Email',
  },
  })
  const passwordField = register('password', {
    required:'Enter Password'
  })


  const onSubmit =(data)=>{
    console.log(data);
    const {login, email, password} = data
    clearErrors() 
    const sendData = {
      login,
      email:email.toLowerCase(),
      password
    } 
    
    fetch('/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include', 
      body: JSON.stringify(sendData),})
      .then((res) =>{
        return res.json().then((data)=>{
          if(!res.ok){
            throw new Error(data?.error || 'Registration failed')  
          }
        })
      })
      .then((data)=>{
        console.log(data);
        navigate('/users')
      })
      .catch((err)=>{
        const message = err.message || 'Registration failed';
        if (message.toLowerCase().includes('email')) {
          setError('email', { type: 'server', message })
        } else {
          setError('root.server', { type: 'server', message })
        }
        })
  }
  return (
    <AuthLayout>
      <AuthHeader
        title="Регистрация"
        description="Создайте аккаунт, чтобы начать работу."
      />

      <form className="mt-7 grid gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormInput
          id="register-login"
          label="Имя"
          name={loginField.name}
          type="text"
          placeholder="Введите имя"
          autoComplete="login"
          onChange={loginField.onChange}
          onBlur={loginField.onBlur}
          inputRef={loginField.ref}
          error={errors.login?.message}
        />
        <FormInput
          id="register-email"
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
          id="register-password"
          label="Пароль"
          name={passwordField.name}
          type="password"
          placeholder="Придумайте пароль"
          autoComplete="new-password"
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
          Создать аккаунт
        </button>
      </form>

      <AuthLink text="Уже есть аккаунт?" linkText="Войти" to="/login" />
    </AuthLayout>
  )
}

export default RegistrationPage
