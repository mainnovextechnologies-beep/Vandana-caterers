import {hydrateRoot,createRoot} from 'react-dom/client'
import App from './App'
import '@fontsource/playfair-display/latin-500.css'
import '@fontsource/manrope/latin-500.css'
import '@fontsource/noto-sans-telugu/telugu-400.css'
import './style.css'
const root=document.getElementById('root')
if(root.hasChildNodes())hydrateRoot(root,<App/>)
else createRoot(root).render(<App/>)
