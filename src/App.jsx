import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { site } from './data/site'
import About from './pages/About'
import Clubs from './pages/Clubs'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
import Home1 from './pages/Home1'
import Home2 from './pages/Home2'
import Live from './pages/Live'
import News from './pages/News'
import NewsArticle from './pages/NewsArticle'
import NotFound from './pages/NotFound'
import Organizations from './pages/Organizations'
import Partners from './pages/Partners'
import PeoplePage from './pages/PeoplePage'
import Players from './pages/Players'
import Register from './pages/Register'
import Results from './pages/Results'
import Teams from './pages/Teams'
import TournamentDetail from './pages/TournamentDetail'
import Tournaments from './pages/Tournaments'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={site.homepage === 'home2' ? <Home2 /> : <Home1 />} />
        <Route path="home-1" element={<Home1 />} />
        <Route path="home-2" element={<Home2 />} />
        <Route path="about" element={<About />} />
        <Route path="live" element={<Live />} />
        <Route path="tournaments" element={<Tournaments />} />
        <Route path="tournaments/:slug" element={<TournamentDetail />} />
        <Route path="results" element={<Results />} />
        <Route path="players" element={<Players />} />
        <Route path="organizations" element={<Organizations />} />
        <Route path="clubs" element={<Clubs />} />
        <Route path="teams" element={<Teams />} />
        <Route path="organizers" element={<PeoplePage page="organizers" />} />
        <Route path="referees" element={<PeoplePage page="referees" />} />
        <Route path="coaches" element={<PeoplePage page="coaches" />} />
        <Route path="commentators" element={<PeoplePage page="commentators" />} />
        <Route path="partners" element={<Partners />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="news" element={<News />} />
        <Route path="news/:slug" element={<NewsArticle />} />
        <Route path="register" element={<Register />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
