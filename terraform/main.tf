# Minosense portfolio — Cloudflare Workers infrastructure
#
# This repo is public. DNS zone and records are managed in the private infrastructure repo.
# Workers themselves are deployed via per-app GitHub Actions workflows using wrangler deploy.
# wrangler.jsonc files in each app/router directory define the Worker configuration:
#   - apps/host/wrangler.jsonc    — Host shell Worker (SPA fallback)
#   - apps/profile/wrangler.jsonc — Profile remote Worker
#   - apps/caseStudies/wrangler.jsonc — Case Studies remote Worker
#   - apps/blog/wrangler.jsonc    — Blog remote Worker
#   - router/wrangler.jsonc       — Router Worker (service bindings + custom domain)
#
# This Terraform module is used for resources that sit above the per-Worker level:
# currently the S3 state backend. Extend here if future needs arise (e.g. KV namespaces,
# Durable Objects, or secrets that need to be provisioned once and referenced by name).
#
# Prerequisites:
#   1. Create a Cloudflare account (free plan) at https://dash.cloudflare.com
#   2. Set environment variables before running terraform apply:
#      export TF_VAR_cloudflare_api_token=...
#      export TF_VAR_cloudflare_account_id=...
#   3. Deploy Workers via GitHub Actions (CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID repo secrets)

terraform {
  required_version = ">= 1.5"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.0"
    }
  }

  backend "s3" {
    bucket = "cai-tfstate"
    key    = "minosense/terraform.tfstate"
    region = "ap-northeast-1"
  }
}

provider "cloudflare" {
  api_token = var.cloudflare_api_token
}

variable "cloudflare_api_token" {
  description = "Cloudflare API token with Workers:Edit and Account:Read permissions"
  type        = string
  sensitive   = true
}

variable "cloudflare_account_id" {
  description = "Cloudflare account ID (from dashboard sidebar)"
  type        = string
}
