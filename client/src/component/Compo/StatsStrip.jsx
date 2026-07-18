// components/StatsStrip.jsx
import React from 'react';

const StatsStrip = () => {
    // Array data configuration for quick and scalable maintenance
    const stats = [
        { num: '5,000+', lbl: 'Jobs Completed' },
        { num: '12 Yrs', lbl: 'In Business' },
        { num: '4.9 ★', lbl: 'Customer Rating' },
        { num: '24/7', lbl: 'Emergency Service' }
    ];

    return (
        <div className= "stat  bg-black py-10 shadow-sm border-y border-slate-100 relative z-10">
            <div className="max-w-7xl mx-auto px-6 md:px-16">
                {/* Responsive grid: 2 columns on small screens, 4 columns on large displays */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center divide-y-0 divide-x-0 md:divide-x md:divide-slate-200">

                    {stats.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center justify-center px-4 first:pt-0 pt-0 md:pt-0"
                        >
                            {/* Number display styled to match your premium Syne/Sans headers */}
                            <div className="font-['Syne',sans-serif] text-3xl md:text-4xl font-black text-blue-700 tracking-tight">
                                {item.num}
                            </div>

                            {/* Label metadata text */}
                            <div className="text-[13px] font-bold text-slate-700 tracking-wider uppercase mt-2">
                                {item.lbl}
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
};

export default StatsStrip;
