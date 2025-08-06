/**
 * 負責導引與系統基礎初始化工作。
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider, createStore } from 'jotai'
import App from './App.tsx'
import './index.css'

const store = createStore()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
