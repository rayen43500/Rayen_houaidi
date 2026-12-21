import { Link } from 'react-router-dom'
import { HOME } from '../config/site'

const NotFound = () => (
  <section className="wrap flex min-h-[60vh] flex-col items-start justify-center py-16">
    <h1 className="section-title">Cette page n’existe pas</h1>
    <p className="mt-4">L’adresse est peut-être incorrecte, ou la page a été déplacée.</p>
    <Link to={HOME} className="btn btn-solid mt-8">Voir le portfolio</Link>
  </section>
)

export default NotFound
