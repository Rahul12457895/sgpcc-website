import nextVitals from 'eslint-config-next/core-web-vitals'
const config=[
 ...nextVitals,
 {ignores:['node_modules/**','.next/**','out/**','build/**','artifacts/**','playwright-report/**','test-results/**','next-env.d.ts']},
]
export default config
