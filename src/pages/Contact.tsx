import React from 'react';

import Header from '../components/Header';
import MainBanner from '../components/MainBanner';
import ManagementPerformance from '../components/ManagementPerformance';
import Footer from '../components/Footer';
import ContactForm from '../components/ContactForm';

// for image=>
import contactBanner from "../assets/contact-cover.webp";

const Contact = () => {
  return (
    <>
      <Header />
      <MainBanner 
      title='Contact Us'  
      description='Lorem ipsum dolor sit amet consectetur. Placerat maecenas est et nulla a eu netus libero'
      banner={contactBanner}
      />
      <ContactForm />
      <ManagementPerformance title='Where Property Management Meets Performance'/>
      <Footer />
    </>
  );
}

export default Contact;

