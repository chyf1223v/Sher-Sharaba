import React from 'react'
import WordOfTheDay from './WordOfTheDay'
import MultilingualDictionary from './MultilingualDictionary'
import InspiredPoems from './InspiredPoems'
import HindiDictionary from './HindiDictionary'
import WordLearningSection from './WordLearningSection'
import HindiLearningSection from './HindiLearningSection'
import FeaturedSection from '../../Admin.jsx/FeaturedSection'
import FeaturedWriter from './FeaturedWriter'
import SubmitPoemForm from './SubmitPoemForm'

const Shabd = () => {
  return (
    <>
       <WordOfTheDay/>
       <MultilingualDictionary/>
       <InspiredPoems/>
       <HindiDictionary/>
       <WordLearningSection/>
       <SubmitPoemForm/>
       <FeaturedWriter/>
       <HindiLearningSection/>
    </>
  )
}

export default Shabd