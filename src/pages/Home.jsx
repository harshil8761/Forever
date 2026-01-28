import React from 'react'
import Hero from '../component/Hero'
import LatestCollection from '../component/LatestCollection'
import BestSeller from '../component/BestSeller'
import OurPolicy from '../component/OurPolicy'
import NewsLatter from '../component/NewsLatter'

const Home = () => {
  return (
    <>
     <Hero /> 
     <LatestCollection />
     <BestSeller />
     <OurPolicy />
     <NewsLatter />
    </>
  )
}

export default Home
