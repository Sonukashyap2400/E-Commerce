import React from 'react'
import Hero from '../components/Hero'
import Latest from '../components/Latest'
import Bestseller from '../components/Bestseller'
import Ourpolicy from '../components/Ourpolicy'

const Home = () => {
  return (
    <div>
      <Hero  />
      <Latest/>
      <Bestseller/>
      <Ourpolicy/>
    </div>
  )
}

export default Home
