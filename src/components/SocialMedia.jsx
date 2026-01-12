// import React from 'react';

// const SocialMediaPage = ({scrollSocialMedia}) => {
//   return (
//     <div ref={scrollSocialMedia} className="container mx-auto py-8  bg-cover bg-center w-full" style={{ backgroundImage: "url('assets/galaxy.jpg')" }}>
//       <h1 className="text-3xl font-bold text-center mb-8 text-white" >Connect with Us</h1>
//       <div className="flex flex-wrap justify-center">
//         <div className="flex items-center mb-4 mr-4">
//          <a href="https://www.instagram.com/worthyyoure/"><img src="assets/instagram.png" alt="Instagram" className="h-8 mr-2 cursor-pointer" /></a> 
//          <a href="https://www.instagram.com/worthyyoure/">    <span className="text-lg font-semibold text-white cursor-pointer">Instagram</span></a>
//         </div>
//         <div className="flex items-center mb-4 mr-4">
//           <img src="assets/fb.png" alt="Facebook" className="h-8 mr-2 cursor-pointer" />
//           <span className="text-lg font-semibold text-white cursor-pointer">Facebook</span>
//         </div>
//         <div className="flex items-center mb-4 mr-4">
//           <img src="assets/linkedin.png" alt="LinkedIn" className="h-8 mr-2 cursor-pointer" />
//           <span className="text-lg font-semibold text-white cursor-pointer">LinkedIn</span>
//         </div>  
//         <div className="flex items-center mb-4 mr-4">
//         <a href='https://wa.me/918516814771'> <img src="assets/whatsapp.png" alt="WhatsApp" className="h-8 mr-2 cursor-pointer" /></a> 
//         <a href='https://wa.me/918516814771'> <span className="text-lg font-semibold text-white cursor-pointer">WhatsApp</span></a> 
//         </div>
//         <div className="flex items-center mb-4 mr-4">
//           <img src="assets/youtube.png" alt="YouTube" className="h-8 mr-2 cursor-pointer" />
//           <span className="text-lg font-semibold text-white cursor-pointer">YouTube</span>
//         </div>
//         <div className="flex items-center mb-4 mr-4">
//           <img src="assets/telegram.png" alt="Telegram" className="h-8 mr-2 cursor-pointer" />
//           <span className="text-lg font-semibold text-white cursor-pointer">Telegram</span>
//         </div>
//         <div className="flex items-center mb-4 mr-4">
//           <img src="assets/X.png" alt="X" className="h-8 mr-2 cursor-pointer" />
//           <span className="text-lg font-semibold text-white cursor-pointer">{"X (Twitter)"}</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SocialMediaPage;



import React from 'react';

const SocialMediaPage = ({ scrollSocialMedia }) => {
  return (
    <div
      ref={scrollSocialMedia}
      className="w-full min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
      style={{ backgroundImage: "url('/assets/galaxy.jpg')" }}
    >
      {/* Overlay (optional but recommended) */}
      <div className="w-full bg-black/60 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-white">
          Connect with Us
        </h1>

        <div className="flex flex-wrap justify-center gap-6 px-4">
          <SocialLink
            href="https://www.instagram.com/worthyyoure/"
            icon="/assets/instagram.png"
            label="Instagram"
          />

          <SocialLink
            icon="/assets/fb.png"
            label="Facebook"
          />

          <SocialLink
            icon="/assets/linkedin.png"
            label="LinkedIn"
          />

          <SocialLink
            href="https://wa.me/918516814771"
            icon="/assets/whatsapp.png"
            label="WhatsApp"
          />

          <SocialLink
            icon="/assets/youtube.png"
            label="YouTube"
          />

          <SocialLink
            icon="/assets/telegram.png"
            label="Telegram"
          />

          <SocialLink
            icon="/assets/X.png"
            label="X (Twitter)"
          />
        </div>
      </div>
    </div>
  );
};

const SocialLink = ({ href, icon, label }) => {
  const Wrapper = href ? 'a' : 'div';

  return (
    <Wrapper
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center space-x-3 cursor-pointer hover:scale-105 transition-transform"
    >
      <img src={icon} alt={label} className="h-8 w-8 object-contain" />
      <span className="text-lg font-semibold text-white">{label}</span>
    </Wrapper>
  );
};

export default SocialMediaPage;
