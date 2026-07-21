import { Suspense } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { Layout } from "./components/Layout"
import { createRemoteComponent } from "./remoteRegistry"

const ProfilePage = createRemoteComponent("profile", "ProfilePage")
const AboutPage = createRemoteComponent("profile", "AboutPage")
const CaseStudiesPage = createRemoteComponent("caseStudies", "CaseStudiesPage")
const CaseStudyDetail = createRemoteComponent("caseStudies", "CaseStudyDetail")
const BlogListPage = createRemoteComponent("blog", "BlogListPage")
const BlogPostPage = createRemoteComponent("blog", "BlogPostPage")

// Full-page loading fallback — centered spinner placeholder
function PageLoader() {
  return <div style={{ padding: "4rem", textAlign: "center" }}>Loading…</div>
}

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<ProfilePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<CaseStudiesPage />} />
            <Route path="/projects/:slug" element={<CaseStudyDetail />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            {/* /how-its-built redirects to the blog post with that slug */}
            <Route path="/how-its-built" element={<Navigate to="/blog/how-its-built" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  )
}
