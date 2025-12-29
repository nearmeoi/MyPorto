import React from 'react';
import Header from './Header';

const Layout = ({ children, showBackButton = false }) => {
    return (
        <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-gray-900 dark:text-white font-display antialiased selection:bg-primary/30">
            <Header showBackButton={showBackButton} />
            <main className="flex-1">
                {children}
            </main>
        </div>
    );
};

export default Layout;
