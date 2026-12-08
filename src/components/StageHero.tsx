import { Link } from 'react-router-dom'
import Icon from './Icon'
import SearchBar from './SearchBar'
import { img } from '../data/listings'
import { useStore } from '../lib/store'
import { money } from '../lib/utils'
import { BRAND } from '../brand'

/**
 * Hero styled as a quiet sandstone room looking out on a desert.
 * A cut-out of one home floats above a stone plinth, with smoky glass
 * controls around it (tabs on top, a tool rail on the left, search at the bottom).
 */
export default function StageHero() {
  const { listings } = useStore()
  const home = listings.find((l) => l.id === 'mykonos-villa') ?? listings[0]

  return (
    <section className="container stage-wrap">
      <div className="stage">
        <div className="stage__sky" style={{ backgroundImage: `url(${img('1547234935-80c7145ec969', 2400)})` }} aria-hidden="true" />
        <div className="stage__haze" aria-hidden="true" />
        <div className="stage__glass" aria-hidden="true" />
        <div className="stage__ceiling" aria-hidden="true" />
        <div className="stage__wall" aria-hidden="true">
          <span className="stage__window" />
        </div>
        <div className="stage__floor" aria-hidden="true" />
        <div className="stage__dune" aria-hidden="true" />

        <nav className="stage__tabs smoke" aria-label="Browse">
          <Link to="/stays" className="is-on">
            <Icon name="home" size={15} /> Stays
          </Link>
          <Link to="/destinations">
            <Icon name="pin" size={15} /> Places
          </Link>
          <Link to="/host">
            <Icon name="key" size={15} /> Hosting
          </Link>
        </nav>

        <nav className="stage__rail smoke" aria-label="Shortcuts">
          <Link to="/stays" className="is-on" aria-label="Search stays">
            <Icon name="search" size={17} />
          </Link>
          <Link to="/wishlist" aria-label="Saved homes">
            <Icon name="heart" size={17} />
          </Link>
          <Link to="/trips" aria-label="Trips">
            <Icon name="calendar" size={17} />
          </Link>
          <Link to="/destinations" aria-label="Places">
            <Icon name="globe" size={17} />
          </Link>
        </nav>

        <div className="stage__piece">
          <img className="stage__house" src="/popout/house-stage.png" alt={home ? `${home.title}, ${home.city}` : ''} />
          <div className="stage__plinth" aria-hidden="true">
            <span className="stage__mark">{BRAND}</span>
          </div>
          {home && (
            <Link to={`/stays/${home.id}`} className="stage__tag smoke">
              <span className="stage__tag-plus">
                <Icon name="plus" size={14} />
              </span>
              <span>
                {home.title}
                <small>
                  {home.city} · {money(home.price)} / night
                </small>
              </span>
            </Link>
          )}
        </div>

        <h1 className="stage__title">
          Rare homes, <em>slept in first</em>
        </h1>

        <div className="stage__dock">
          <SearchBar />
        </div>
      </div>
    </section>
  )
}
