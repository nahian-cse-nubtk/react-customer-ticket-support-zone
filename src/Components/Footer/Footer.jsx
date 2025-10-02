import React from "react";
import x from '/x.png';
import linkedin from '/linkedin.png';
import fb from '/fb.png';
import mail from '/mail.png'

const Footer = () => {
  return (
    <footer >
      <div className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
      <nav>
        <h6 className="footer-title">CS — Ticket System</h6>
        <p className="w-60 text-justify">
          "Manage and track customer support requests efficiently. Easily categorize issues by priority and status for faster resolution. Stay updated on all tickets with clear timelines and progress tracking."
        </p>
      </nav>
      <nav>
        <h6 className="footer-title">Company</h6>
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Our Mission</a>
        <a className="link link-hover">Contact Saled</a>
      </nav>
      <nav>
        <h6 className="footer-title">Services</h6>
        <a className="link link-hover">Products & Services</a>
        <a className="link link-hover">Customer Stories</a>
        <a className="link link-hover">Download Apps</a>
      </nav>
      <nav>
        <h6 className="footer-title">Information</h6>
        <a className="link link-hover">Privacy Policy</a>
        <a className="link link-hover">Terms & Conditions</a>
        <a className="link link-hover">Join Us</a>
      </nav>
      <nav>
        <h6 className="footer-title">Social Links</h6>
        <a className="link link-hover flex gap-x-2"><img src={x} alt="" /><span>@CS — Ticket System</span></a>
        <a className="link link-hover flex gap-x-2"><img src={linkedin} alt="" /><span>@CS — Ticket System</span></a>
        <a className="link link-hover flex gap-x-2"><img src={fb} alt="" /><span>@CS — Ticket System</span></a>
        <a className="link link-hover flex gap-x-2"><img src={mail} alt="" /><span>support@cst.com</span></a>

      </nav>
      </div>
      <div className="bg-neutral text-white text-center pb-10 ">
        <p>© 2025 CS — Ticket System. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
