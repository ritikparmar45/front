import companies from '../data/companies.json';

// Simulate a network delay
const DELAY = 1500; // 1.5 seconds

export const fetchCompanies = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Sometime simulate error (optional, but good for testing)
            const shouldFail = Math.random() < 0.05; // 5% chance of failure

            if (shouldFail) {
                reject(new Error("Failed to fetch companies data. Please try again."));
            } else {
                resolve(companies);
            }
        }, DELAY);
    });
};
