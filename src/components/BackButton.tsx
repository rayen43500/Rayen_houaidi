import type { MouseEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import { HOME } from '../config/site'

/** Revient à la page précédente du site, ou à la liste des projets si le visiteur arrive de l'extérieur. */
const BackButton = ({ className = '' }: { className?: string }) => {
  const navigate = useNavigate()

  const goBack = (event: MouseEvent) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    // idx : position dans l'historique du site, tenue par React Router
    if (!(window.history.state?.idx > 0)) return
    event.preventDefault()
    navigate(-1)
  }

  return (
    <Link to={`${HOME}#projets`} onClick={goBack} className={`btn btn-line gap-2 ${className}`}>
      <ArrowLeftIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
      Retour
    </Link>
  )
}

export default BackButton
