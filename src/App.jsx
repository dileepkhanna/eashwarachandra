import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import LayoutProject from './pages/LayoutProject.jsx';
import Apartment from './pages/Apartment.jsx';
import Construction from './pages/Construction.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Legal from './pages/Legal.jsx';
import { PROJECTS } from './data.js';

function ProjectRoute() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return <Navigate to="/projects" replace />;
  return project.type === 'apartment' ? <Apartment /> : <LayoutProject key={slug} project={project} />;
}

function NotFound() {
  return (
    <section className="sec" style={{ paddingTop: 180, textAlign: 'center' }}>
      <div className="wrap">
        <h1 style={{ fontSize: '5rem' }}>404</h1>
        <p className="lead" style={{ margin: '12px auto 28px' }}>This page does not exist.</p>
        <Link className="btn btn-blue" to="/">Back to home</Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectRoute />} />
        <Route path="construction" element={<Construction />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="legal" element={<Legal />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
