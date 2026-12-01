import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The AILT in Practice section reads this flag. Drop the PDF into /public
// and the workbook button switches from the release notice to a download.
const workbookReady = existsSync(new URL('./public/ailt-in-practice-workbook.pdf', import.meta.url))

export default defineConfig({
  plugins: [react()],
  define: { __WORKBOOK_READY__: JSON.stringify(workbookReady) },
})
