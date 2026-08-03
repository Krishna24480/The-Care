// import React from 'react';
// import { Link } from 'react-router-dom';
// import Logo from '../../assets/Ac.jpeg';
// import "./Hero.css"
// import StatsStrip from './StatsStrip';
// import Map from './Map';


// const Hero = () => {
//   return (
//     <div className='hero'>
//       <section className="HH h-full grid grid-cols-1 lg:grid-cols-2 items-center px-6 md:px-16 pt-[140px] pb-20 gap-20 relative overflow-hidden bg-slate-50">

//         {/* Dynamic Mesh Backdrop */}
//         <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_65%_55%_at_85%_40%,#c8edfc_0%,transparent_65%),radial-gradient(ellipse_45%_35%_at_10%_75%,#d5f4fb_0%,transparent_55%)]" />

//         {/* Animated Glowing Soft Blob */}
//         <div className="absolute -right-20 top-10 z-0 w-120 h-120 rounded-full bg-gradient-to-br from-sky-400/20 to-blue-600/20 blur-3xl opacity-40 animate-[pulse_8s_ease-in-out_infinite]" />

//         {/* Text Context Left Column */}
//         <div className="relative z-10 animate-[fadeInUp_0.7s_0.1s_ease_both]">

//           {/* Company Identity Header */}
//           <div className="flex items-center gap-4 mb-6">
//             <img
//               src={Logo}
//               alt="The Care AC"
//               className="w-16 h-16 object-contain rounded-2xl shadow-[0_8px_24px_rgba(14,165,233,0.18)] border border-white"
//             />
//             <div>
//               <div className="font-['Syne',sans-serif]  text-[34px] font-black text-blue-950 tracking-tight text-slate-900 leading-none mt-1">
//                 The Care
//               </div>
//               <p className="text-sky-700 font-black">Your Cooling Partner</p>
//             </div>
//           </div>

//           {/* Main Value Proposition Title */}
//           <h1 className="font-['Syne',sans-serif] text-[clamp(42px,6vw,76px)] font-black leading-[0.98] tracking-tighter mb-6 text-slate-900">
//             Stay Cool,<br />
//             <span className="bg-linear-to-r from-sky-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent drop-shadow-sm">
//               All Year
//             </span><br />
//             Round.
//           </h1>

//           {/* Subdescription */}
//           <p className="text-[17px] text-slate-500 leading-relaxed max-w-120 mb-10 font-medium">
//             Professional AC installation, service & repair in Ahmedabad. Fast, reliable, and guaranteed — your absolute comfort is our daily priority.
//           </p>

//           {/* Unified CTA Actions Block */}
//           <div className="flex items-center gap-4 flex-wrap">
//             <Link
//               to="/booking"
//               className="Hyy inline-flex items-center justify-center bg-gradient-to-r from-sky-500 to-blue-600 text-white px-8 py-4.5 rounded-full text-[15px] font-bold no-underline shadow-[0_6px_24px_rgba(14,165,233,0.3)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_12px_32px_rgba(14,165,233,0.45)]"
//             >
//               Book a Service <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">→</span>
//             </Link>

//             <Link
//               to="/contact"
//               className="Hyy inline-flex items-center justify-center bg-white border border-slate-200 text-slate-700 px-8 py-4.5 rounded-full text-[15px] font-bold no-underline shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-slate-50 hover:text-slate-900"
//             >
//               Contact Details
//             </Link>
//           </div>
//         </div>

//         {/* Visual Graphical Right Column */}
//         <div className="relative z-10 animate-[fadeInUp_0.7s_0.25s_ease_both]">

//           {/* Decorative Backdrop Glow for Card */}
//           <div className="absolute inset-4 bg-gradient-to-tr from-sky-400 to-blue-500 opacity-20 blur-2xl rounded-[32px] -z-10 " />

//           {/* Main Dashboard Interactive Card Container */}
//           <div className=" rounded-3xl bg-white/90 backdrop-blur-md rounded-[32px] p-8 shadow-[0_24px_68px_rgba(14,165,233,0.14)] border border-white/60 flex flex-col gap-6 max-w-md mx-auto lg:max-w-none">

