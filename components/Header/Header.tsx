'use client';
import { useEffect, useState } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import Image from 'next/image';
import Button from "../Banner/Button";
import logo from '../../public/img/header-logo.svg';

export default function Header() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'pricing', 'review', 'faq'];
      const scrollPos = window.scrollY + 120;
      sections.forEach((section) => {
        const el = document.getElementById(section);
        if (el) {
          if (
            scrollPos >= el.offsetTop &&
            scrollPos < el.offsetTop + el.offsetHeight
          ) {
            setActive(section);
          }
        }
      });

      setScrolled(window.scrollY > 120);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 90,
        behavior: 'smooth',
      });
    }
  };

  return (
    <Navbar
      expand="md"
      className={`transition ${scrolled ? 'bg-white' : ''}`}
    >
      <Container>
        <Navbar.Brand href='/' className='header-logo'>
          <Image src={logo} alt="logo"/>
        </Navbar.Brand>
        <button
          className={`custom-toggle ${expanded ? 'expanded' : ''}`}
          aria-controls="basic-navbar-nav"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <span className="menu_toggle">
                <span></span>
                <span></span>
                <span></span>
            </span>
        </button>
        <Navbar.Collapse id="basic-navbar-nav" in={expanded} onExited={() => setExpanded(false)}>
            <div className="menu_inner">
              <Nav className="mx-auto nav">
                {['home', 'about', 'services', 'pricing', 'review', 'faq'].map((item) => (
                    <Nav.Link
                    key={item}
                    onClick={() => {
                      scrollTo(item);
                      setExpanded(false);
                    }}
                    className={`${
                        active === item ? 'active' : ''
                    }`}
                    style={{ cursor: 'pointer' }}
                    >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                    </Nav.Link>
                ))}
              </Nav>
              <Button link='/'/>
            </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}