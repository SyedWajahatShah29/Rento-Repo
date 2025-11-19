import React from 'react';
import Footer from '../components/Footer';
import ManagementPerformance, {useAlert} from '../components/ManagementPerformance';
import Header from '../components/Header';
import MainBanner from '../components/MainBanner'; 

// for image
import notepadBanner from "../assets/notepadBanner.webp";

const About = () => {
   useAlert();
  return (
    <>
        <Header />
        <MainBanner 
            banner={notepadBanner} 
            title='About Us' 
            description='Placerat maecenas est et nulla a eu netus libero'
        />
        <ManagementPerformance 
            title='About Management'
        />
        <Footer />
    </>
  );
}

export default About;
