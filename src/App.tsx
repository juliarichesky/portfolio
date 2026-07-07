import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import {
  CertificatesPage,
  HomePage,
  ProjectPage,
  ProjectsPage,
  ResumePage,
} from '@/pages'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projetos" element={<ProjectsPage />} />
          <Route path="/projetos/:id" element={<ProjectPage />} />
          <Route path="/certificados" element={<CertificatesPage />} />
          <Route path="/curriculo" element={<ResumePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
