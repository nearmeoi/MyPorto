import React from 'react';

const StarBorder = ({
    as: Component = 'div',
    className = '',
    color = 'white',
    speed = '6s',
    children,
    ...rest
}) => {
    return (
        <div className={`relative inline-block overflow-hidden rounded-[20px] ${rest.style ? '' : 'h-full w-full'}`} {...rest}>
            <div
                className="absolute inset-[0] opacity-50 dark:opacity-100 animate-[spin_4s_linear_infinite]"
                style={{
                    backgroundImage: `conic-gradient(from 0deg at 50% 50%, transparent 0%, ${color === 'white' ? '#ffffff' : color} 10%, transparent 20%)`,
                    animationDuration: speed,
                    zIndex: 0,
                    scale: '4'
                }}
            />

            <Component
                className={`relative z-10 h-[calc(100%-2px)] w-[calc(100%-2px)] m-[1px] rounded-[19px] overflow-hidden ${className}`}
            >
                {children}
            </Component>
        </div>
    );
};

export default StarBorder;
