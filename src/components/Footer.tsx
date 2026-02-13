import React from 'react';
import Link from 'next/link';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-cols">
                    <div className="col">
                        <h3>Formula Focus</h3>
                        <p>The ultimate hub for Formula 1 news, schedules, and performance updates.</p>
                        <div className="socials">
                            <a href="#">X</a>
                            <a href="#">Ig</a>
                            <a href="#">Fb</a>
                        </div>
                    </div>
                    <div className="col">
                        <h4>Explore</h4>
                        <ul>
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/teams">Teams</Link></li>
                            <li><Link href="/drivers">Drivers</Link></li>
                            <li><Link href="/circuits">Circuits</Link></li>
                        </ul>
                    </div>
                    <div className="col">
                        <h4>Legal</h4>
                        <ul>
                            <li><Link href="/privacy">Privacy Policy</Link></li>
                            <li><Link href="/terms">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="copy">
                    &copy; {new Date().getFullYear()} Formula Focus. All rights reserved. Not affiliated with Formula 1 companies.
                </div>
            </div>
        </footer>
    );
};
export default Footer;
