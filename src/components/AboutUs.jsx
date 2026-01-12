// import React from 'react';

// const AboutUs = ({scrollAboutUs}) => {
//   return (
//     // <div className="flex flex-wrap bg-cover min-h-screen bg-center h-64 md:h-full md:mt-0   md:mb-0 mb-[30%]" style={{ backgroundImage: "url('assets/autumn.jpg')" }}>
      
//     <div ref={scrollAboutUs} className="flex flex-wrap bg-cover min-h-screen bg-center h-64 md:h-full md:mt-0 md:mb-0 mb-[30%] md:min-h-0" style={{ backgroundImage: "url('assets/autumn.jpg')" }}>

      
      
//        {/* Right Side: Image */}
//        <div className="md:w-[35%] md:w-1/2 p-8">
//         <img
//           src="assets/aboutUs.png"
//           alt="Company"
//           className="rounded-lg "
//         />
//       </div> 
      
//       {/* Left Side: Text Content */}
//       <div className="w-full md:w-1/2 p-8 ">
//         <h2 className="text-3xl font-bold mb-4 text-center "><span className='bg-white rounded-lg p-1'>worthyyou're</span></h2>
//         <p className="text-lg md:text-xl text-center bg-white font-helvetica rounded">
//         worthyyou're, previously known as MindfulHeal, was established in 2016 by a distinguished psychiatrist and trailblazer in mental health care.

// worthyyou're's core objective is to establish a comprehensive mental health ecosystem,
//  offering tailored treatment plans and supportive interventions for a variety of mental
//   health conditions, including anxiety, depression, bipolar disorder, attention deficit
//    hyperactivity disorder (ADHD), obsessive-compulsive disorder (OCD)
// , schizophrenia, and substance use disorders.
//         </p>
//       </div>

      
//     </div>
//   );
// };

// export default AboutUs;




import React from 'react';

const AboutUs = ({ scrollAboutUs }) => {
  return (
    <div
      ref={scrollAboutUs}
      className="w-full min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
      style={{ backgroundImage: "url('/assets/autumn.jpg')" }}
    >
      {/* Overlay */}
      <div className="w-full bg-black/60">
        <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center">
          
          {/* Left Side: Image */}
          <div className="w-full md:w-1/2 flex justify-center mb-8 md:mb-0">
            <img
              src="/assets/aboutUs.png"
              alt="Company"
              className="rounded-lg max-w-xs md:max-w-sm"
            />
          </div>

          {/* Right Side: Text */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-white text-black rounded-lg px-3 py-1">
                worthyyou&apos;re
              </span>
            </h2>

            <p className="text-base md:text-lg text-white leading-relaxed bg-black/40 p-4 rounded-lg">
              worthyyou&apos;re, previously known as MindfulHeal, was established in 2016
              by a distinguished psychiatrist and trailblazer in mental health care.
              <br /><br />
              worthyyou&apos;re&apos;s core objective is to establish a comprehensive
              mental health ecosystem, offering tailored treatment plans and supportive
              interventions for conditions such as anxiety, depression, bipolar disorder,
              ADHD, OCD, schizophrenia, and substance use disorders.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutUs;
