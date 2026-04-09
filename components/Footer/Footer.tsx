"use client";
import { Container, Row, Col } from 'react-bootstrap';
import Image from 'next/image';
import Link from 'next/link';
import logo from '../../public/img/f_logo.svg';
import { FaTwitter, FaFacebookF, FaInstagram, FaGithub} from 'react-icons/fa6';

export default function Footer(){
    return(
        <footer className='footer-area'>
            <div className="footer-top">
                <Container>
                    <Row>
                        <Col xl={5} lg={4} sm={6}>
                            <div className="footer-about-info">
                                <Link href="/" className='f-logo'><Image src={logo} alt='logo'/></Link>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dictum aliquet accumsan porta lectus ridiculus in mattis. Netus sodales in volutpat ullamcorper amet adipiscing fermentum.</p>
                                <div className="f-social-link">
                                    <Link href='#'><FaTwitter/></Link>
                                    <Link href='#'><FaFacebookF/></Link>
                                    <Link href='#'><FaInstagram/></Link>
                                    <Link href='#'><FaGithub/></Link>
                                </div>
                            </div>
                        </Col>
                        <Col xl={2} lg={2} sm={6}>
                            <div className="widget-link ps-xl-5">
                                <h5 className='f-title'>Company</h5>
                                <ul className='list-unstyled f-menu-link'>
                                    <li><Link href='/'>About</Link></li>
                                    <li><Link href='/'>Features</Link></li>
                                    <li><Link href='/'>Works</Link></li>
                                    <li><Link href='/'>Career</Link></li>
                                </ul>
                            </div>
                        </Col>
                        <Col xl={3} lg={3} sm={6}>
                            <div className="widget-link ps-xl-5">
                                    <h5 className='f-title'>Help</h5>
                                    <ul className='list-unstyled f-menu-link'>
                                        <li><Link href='/'>Customer Support</Link></li>
                                        <li><Link href='/'>Delivery Details</Link></li>
                                        <li><Link href='/'>Terms & Conditions</Link></li>
                                        <li><Link href='/'>Privacy Policy</Link></li>
                                    </ul>
                                </div>
                        </Col>
                        <Col xl={2} lg={2} sm={6}>
                            <div className="widget-link">
                                    <h5 className='f-title'>Resources</h5>
                                    <ul className='list-unstyled f-menu-link'>
                                        <li><Link href='/'>Free eBooks</Link></li>
                                        <li><Link href='/'>Development Tutorial</Link></li>
                                        <li><Link href='/'>How to - Blog</Link></li>
                                        <li><Link href='/'>Youtube Playlist</Link></li>
                                    </ul>
                                </div>
                        </Col>
                        {/* <Col xl={7} lg={8}>
                            <div className="footer-info">
                                <div className="widget-link">
                                    <h5 className='f-title'>Company</h5>
                                    <ul className='list-unstyled f-menu-link'>
                                        <li><Link href='/'>About</Link></li>
                                        <li><Link href='/'>Features</Link></li>
                                        <li><Link href='/'>Works</Link></li>
                                        <li><Link href='/'>Career</Link></li>
                                    </ul>
                                </div>
                                <div className="widget-link">
                                    <h5 className='f-title'>Help</h5>
                                    <ul className='list-unstyled f-menu-link'>
                                        <li><Link href='/'>Customer Support</Link></li>
                                        <li><Link href='/'>Delivery Details</Link></li>
                                        <li><Link href='/'>Terms & Conditions</Link></li>
                                        <li><Link href='/'>Privacy Policy</Link></li>
                                    </ul>
                                </div>
                                <div className="widget-link">
                                    <h5 className='f-title'>Resources</h5>
                                    <ul className='list-unstyled f-menu-link'>
                                        <li><Link href='/'>Free eBooks</Link></li>
                                        <li><Link href='/'>Development Tutorial</Link></li>
                                        <li><Link href='/'>How to - Blog</Link></li>
                                        <li><Link href='/'>Youtube Playlist</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </Col> */}
                    </Row>
                </Container>
            </div>
            <div className="footer-bottom text-center">
                <Container>
                    <p>© Copyright 2026, All Rights Reserved by XYz</p>
                </Container>
            </div>
        </footer>
    );
}