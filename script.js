const apiKey = 'YWvdLW7jXpsgLUG2fqvfU2jHwY5yYH';  // Your API key
const baseCurrency = 'USD';  // Base currency
const targetCurrencies = ['EUR', 'GBP', 'JPY', 'CAD', 'AUD'];  // Currencies to display

async function fetchRates() {
    const ratesDiv = document.getElementById('rates');
    ratesDiv.innerHTML = 'Loading rates...';
    
    try {
        const promises = targetCurrencies.map(async (currency) => {
            const response = await fetch(`https://www.amdoren.com/api/currency.php?api_key=${apiKey}&from=${baseCurrency}&to=${currency}&amount=1`);
            const data = await response.json();
            if (data.error) {
                throw new Error(data.error.message);
            }
            return { currency, rate: data.amount };
        });
        
        const results = await Promise.all(promises);
        ratesDiv.innerHTML = results.map(result => 
            `<div class="rate">${baseCurrency} to ${result.currency}: ${result.rate}</div>`
        ).join('');
    } catch (error) {
        ratesDiv.innerHTML = `Error fetching rates: ${error.message}`;
    }
}

// Load rates on page load
window.onload = fetchRates;

// Refresh button
document.getElementById('refreshBtn').addEventListener('click', fetchRates);
