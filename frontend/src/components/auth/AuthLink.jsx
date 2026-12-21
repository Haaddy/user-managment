import { Link } from 'react-router-dom'

function AuthLink(props) {
  const { text, linkText, to } = props

  return (
    <div className="mt-7 border-t border-slate-200 pt-5 text-center text-sm text-slate-600">
      {text}{' '}
      <Link to={to} className="font-semibold text-blue-700! hover:underline">
        {linkText}
      </Link>
    </div>
  )
}

export default AuthLink
