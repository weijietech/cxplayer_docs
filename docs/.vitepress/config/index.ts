import { defineConfig } from 'vitepress'
import { shared } from './shared'
import { en } from './en'
import { zh } from './zh'
import { pt } from './pt'
import { ru } from './ru'

export default defineConfig({
  ...shared,
  base: '/',
  locales: {
    root: { label: '简体中文', ...zh },
    en: { label: 'English', ...en }
    // pt: { label: 'Português', ...pt },
    // ru: { label: 'Русский', ...ru },
    // ko: { label: '한국어', lang: 'ko-KR', link: 'https://vitepress.vuejs.kr/' }
  }
})
