// Sample AI token data
const aiTokens = [
    {
        id: 1,
        name: "AI Coin",
        symbol: "AIC",
        description: "An AI-powered token for decentralized finance",
        performance: "+12.5%",
        marketCap: "$50M",
        volume: "$2M"
    },
    {
        id: 2,
        name: "DeFi Brain",
        symbol: "DBR",
        description: "Token for AI-driven DeFi protocols",
        performance: "+8.2%",
        marketCap: "$30M",
        volume: "$1.5M"
    },
    {
        id: 3,
        name: "ML Finance",
        symbol: "MLF",
        description: "Machine learning based financial token",
        performance: "-3.1%",
        marketCap: "$25M",
        volume: "$1M"
    }
];

// Function to render token list
function renderTokenList() {
    const tokensContainer = document.getElementById('tokens');
    tokensContainer.innerHTML = '';

    aiTokens.forEach(token => {
        const tokenCard = document.createElement('div');
        tokenCard.className = 'token-card';
        tokenCard.innerHTML = `
            <div class="token-name">${token.name} (${token.symbol})</div>
            <div class="token-info">Description: ${token.description}</div>
            <div class="token-info">Performance: <span class="token-performance">${token.performance}</span></div>
            <div class="token-info">Market Cap: ${token.marketCap}</div>
            <div class="token-info">Volume: ${token.volume}</div>
        `;
        tokenCard.addEventListener('click', () => showTokenDetails(token));
        tokensContainer.appendChild(tokenCard);
    });
}

// Function to show token details
function showTokenDetails(token) {
    const detailsContainer = document.getElementById('details');
    detailsContainer.innerHTML = `
        <div class="detail-item">
            <span><strong>Name:</strong></span>
            <span>${token.name}</span>
        </div>
        <div class="detail-item">
            <span><strong>Symbol:</strong></span>
            <span>${token.symbol}</span>
        </div>
        <div class="detail-item">
            <span><strong>Description:</strong></span>
            <span>${token.description}</span>
        </div>
        <div class="detail-item">
            <span><strong>Performance:</strong></span>
            <span class="token-performance">${token.performance}</span>
        </div>
        <div class="detail-item">
            <span><strong>Market Cap:</strong></span>
            <span>${token.marketCap}</span>
        </div>
        <div class="detail-item">
            <span><strong>Volume:</strong></span>
            <span>${token.volume}</span>
        </div>
    `;
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    renderTokenList();
});