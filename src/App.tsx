import React, { Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AppRoutes } from './config/AppRoutes'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={
          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Loading Page...</h2>
          </div>
        }>
          <AppRoutes />
        </Suspense>
      </Layout>
    </BrowserRouter>
  )
}

export default App
