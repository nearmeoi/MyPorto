import React, { useRef, useEffect, useState } from 'react';

const Squares = ({
    direction = 'right',
    speed = 1,
    borderColor = '#999',
    squareSize = 40,
    hoverFillColor = '#222',
    className = ''
}) => {
    const canvasRef = useRef(null);
    const requestRef = useRef(null);
    const numSquaresX = useRef(0);
    const numSquaresY = useRef(0);
    const gridOffset = useRef({ x: 0, y: 0 });
    const [hoveredSquare, setHoveredSquare] = useState(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const resizeCanvas = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
            numSquaresX.current = Math.ceil(canvas.width / squareSize) + 1;
            numSquaresY.current = Math.ceil(canvas.height / squareSize) + 1;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const drawGrid = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const startX = Math.floor(gridOffset.current.x / squareSize) * squareSize;
            const startY = Math.floor(gridOffset.current.y / squareSize) * squareSize;

            ctx.lineWidth = 0.5;

            for (let x = startX; x < canvas.width + squareSize; x += squareSize) {
                for (let y = startY; y < canvas.height + squareSize; y += squareSize) {
                    const squareX = x - (gridOffset.current.x % squareSize);
                    const squareY = y - (gridOffset.current.y % squareSize);

                    if (
                        hoveredSquare &&
                        Math.floor((x - startX) / squareSize) === hoveredSquare.x &&
                        Math.floor((y - startY) / squareSize) === hoveredSquare.y
                    ) {
                        ctx.fillStyle = hoverFillColor;
                        ctx.fillRect(squareX, squareY, squareSize, squareSize);
                    }

                    ctx.strokeStyle = borderColor;
                    ctx.beginPath();
                    ctx.rect(squareX, squareY, squareSize, squareSize);
                    ctx.stroke();
                }
            }

            // Fade out effect at edges
            const gradient = ctx.createRadialGradient(
                canvas.width / 2,
                canvas.height / 2,
                0,
                canvas.width / 2,
                canvas.height
            );
            gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
            gradient.addColorStop(1, '#060606'); // Match background dark color

            ctx.fillStyle = gradient;
            //   ctx.fillRect(0, 0, canvas.width, canvas.height);
        };

        const updateGrid = () => {
            const moveAmount = speed; // simplified speed

            if (direction === 'right') {
                gridOffset.current.x = (gridOffset.current.x - moveAmount + squareSize) % squareSize;
            } else if (direction === 'left') {
                gridOffset.current.x = (gridOffset.current.x + moveAmount + squareSize) % squareSize;
            } else if (direction === 'up') {
                gridOffset.current.y = (gridOffset.current.y + moveAmount + squareSize) % squareSize;
            } else if (direction === 'down') {
                gridOffset.current.y = (gridOffset.current.y - moveAmount + squareSize) % squareSize;
            } else if (direction === 'diagonal') {
                gridOffset.current.x = (gridOffset.current.x - moveAmount + squareSize) % squareSize;
                gridOffset.current.y = (gridOffset.current.y - moveAmount + squareSize) % squareSize;
            }

            drawGrid();
            requestRef.current = requestAnimationFrame(updateGrid);
        };

        requestRef.current = requestAnimationFrame(updateGrid);

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(requestRef.current);
        };
    }, [direction, speed, borderColor, hoverFillColor, hoveredSquare, squareSize]);

    return (
        <canvas
            ref={canvasRef}
            className={`w-full h-full block ${className}`}
        />
    );
};

export default Squares;
