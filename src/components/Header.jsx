import Link from 'next/link';
import React from 'react'

export default function Header() {
  return (
     <header className="header">
      <h1 className="logo">Header</h1>
      <nav className="nav">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href='/course'>course</Link>
      </nav>
    </header>
  );
}