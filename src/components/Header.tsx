import React from 'react';
import Link from 'next/link';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="container header-container">
                <div className="logo">
                    <Link href="/">
                        <h1 className="logo-text">Formula<span>Focus</span></h1>
                        <div className="underline"></div>
                    </Link>
                </div>
                <nav className="nav">
                    <ul>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/about">About</Link></li>
                        <li><Link href="/blog">Blog</Link></li>
                        <li><Link href="/teams">Teams</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
