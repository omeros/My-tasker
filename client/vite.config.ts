import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})


// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//     css: { devSourcemap: true },     // אופציונלי: מפות-מקור ל-CSS בדב
//   build: {
//     sourcemap: true,               // יוצר *.map ומאפשר לדפדפן למפות לשורות המקור
//     // אפשר גם: 'hidden' (מייצר מפות בלי לחשוף אותן למשתמשים) או 'inline' לפיתוח בלבד
//   },
//   worker: { sourcemap: true },     // אם אתה משתמש ב-Web Workers
// })
