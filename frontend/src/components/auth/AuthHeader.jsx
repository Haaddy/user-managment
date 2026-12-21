function AuthHeader(props) {
  const { title, description } = props

  return (
    <div className="grid gap-2">
      <h1 className="text-3xl! font-semibold! leading-tight! tracking-tight! text-slate-900">
        {title}
      </h1>
      <p className="text-sm leading-6 text-slate-600">{description}</p>
    </div>
  )
}

export default AuthHeader
