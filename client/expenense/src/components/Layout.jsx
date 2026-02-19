import React from 'react'
import Heder from './Heder'
import Footer from './Footer'

const Layout = ({children}) => {
  return (
    <>
      <Heder/>
      <div className='content' >
        {children}
      </div>
      <Footer/>
        </>
  )
}

export default Layout
