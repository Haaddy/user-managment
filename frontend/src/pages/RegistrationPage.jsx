import AuthLayout from '../components/auth/AuthLayout'
import AuthHeader from '../components/auth/AuthHeader'
import FormInput from '../components/auth/FormInput'
import AuthLink from '../components/auth/AuthLink'
import { useForm } from "react-hook-form"

function RegistrationPage() {

  const{register,
    handleSubmit,
    formState:{errors}
  } = useForm();

  const nameField = register('name', {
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
    
  }
  return (
    <AuthLayout>
      <AuthHeader
        title="Регистрация"
        description="Создайте аккаунт, чтобы начать работу."
      />

      <form className="mt-7 grid gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormInput
          id="register-name"
          label="Имя"
          name={nameField.name}
          type="text"
          placeholder="Введите имя"
          autoComplete="name"
          onChange={nameField.onChange}
          onBlur={nameField.onBlur}
          inputRef={nameField.ref}
          error={errors.name?.message}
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
