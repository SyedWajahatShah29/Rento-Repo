import React from 'react';
import Header from '../components/Header';
import MainBanner from '../components/MainBanner';

// for image
import notepadBanner from "../assets/notepadBanner.webp";
import ManagementPerformance from '../components/ManagementPerformance';
import Footer from '../components/Footer';

const Termsandcondition = () => {
  return (
    <>
    <Header />
    <MainBanner 
        title='Terms & Conditions'
        description='Lorem ipsum dolor sit amet consectetur.'
        banner={notepadBanner}
    />
    <ManagementPerformance 
        title='Terms & Conditions'
    />
    <Footer />
    </>
  );
}

export default Termsandcondition;
