import React from 'react'
import JoinUsSection from './JoinUsSection'
import AdminDashboard from './Admindhasbord'
import FaqSection from './Admindhasbord'
import PoetrySlider from './mainslider'
import AuthorIntro from './AuthorIntro'
import PopularWorks from './popular'
import GenderPoetry from './GenderPoetry'
import SahityaKaal from './SahityaKaal'
import SahityaPuraskaar from './SahityaPuraskaar'
import Top10Poems from './Top10Poems'
import FilteredCarousel from './FilteredCarousel'
import MultiLayerFilter from './FilteredCarousel'
import AboutSherSharaba from './AboutSherSharaba'
import SherSharabaAboutSection from './SherSharabaAboutSection'
import SherSharabaOfferings from './SherSharabaOfferings'
import SherSharabaTeam from './SherSharabaTeam'
import SherSharabaMomentsAndJoin from './SherSharabaMomentsAndJoin'
import HamaraBrandDesign from './HamaraBrandDesign'
import HamariYatraTimeline from './HamariYatraTimeline'
import PageLast from './PageLast'
import HindiPoetryDisplay from './PageLast'

const About = () => {
  return (
    <>
    {/* <AboutSherSharaba/> */}
    {/* <PoetrySlider/> */}
    <SherSharabaAboutSection/>
    <SherSharabaOfferings/>
    <SherSharabaTeam/>
    <SherSharabaMomentsAndJoin/>
    <HamaraBrandDesign/>
    <HamariYatraTimeline/>
    <HindiPoetryDisplay/>
    {/* <MultiLayerFilter/>
    <AuthorIntro/>
    <PopularWorks/>
    <GenderPoetry/>
    <SahityaKaal/>
    <SahityaPuraskaar/>
    <Top10Poems/>
    <FaqSection/>
    <JoinUsSection/>
         */}
    </>
  )
}

export default About