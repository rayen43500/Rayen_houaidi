import { Link } from 'react-router-dom'
import BackButton from '../components/BackButton'
import { HOME } from '../config/site'

const NotFound = () => (
  <section className="wrap flex min-h-[60vh] flex-col items-start justify-center py-16">
    <h1 className="section-title">Cette page n’existe pas</h1>
    <p className="mt-4">L’adresse est peut-être incorrecte, ou la page a été déplacée.</p>
    <div className="mt-8 flex flex-wrap gap-3">
      <BackButton />
      <Link to={HOME} className="btn btn-solid">Voir le portfolio</Link>
    </div>
  </section>
)

export default NotFound
