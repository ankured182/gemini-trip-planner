const { getLandmarks } = require('./researcher');
const { estimateCost } = require('./budgeter');

/**
 * Main coordinator script to run the travel planning pipeline.
 */
async function main() {
    // Read the city from command line arguments or default to Tokyo
    const cityName = process.argv[2] || 'Tokyo';
    console.log(`\n=== Starting Trip Planner for: ${cityName} ===\n`);
    
    try {
        // Step 1: Researcher Agent finds the landmarks
        const landmarks = await getLandmarks(cityName);
        console.log(`\nMust-visit landmarks:\n${landmarks}\n`);
        console.log(`---`);

        // Step 2: Budgeter Agent estimates the costs based on those landmarks
        const budgetEstimate = await estimateCost(landmarks);
        console.log(`\nEstimated Budget Breakdown (USD):\n${budgetEstimate}\n`);
        console.log(`=== Trip Planning Complete ===\n`);

    } catch (error) {
        console.error('\n[Error] The trip planning process failed:', error.message);
        console.error('Make sure you have authenticated with Google Cloud and set up your project/location credentials properly.');
    }
}

// Execute the main sequence
main();
