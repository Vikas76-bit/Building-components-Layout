import React from 'react';
import PricingCard from './PricingCard';

const PricingSection = () => {
    const sectionStyle = {
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '40px 20px',
        fontFamily: 'sans-serif',
    };

    const headerStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '50px',
    };

    const titleContainerStyle = {
        flex: 1,
    };

    const mainTitleStyle = {
        fontSize: '32px',
        fontWeight: 'bold',
        color: '#333',
        marginBottom: '10px',
    };

    const highlightStyle = {
        color: '#8b5cf6', // Matching the button color
    };

    const descriptionStyle = {
        flex: 1,
        color: '#666',
        fontSize: '16px',
        lineHeight: '1.5',
        paddingLeft: '40px',
    };

    const plans = [
        {
            title: 'Starter',
            price: 'Free',
            features: ['1 lorem ipsum', 'Lorem, ipsum dolor.', 'Monthly Updates'],
        },
        {
            title: 'Lorem Plus',
            price: '$32.00',
            features: ['1 lorem ipsum', 'Lorem, ipsum dolor.', 'Monthly Updates'],
        },
        {
            title: 'Lorem Pro',
            price: '$50.00',
            features: ['1 lorem ipsum', 'Lorem, ipsum dolor.', 'Monthly Updates'],
        },
    ];

    return (
        <div style={sectionStyle}>
            <div style={headerStyle}>
                <div style={titleContainerStyle}>
                    <div style={mainTitleStyle}>
                        The Right Plan for <br />
                        <span style={highlightStyle}>Your Business</span>
                    </div>
                </div>
                <div style={descriptionStyle}>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam
                    quod in iure vero. Facilis magnam, sed officiis commodi labore odit.
                </div>
            </div>

            <div>
                {plans.map((plan, index) => (
                    <PricingCard
                        key={index}
                        title={plan.title}
                        price={plan.price}
                        features={plan.features}
                    />
                ))}
            </div>
        </div>
    );
};

export default PricingSection;
