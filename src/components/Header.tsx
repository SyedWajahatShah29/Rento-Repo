
import React from 'react';
import MainLogo from '../assets/main-logo.svg';
import { Link, useNavigate } from 'react-router';

const Header = () => {
    const navigate = useNavigate()
  return (
    <header>
      <nav className="sticky navbar navbar-expand-lg nav-desk">
        <div className="container-fluid">
            <div className="row justify-content-between align-items-center">
                <div className="col-2">
                    <a className="navbar-brand" href="/">
                        <img src={MainLogo} width="105.21" height="20.04" alt="main-logo-banner" className="img-responsive"/>
                    </a>
                </div>
                

                <div className="col-4 d-flex justify-content-center">
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <Link className="nav-link nav-btn-text text-capitalize" to="/terms&conditions">Features</Link>
                            </li>

                            <li className="nav-item">
                                <Link  className="nav-link nav-btn-text text-capitalize" to="/pricing">Pricing</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link nav-btn-text text-capitalize" to="/about-us">About Us</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link nav-btn-text text-capitalize" to="/contact-us">Contact Us</Link>
                            </li>  
                        </ul>
                    </div>
                </div>

                <div className="col-2">
                    <button type="button" className="btn text-capitalize nav-btn-text quote-btn">Log in</button>
                </div>

            </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
