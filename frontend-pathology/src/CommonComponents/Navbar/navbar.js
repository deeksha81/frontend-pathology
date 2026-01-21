import React from 'react'
import './navbar.css';
import imgLogo from '../../Assets/download.png';

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className='leftSideNavbar'>
              <img src= {imgLogo} className='imgLogoNavbar' alt = 'logo'/>
        </div>
        <div className='rightSideNavbar'>
                <div className='linksRightNavbar'>
                  Create New

                </div>

                 <div className='linksRightNavbar'>
                  Report

                </div>

                 <div className='linksRightNavbar'>
                  Add Test

                </div>



        </div>


  </div>
    
  )
}

export default Navbar