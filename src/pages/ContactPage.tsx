import React, { useEffect } from 'react';
import Contact from '../contact';

export const ContactPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Contact Us | LZM Landscaping LLC';
  }, []);

  return (
    <div className="contact-page-wrapper">
      <section id="contact">
        <Contact />
      </section>
    </div>
  );
};

export default ContactPage;
