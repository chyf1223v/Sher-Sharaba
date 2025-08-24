import React from 'react'
import Magazine from '../Magazine'
import ReaderRequest from '../ReaderRequset'
import LoginUserData from './LoginUserData'
import PartnershipList from './PartnershipList'
import StoryList from './StoryLis'

const AllUsers = () => {
  return (
    <>
      <Magazine/>
      <ReaderRequest/>
      <LoginUserData/>
      <PartnershipList/>
      <StoryList/>
    </>
  )
}

export default AllUsers