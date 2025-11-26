import React from 'react';

const Button = ({ text, onClick, style }) => {
    const defaultStyle = {
        backgroundColor: '#8b5cf6', // Violet-500, a nice vibrant purple
        color: 'white',
        border: 'none',
        padding: '12px 24px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'background-color 0.2s',
        ...style,
    };

    return (
        <button
            style={defaultStyle}
            onClick={onClick}
            onMouseOver={(e) => e.target.style.backgroundColor = '#7c3aed'} // Darker on hover
            onMouseOut={(e) => e.target.style.backgroundColor = '#8b5cf6'}
        >
            {text}
        </button>
    );
};

export default Button;
