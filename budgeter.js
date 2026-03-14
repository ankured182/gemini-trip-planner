const { VertexAI } = require('@google-cloud/vertexai');

/**
 * An agent that takes landmarks and estimates the total cost in USD for a one-day visit.
 * @param {string} landmarks
 * @returns {Promise<string>}
 */
async function estimateCost(landmarks) {
    // Make sure to set these environment variables, or replace with your actual GCP Project ID / Location
    const project = 'titanium-vigil-470905-d2';
    const location = 'asia-southeast1';
    console.log(`[Budgeter] Using Project: ${project}, Location: ${location}`);

    const vertexAI = new VertexAI({ project, location });
    const generativeModel = vertexAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
    });

    const prompt = `You are an expert travel budgeter. Estimate the total cost in USD for a one-day visit to the following landmarks: ${landmarks}. Provide a short breakdown of the costs (tickets, transport, meals) and a final estimated total cost.`;

    console.log(`[Budgeter] Estimating budget for: ${landmarks}...`);
    
    const request = {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
    };
    
    const resp = await generativeModel.generateContent(request);
    
    // Extract the text content from the response
    const costEstimate = resp.response.candidates[0].content.parts[0].text.trim();
    return costEstimate;
}

module.exports = { estimateCost };
