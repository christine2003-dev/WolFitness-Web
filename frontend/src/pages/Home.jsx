import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'
import NewsletterBox from '../components/NewsletterBox'
import AIRecommendation from '../components/AIRecommendation/AIRecommendation.jsx'
import OutfitGenerator from '../components/OutfitGenerator.jsx'
import ImageGenerator from '../components/ImageGenerator.jsx'

const Home = () => {
  return (
    <div>
        <Hero/>
      <LatestCollection/>
      <BestSeller/>
      <OurPolicy/>
      <NewsletterBox/>
      <AIRecommendation />
      <OutfitGenerator />
      <ImageGenerator />
    </div>
  )
}

export default Home