//             {/* Temperature Status Indicator Display */}
//             <div className="card bg-gradient-to-br from-sky-400 via-blue-500 to-blue-600 rounded-4xl p-8 text-white relative overflow-hidden shadow-inner">
//               <div className="absolute -right-4 -bottom-8 text-[140px] opacity-10 font-sans pointer-events-none select-none">
//                 ❄
//               </div>
//               <div className="text-[12px] font-bold tracking-widest opacity-90 uppercase">
//                 Optimal Indoor Comfort
//               </div>
//               <div className="font-['Syne',sans-serif] text-[84px] font-black tracking-tighter leading-none my-2 drop-shadow-md">
//                 22<sup className="text-[34px] font-light align-super ml-0.5">°C</sup>
//               </div>
//               <div className="text-[13px] font-medium opacity-80">
//                 System running efficiently · Eco mode active
//               </div>
//             </div>

//             {/* Metrics Data Grid Row */}
//             <div className="grid grid-cols-2 gap-4">
//               {/* Average Response Metric */}
//               <div className="bg-slate-50/60 backdrop-blur-sm rounded-2xl p-5 border border-slate-100 transition-all duration-200 hover:bg-white hover:shadow-md">
//                 <div className="font-['Syne',sans-serif] text-[28px] font-black text-slate-900 tracking-tight">2h</div>
//                 <div className="text-[12px] font-semibold text-slate-400 mt-1">Avg. Response</div>
//               </div>
//               {/* Customer Satisfaction Metric */}
//               <div className="bg-slate-50/60 backdrop-blur-sm rounded-2xl p-5 border border-slate-100 transition-all duration-200 hover:bg-white hover:shadow-md">
//                 <div className="font-['Syne',sans-serif] text-[28px] font-black text-slate-900 tracking-tight">100%</div>
//                 <div className="text-[12px] font-semibold text-slate-400 mt-1">Satisfaction Rate</div>
//               </div>
//             </div>

//             {/* Live Dispatch Team Availability Pill */}
//             <div className="card inline-flex items-center gap-2.5 bg-emerald-50 text-emerald-700 p-[12px_20px] rounded-2xl text-[13px] font-bold w-full sm:w-fit border border-emerald-100 shadow-sm">
//               <span className="relative flex h-2.5 w-2.5">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
//               </span>
//               Local Technicians Active In Your Area
//             </div>
//           </div>
//         </div>
//       </section>

//       <div>
//         <StatsStrip />
//       </div>

//       <div>
//         <Map />
//       </div>
//       </div>
//       )
// };

// export default Hero;


import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/Ac.jpeg";
import "./Hero.css";
import StatsStrip from "./StatsStrip";
import Map from "./Map";

const Hero = () => {
  return (
    <div className="hero">

      <section className="hero-section">

        {/* Background Effects */}
        <div className="hero-background"></div>
        <div className="hero-glow"></div>


        {/* Left Content */}
        <div className="hero-content">

          <div className="company-header">
            <img
              src={Logo}
              alt="The Care AC"
              className="company-logo"
            />

            <div>
              <h2>The Care</h2>
              <p>Your Cooling Partner</p>
            </div>
          </div>


          <h1>
            Stay Cool,
            <br />
            <span>All Year</span>
            <br />
            Round.
          </h1>


          <p className="hero-description">
            Professional AC installation, service & repair in Ahmedabad.
            Fast, reliable, and guaranteed — your absolute comfort is our
            daily priority.
          </p>


          <div className="hero-buttons">

            <Link to="/booking" className="primary-btn">
              Book a Service <span>→</span>
            </Link>


            <Link to="/contact" className="secondary-btn">
              Contact Details
            </Link>

          </div>

        </div>



        {/* Right Card */}
        <div className="hero-card-wrapper">


          <div className="card-glow"></div>


          <div className="comfort-card">


            <div className="temperature-card">

              <div className="snow-icon">
                ❄
              </div>

              <div className="status-title">
                Optimal Indoor Comfort
              </div>


              <div className="temperature">
                22
                <sup>°C</sup>
              </div>


              <div className="status-text">
                System running efficiently · Eco mode active
              </div>


            </div>



            <div className="metrics">


              <div className="metric-box">

                <h3>2h</h3>

                <p>
                  Avg. Response
                </p>

              </div>



              <div className="metric-box">

                <h3>
                  100%
                </h3>

                <p>
                  Satisfaction Rate
                </p>

              </div>


            </div>




            <div className="active-box">

              <span className="status-dot">
                <span></span>
              </span>

              Local Technicians Active In Your Area

            </div>



          </div>

        </div>


      </section>



      <StatsStrip />

      <Map />


    </div>
  );
};


export default Hero;