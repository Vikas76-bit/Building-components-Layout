import React from 'react';
import FeatureItem from './FeatureItem';
import Button from './Button';

const PricingCard = ({ title, price, features }) => {
    const cardStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '30px 0',
        borderBottom: '1px solid #eee',
        fontFamily: 'sans-serif',
    };

    const titleStyle = {
        fontWeight: 'bold',
        fontSize: '18px',
        width: '15%',
        color: '#333',
    };

    const featuresStyle = {
        display: 'flex',
        flexDirection: 'column',
        width: '40%',
    };

    const priceStyle = {
        fontWeight: 'bold',
        fontSize: '24px',
        width: '15%',
        textAlign: 'center',
        color: '#333',
    };

    const buttonContainerStyle = {
        width: '20%',
        textAlign: 'right',
    };

    return (
        <div style={cardStyle}>
            <div style={titleStyle}>{title}</div>
            <div style={featuresStyle}>
                {features.map((feature, index) => (
                    <FeatureItem key={index} text={feature} />
                ))}
            </div>
            <div style={priceStyle}>{price}</div>
            <div style={buttonContainerStyle}>
                <Button text="Get Started" />
            </div>
        </div>
    );
};

export default PricingCard;
