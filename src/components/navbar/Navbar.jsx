import React, { useState } from 'react';

const Navbar = ({scrollLandingPage, scrollLandingNext, scrollEmergencyConversationPage,  scrollAboutUs, scrollSocialMedia, handleSCroll }) => {
  const [isOpen, setIsOpen] = useState(false);

 

  return (
    <nav className="bg-tempColor">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <img className="h-20 w-40" src="assets/logoPlus.jpg" alt="Logo" />
          </div>
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {/* <div onClick={() => handleSCroll(scroll)}  className="text-white hover:bg-bgColor hover:text-gray-100 px-3 py-2 rounded-md text-sm font-medium">Homepage</div> */}
              <div onClick={() => handleSCroll(scrollLandingPage)}  className="text-white hover:bg-bgColor hover:text-gray-100 px-3 py-2 rounded-md text-sm font-medium">Services</div>
              <div onClick={() => handleSCroll(scrollLandingNext)}  className="text-white hover:bg-bgColor hover:text-gray-100 px-3 py-2 rounded-md text-sm font-medium">Counseling</div>
              <div onClick={() => handleSCroll(scrollEmergencyConversationPage)}  className="text-white hover:bg-bgColor hover:text-gray-100 px-3 py-2 rounded-md text-sm font-medium">Emergency</div>
              <div onClick={() => handleSCroll(scrollAboutUs)}  className="text-white hover:bg-bgColor hover:text-gray-100 px-3 py-2 rounded-md text-sm font-medium">About Us</div>
              <div onClick={() => handleSCroll(scrollSocialMedia)}  className="text-white hover:bg-bgColor hover:text-gray-100 px-3 py-2 rounded-md text-sm font-medium">Connect</div>
            </div>
          </div>
          <div className="-mr-2 flex lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} type="button" className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-white hover:bg-bgColor focus:outline-none focus:bg-bgColor focus:text-white">
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="lg:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {/* <div onClick={() => handleSCroll(scroll)}  className="text-white hover:bg-bgColor hover:text-white block px-3 py-2 rounded-md text-base font-medium">Homepage</div> */}
            <div onClick={() => handleSCroll(scrollLandingPage)} className="text-white hover:bg-bgColor hover:text-white block px-3 py-2 rounded-md text-base font-medium">Services</div>
            <div onClick={() => handleSCroll(scrollLandingNext)}  className="text-white hover:bg-bgColor hover:text-white block px-3 py-2 rounded-md text-base font-medium">Counseling</div>
            <div onClick={() => handleSCroll(scrollEmergencyConversationPage)}  className="text-white hover:bg-bgColor hover:text-white block px-3 py-2 rounded-md text-base font-medium">Emergency</div>
            <div onClick={() => handleSCroll(scrollAboutUs)}  className="text-white hover:bg-bgColor hover:text-white block px-3 py-2 rounded-md text-base font-medium">About Us</div>
            <div onClick={() => handleSCroll(scrollSocialMedia)}  className="text-white hover:bg-bgColor hover:text-white block px-3 py-2 rounded-md text-base font-medium">Connect</div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
