output "worker_names" {
  description = "Cloudflare Worker names deployed by GitHub Actions"
  value = {
    router      = "minosense-router"
    host        = "minosense-host"
    profile     = "minosense-profile"
    caseStudies = "minosense-case-studies"
    blog        = "minosense-blog"
  }
}
