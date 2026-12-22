// "/v1/" and "/v1" are the same page.
export const normalizePath = (p) => p.replace(/\/+$/, '') || '/'
