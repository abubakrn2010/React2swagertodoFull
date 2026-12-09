import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'antd/dist/reset.css'
import App from './App'
import { Store2 } from '../src/Store/Store2'
import { Provider } from 'react-redux'





createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <Provider store={Store2}>
      <App />
    </Provider>
  </StrictMode>,
)