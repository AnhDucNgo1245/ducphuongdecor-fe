import React, { Fragment } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { routes } from './routes' 
import DefaultComponent from './components/DefaultComponent/DefaultComponent'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          {routes.map((route) => { // Dùng map{} do có logic trước khi return JSX

            // const pageUrl = route.page;   -    property element nhận vào 1 Component (Tên component bắt đầu bằng chữ hoa)
            //                               -    camelCase đặt tên cho HTML element / biến thông thường
            const PageUrl = route.page;

            const Layout = route.isShowHeader ? DefaultComponent : Fragment
            return (
              <Route key={route.path} path={route.path} element={
                // Đưa Header vào DefaultComponent sau đó để DefaultComponent bọc PageUrl
                // PageUrl là children property của Layout - DefaultComponent
                <Layout>  
                  <PageUrl />
                </Layout>
              } />
            )
          })}
        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App
