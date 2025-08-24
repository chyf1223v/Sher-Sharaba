import React from 'react'
import FirstHeader from './Home pages/FirstHeader'
import Kavya from './Home pages/Kavya'
import WritingPromptAndCards from './Home pages/WritingPromptAndCards'
import SahityikAshray from './Home pages/SahityikAshray'
import SilentContemplation from './Home pages/SilentContemplation'
import NatureAndWords from './Home pages/NatureAndWords'
import SahityakarSection from './Home pages/SahityakarSection'
import WritersGrid from './Home pages/WriterCard'
import HindiPoetryCarousel from './Home pages/HindiPoetryCarousel'
import JoinUsSection from '../Aboutus/JoinUsSection'
import FaqSection from '../Aboutus/Admindhasbord'
import Top10Poems from '../Aboutus/Top10Poems'
import SahityaPuraskaar from '../Aboutus/SahityaPuraskaar'
import AuthorIntro from '../Aboutus/AuthorIntro'
import PopularWorks from '../Aboutus/popular'
import GenderPoetry from '../Aboutus/GenderPoetry'
import SahityaKaal from '../Aboutus/SahityaKaal'
import FlowchartFilter from '../Aboutus/FilteredCarousel'
import KaalKhandPoetry from './KaalKhandPoetry'
const Home = () => {
  return (
    <>
        <HindiPoetryCarousel/>
       {/* <FirstHeader /> */}
       <FlowchartFilter/>
        <AuthorIntro/>
        <PopularWorks/>
        {/* <GenderPoetry/> */}
        {/* <KaalKhandPoetry/> */}

       <Kavya/>
       <WritingPromptAndCards/>
       <SahityikAshray/>
       {/* <SilentContemplation/> */}
       <NatureAndWords/>
       <SahityakarSection/>
       <WritersGrid/> 
      <GenderPoetry/>
      <SahityaKaal/>
        <SahityaPuraskaar/>
         <Top10Poems/>
       <FaqSection/>
       <JoinUsSection/>
    </>
  )
}

export default Home