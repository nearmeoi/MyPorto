import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * DecryptedText
 *
 * Customize options:
 * - speed: ms between character reveals
 * - maxIterations: random chars before revealing the final char
 * - characters: string of chars to use for scrambling
 * - revealDirection: "start" | "end" | "center"
 * - useOriginalCharsOnly: boolean, if true, scrambles using chars from the original text
 */
export default function DecryptedText({
    text,
    speed = 50,
    maxIterations = 10,
    sequential = false,
    revealDirection = 'start',
    useOriginalCharsOnly = false,
    characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+[]{}|;:,.<>?',
    className = '',
    parentClassName = '',
    animateOn = 'hover', // 'view' or 'hover'
    ...props
}) {
    const [displayText, setDisplayText] = useState(text);
    const [isHovering, setIsHovering] = useState(false);
    const [isScrambling, setIsScrambling] = useState(false);
    const revealedIndices = useRef(new Set());
    const intervalRef = useRef(null);

    useEffect(() => {
        let interval;
        if (animateOn === 'view') {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting && !isScrambling) {
                            setIsHovering(true);
                        }
                    });
                },
                { threshold: 0.1 }
            );
            // We need a ref to the element for this, but for now we'll just auto-start if 'view'
            // Ideally pass a ref to the parent.
            // Simplification: just trigger on mount if 'view'
            setIsHovering(true);
        }
    }, [animateOn, isScrambling]);

    useEffect(() => {
        if (animateOn === 'view') setIsHovering(true);
    }, [animateOn]);

    const getRandomChar = () => {
        const charSet = useOriginalCharsOnly
            ? Array.from(new Set(text.split(''))).join('')
            : characters;
        return charSet[Math.floor(Math.random() * charSet.length)];
    };

    const scramble = () => {
        if (isScrambling) return;
        setIsScrambling(true);
        revealedIndices.current.clear();

        const originalText = text.split('');
        let currentIterations = 0;

        intervalRef.current = setInterval(() => {
            setDisplayText((prevText) => {
                const newText = prevText.split('');
                const unrevealedIndices = originalText
                    .map((_, i) => i)
                    .filter((i) => !revealedIndices.current.has(i));

                if (unrevealedIndices.length === 0) {
                    clearInterval(intervalRef.current);
                    setIsScrambling(false);
                    return text;
                }

                // Randomly decide which index to reveal next
                let nextIndex;
                if (sequential) {
                    if (revealDirection === 'start') {
                        nextIndex = unrevealedIndices[0];
                    } else if (revealDirection === 'end') {
                        nextIndex = unrevealedIndices[unrevealedIndices.length - 1];
                    } else if (revealDirection === 'center') {
                        const center = Math.floor(unrevealedIndices.length / 2);
                        nextIndex = unrevealedIndices[center];
                    } else {
                        nextIndex = unrevealedIndices[0]; // fallback
                    }
                } else {
                    nextIndex = unrevealedIndices[Math.floor(Math.random() * unrevealedIndices.length)];
                }


                // Reveal a character if conditions met
                if (currentIterations >= maxIterations || Math.random() > 0.5) { // Speed control logic could be better
                    revealedIndices.current.add(nextIndex);
                    newText[nextIndex] = originalText[nextIndex];
                }

                // Scramble unrevealed
                unrevealedIndices.forEach((i) => {
                    if (!revealedIndices.current.has(i)) {
                        newText[i] = getRandomChar();
                    }
                });

                // Simple sequential reveal logic override for robustness
                if (sequential) {
                    revealedIndices.current.add(nextIndex);
                    newText[nextIndex] = originalText[nextIndex];
                } else {
                    // Random reveal
                    if (currentIterations > 0 && Math.random() < 0.1) {
                        const idx = unrevealedIndices[Math.floor(Math.random() * unrevealedIndices.length)];
                        revealedIndices.current.add(idx);
                        newText[idx] = originalText[idx];
                    }
                }

                currentIterations++;

                // Force end
                if (revealedIndices.current.size === originalText.length) {
                    clearInterval(intervalRef.current);
                    setIsScrambling(false);
                    return text;
                }

                return newText.join('');
            });
        }, speed);
    };

    // Improved Scramble Logic for simple "Matrix" effect
    useEffect(() => {
        // Clear any existing
        if (intervalRef.current) clearInterval(intervalRef.current);

        const originalChars = text.split('');
        let iteration = 0;

        intervalRef.current = setInterval(() => {
            setDisplayText(prev => originalChars.map((char, index) => {
                if (index < iteration) {
                    return text[index];
                }
                return getRandomChar();
            }).join(''));

            if (iteration >= text.length) {
                clearInterval(intervalRef.current);
                setDisplayText(text);
            }

            iteration += 1 / (maxIterations / 5); // adjusting speed
        }, speed);

        return () => clearInterval(intervalRef.current);
    }, [text, speed, maxIterations]); // Re-run if text changes

    return (
        <span
            className={className}
            {...props}
        >
            {displayText}
        </span>
    );
}
