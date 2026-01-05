import { useEffect, useRef } from "react";

const useDataSender = (activeButton, sliderValues) => {
    const stateRef = useRef({
        activeButton,
        sliderValues,
    });

    // Keep ref updated with latest values
    useEffect(() => {
        stateRef.current.activeButton = activeButton;
        stateRef.current.sliderValues = sliderValues;
    }, [activeButton, sliderValues]);

    useEffect(() => {
        const intervalId = setInterval(() => {
            const payload = {
                button: stateRef.current.activeButton,
                sliders: stateRef.current.sliderValues,
            };

            console.log("Sending Data:", payload);

            fetch("http://localhost:3000/api/data", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            }).catch(err => {
                console.error("Send failed:", err);
            });

        }, 5000);

        return () => clearInterval(intervalId);
    }, []);
};

export default useDataSender;
