import { Link } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import AuthHeader from '../components/auth/AuthHeader'
import FormInput from '../components/auth/FormInput'
import AuthLink from '../components/auth/AuthLink'
import { useForm } from "react-hook-form"
function LoginPage() {
  const{register,
      handleSubmit,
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
