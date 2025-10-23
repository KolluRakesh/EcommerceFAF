import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import * as motion from 'motion/react-client'
import Header from './Components/Header'
import HeroPage from './Components/HeroPage'
import Categories from './Components/Categories'
import Collections from './Components/Collections'

function App() {

  return (
    <>
      {/* <motion.div animate={{rotate : 360}} transition={{duration : 1}} className='w-10 h-10 bg-red-300'></motion.div> */}
      {/**
       * Header
       *  logo on the left, search in the middle, user, cart in the right
       * Hero Page
       * small product categories scrollable list horizontal
       * then ones like deal of the days, or this season, or featured brands etc....
       */}

       <Header />
       <HeroPage />
       <Categories />
       <Collections />
    </>
  )
}

export default App
