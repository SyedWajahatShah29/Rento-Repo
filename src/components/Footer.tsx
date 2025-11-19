import React from 'react';
import RentoFooter from '../assets/rento-footer.svg';
import Location from '../assets/location.svg';
import Instagram from '../assets/insta.svg';
import { Link } from 'react-router';

const Footer = () => {
  return (
    <>
    <section className='footer'>
        <div className='container-fluid'>
            <div className='footer-wrapper'>
                <div className='row flex-wrap justify-content-between align-items-center'>
                    <div className='col-6'>
                        <div className='rento-footer-banner'>
                            <img src={RentoFooter} alt="rento-footer-banner" width={140} height={26.67}/>
                        </div>
                    </div>

                    <div className='col-6'>
                        <div className='links-wrapper'>
                            <ul className="d-flex align-items-center">
                                <li>
                                    <Link className="nav-link nav-btn-text text-capitalize" to="/terms&conditons">Features</Link>
                                </li>

                                <li>
                                    <Link className="nav-link nav-btn-text text-capitalize" to="/pricing">Pricing</Link>
                                </li>

                                <li >
                                    <Link className="nav-link nav-btn-text text-capitalize" to="/about-us">About Us</Link>
                                </li>

                                <li>
                                    <Link className="nav-link nav-btn-text text-capitalize" to="/contact-us">Contact Us</Link>
                                </li>
                                <li>
                                    <a href="#instaicon">
                                        <img src={Instagram} alt="insta-icon" width={28} height={28}/>
                                    </a>
                                </li>                              
                            </ul>
                        </div>
                    </div>

                    <div className='col-3'>
                        <div className='location-wrapper d-flex'>
                            <div className='location-icon'>
                                <img src={Location} alt="location-icon" width={28} height={28}/>
                            </div>
                            <div className='address'>
                                Al Muneera, Zayed City
                            </div>
                        </div>
                    </div>

                    <div className='col-4'>
                        <div className='pc-wrapper d-flex'>
                            <div className='pc-content'>
                                <Link className="text-capitalize" to="/privacy&policy">Privacy Policy</Link>
                            </div>
                            <div className='pc-content'>
                                <Link className="text-capitalize" to="/terms&conditions">Terms & Conditions</Link>
                            </div>
                        </div>
                    </div>

                    <div className='col-3'>
                        <div className='copyrights'>
                            Copyright © 2025 Rento. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </section>
    </>
  );
}

export default Footer;
