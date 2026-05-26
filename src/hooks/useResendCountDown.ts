import { useEffect, useState } from 'react';

export function useResendCountDown() {
    const [resendTimer, setResendTimer] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setResendTimer((prev) => {
                return prev - 1;
            });
        }, 1000);

        if (resendTimer <= 0) {
            clearInterval(interval);
        }

        return () => clearInterval(interval);
    }, [resendTimer]);

    return {
        resendTimer,
        setResendTimer,
    };
}
