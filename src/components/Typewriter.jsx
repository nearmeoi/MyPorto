import { useState, useEffect } from 'react';

const Typewriter = ({
    prefix = "Hi! I'm ",
    names = ["Akmal", "Al", "Faizal", "Akmal Al Faizal"],
    typingSpeed = 100,
    deletingSpeed = 50,
    pauseTime = 1500,
    className = ""
}) => {
    const [displayName, setDisplayName] = useState('');
    const [nameIndex, setNameIndex] = useState(0);
    const [isTyping, setIsTyping] = useState(true);
    const [isComplete, setIsComplete] = useState(false);
    const [showCursor, setShowCursor] = useState(true);

    const currentName = names[nameIndex];
    const isLastName = nameIndex === names.length - 1;

    useEffect(() => {
        if (isComplete) {
            // Hide cursor after completion
            const cursorTimeout = setTimeout(() => setShowCursor(false), 500);
            return () => clearTimeout(cursorTimeout);
        }

        let timeout;

        if (isTyping) {
            // Typing
            if (displayName.length < currentName.length) {
                timeout = setTimeout(() => {
                    setDisplayName(currentName.slice(0, displayName.length + 1));
                }, typingSpeed);
            } else {
                // Finished typing current name
                if (isLastName) {
                    setIsComplete(true);
                } else {
                    // Pause then start deleting
                    timeout = setTimeout(() => {
                        setIsTyping(false);
                    }, pauseTime);
                }
            }
        } else {
            // Deleting
            if (displayName.length > 0) {
                timeout = setTimeout(() => {
                    setDisplayName(displayName.slice(0, -1));
                }, deletingSpeed);
            } else {
                // Finished deleting, move to next name
                setNameIndex(prev => prev + 1);
                setIsTyping(true);
            }
        }

        return () => clearTimeout(timeout);
    }, [displayName, isTyping, currentName, typingSpeed, deletingSpeed, pauseTime, isLastName, isComplete]);

    return (
        <span className={className}>
            {prefix}
            <span>{displayName}</span>
            {showCursor && (
                <span className="animate-pulse">|</span>
            )}
        </span>
    );
};

export default Typewriter;
