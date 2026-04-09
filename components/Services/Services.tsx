"use client";
import { Container, Row } from 'react-bootstrap';
import SectionTitle from '../SectionTitle/SectionTitle';
import ServicesItem from './ServicesItem';

const Services = () => {
    return (
        <section className="service-section" id='services'>
            <Container>
                <SectionTitle title="Our Service" subTitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." />
                <Row>
                    <ServicesItem /> 
                </Row>
            </Container>
        </section>
    );
}

export default Services;