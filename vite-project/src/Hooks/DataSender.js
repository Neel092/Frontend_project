import { useEffect, useRef } from 'react';

/**
 * Custom hook to handle periodic data transmission.
 * Uses refs to ensure the interval doesn't reset on state changes,
 * maintaining a strict 5-second heartbeat.
 * @param {string} activeButton - The currently active button ID
 * @param {number[]} sliderValues - Array of current slider values
 */
const useDataSender = (activeButton, sliderValues) => {
    // Use a ref to store the latest state without triggering re-renders or effect re-runs
    const stateRef = useRef({ activeButton, sliderValues });

    // Update ref whenever state changes
    useEffect(() => {
        stateRef.current = { activeButton, sliderValues };
    }, [activeButton, sliderValues]);

    useEffect(() => {
        const intervalId = setInterval(() => {
            const payload = {
                button: stateRef.current.activeButton,
                sliders: stateRef.current.sliderValues
            };

            console.log('Sending Data:', payload);

            // POST request
            fetch("http://localhost:3000/api/data", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    button: activeButton,
                    sliders: sliderValues,
                }),
            });

        }, 5000);

        // Cleanup function to ensure no memory leaks or duplicate intervals
        return () => clearInterval(intervalId);
    }, []); // Empty dependency array ensures strictly one interval
};

export default useDataSender;
