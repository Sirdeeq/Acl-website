export function getApiBaseUrl(): string | null {
  const baseUrl = import.meta.env.VITE_API_BASE_URL
  if (typeof baseUrl !== 'string' || baseUrl.trim().length === 0) {
    return 'http://localhost:8080/api/v1'
  }
  return baseUrl.replace(/\/+$/, '')
}

export function getHealthUrl(): string {
  const base = getApiBaseUrl() || 'http://localhost:8080/api/v1'
  if (/\/api\/v1$/i.test(base)) return `${base}/health`
  return `${base}/api/v1/health`
}

export function healthTimeoutMs(): number {
  const raw = Number(import.meta.env.VITE_HEALTH_CHECK_TIMEOUT_MS)
  return Number.isFinite(raw) && raw >= 1000 ? raw : 10_000
}

export function warmupWindowMs(): number {
  const raw = Number(import.meta.env.VITE_SERVER_WARMUP_TIMEOUT_MS)
  return Number.isFinite(raw) && raw >= 5000 ? raw : 120_000
}
