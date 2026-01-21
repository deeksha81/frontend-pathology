import React, { useEffect, useState } from 'react';
import './homeScreen.css';
import labpic from '../../Assets/lab.jpg';
import data from './data.json';

const HomeScreen = () => {
  const [listOfTest, setListOfTest] = useState([]);
  const [activeIndexNav, setActiveIndexNav] = useState(0);
  const [selectedDetailedTest, setSelectedDetailedTest] = useState(null);

  useEffect(() => {
    setListOfTest(data.data);
    setSelectedDetailedTest(data.data[0]);
  }, [])
   console.log(selectedDetailedTest)
  const handleClickNavLink = (index) => {
    setActiveIndexNav(index);
    setSelectedDetailedTest(listOfTest[index]);
  };

  return (
    <div className="homescreen">
      {/* INTRO SECTION */}
      <div className="introhomescreen">
        <div className="imghomescreenlog">
          <div className="imgdiv">
            <img
              className="labslogohomescreen"
              src={labpic}
              alt="labpic"
            />
          </div>

          <div className="intropart">
            <div className="titlemini">Enterprise Limited</div>
            <div className="titlemajor">Pathology Management System</div>

            <div className="description1">
              Pathology Lab Management System Enterprise Limited is a smart and
              secure digital platform designed to simplify and streamline
              pathology laboratory operations.
            </div>

            <div className="description2">
              We aim to enhance laboratory productivity, reduce turnaround time,
              and ensure accurate diagnostic reports.
            </div>

            <div className="topbtnsdiv">
              <div className="btns-div">Create</div>
              <div className="btns-div">Contact</div>
            </div>
          </div>
        </div>
      </div>

      {/* TEST SECTION */}
      <div className="testhomescreen">
        {/* LEFT PART */}
        <div className="leftparttest">
          <div className="totaltest">
            {listOfTest.length} Test Available
          </div>

          <div className="testnamediv">
            {listOfTest.map((item, index) => (
              <div
                key={index}
                onClick={() => handleClickNavLink(index)}
                className={`testnametitle ${
                  activeIndexNav === index ? 'activeNavLink' : null
                }`}
              >
                {item.name}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PART */}
        <div className="rightparttest">
          <div className="toprightpart">
            {selectedDetailedTest?.name}
          </div>

          <div className="bottomrightpart">
            <div className="topbottomrightpart">
              {selectedDetailedTest?.description}
            </div>

            <div className="bottombottomtoprightpart">
              <div className="bottomrightpartleftside">
                {selectedDetailedTest?.requirements?.map((item, index) => (
                  <div className="detailsblock" key={index}>
                    {item.key} :
                    <span className="spancolorchange">
                      {' '}
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bottomrightpartrightside">
                <img
                  src={selectedDetailedTest?.imgLink}
                          alt={selectedDetailedTest?.name}
                  className="bottomrightimg"
                      />

              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='contactHomeScreen'>
        <div className='contactformtitle' id='contact'>Contact Form</div>
        <div className='contactform'>
          <div className='inputfields'>
            <input type='text' className='inputfieldbox' placeholder='Enter your Name'/>
             <input type='number' className='inputfieldbox' placeholder='Enter your Number'/>
              <input type='email' className='inputfieldbox' placeholder='Enter your Email Id'/>
              <textarea type ='textbox' className='inputtextareamsg' placeholder='type your message here....'rows={10}/>
            


          </div>
          <div className='sendemailbutton'>Send</div>

        </div>


      </div>
    </div>
  );
};

export default HomeScreen;
