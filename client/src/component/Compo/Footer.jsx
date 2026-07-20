import React from 'react'
import './Footer.css'
import Logo from '../../assets/Ac.jpeg'
import { Link } from 'react-router-dom'
import Cont from './Cont'

const Footer = () => {
  return (
    <div>
      <div className='relative w-full font-popins bg-[#0b1120] py-24 overflow-hidden'>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-white/5 rounded-full blur-[50px] pointer-events-none"></div>

        <div className='Foot font-serif relative z-10 w-full flex flex-col items-center justify-center gap-4'>
          <div className='glow flex flex-col items-center justify-center gap-4 text-white text-center'>
            <p className='P uppercase bg-gray-700 px-4 py-1.5 rounded-full text-white text-sm tracking-wider'>
              Book a Service
            </p>
            <h1 className='text-5xl font-bold tracking-tight'>Ready to Beat</h1>
            <h1 className='text-5xl font-bold tracking-tight'>The Heat?</h1>

            <p className='text-slate-300 max-w-md mt-2'>
              Our team is a call away — Contact us or Book a Service
            </p>

            <div className='gap-4 flex mt-4'>
              <Link to="/contact" className="Co px-6 py-2.5 rounded-full bg-white text-black font-medium transition-colors hover:bg-amber-100">
                Contact
              </Link>
              <Link to="/booking" className="Bo px-6 py-2.5 rounded-full bg-green-800 text-white font-medium transition-colors hover:bg-green-700">
                Booking
              </Link>
            </div>
          </div>
        </div>
      </div>

      <footer className="main-footer">
        <div className="footer-brand-section">
          <div className="footer-brand-wrapper">
            <img src={Logo} alt="The Care AC" className="footer-logo-img" />
            <div>
              <div className="footer-sub-tag">AC Service & Repair</div>
              <div className="footer-logo">The Care</div>
            </div>
          </div>
          <div className="footer-addr">
            G403, Maa Mehgiba Nagar Society,<br />
            Near Motera, Ahmedabad, Gujarat 380005
          </div>
        </div>

        <div className='Foot-Last'>
          <ul className="footer-links">
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/why-us">Why Us</Link></li>
            <li><Link to="/process">Process</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>

          <Cont/>

          <div className="footer-copy ">
            &copy; 2026 The Care AC Service & Repair. All rights reserved.
          </div>
     </div>
      </footer>
    </div>
  )
}

export default Footer
