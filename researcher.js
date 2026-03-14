const { VertexAI } = require('@google-cloud/vertexai');

/**
 * An agent that takes a city name and returns 3 must-visit landmarks.
 * @param {string} cityName
 * @returns {Promise<string>}
 */
async function getLandmarks(cityName) {
    // Make sure to set these environment variables, or replace with your actual GCP Project ID / Location
    const project =  'titanium-vigil-470905-d2';
    const location = 'asia-southeast1';
    console.log(`[Researcher] Using Project: ${project}, Location: ${location}`);

    const vertexAI = new VertexAI({ project, location });
    const generativeModel = vertexAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
    });

    const prompt = `You are an expert travel researcher. What are exactly 3 must-visit landmarks in ${cityName}? Provide only the names of the landmarks as a simple comma-separated list.`;

    console.log(`[Researcher] Finding landmarks for: ${cityName}...`);
    
    const request = {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
    };
    
    const resp = await generativeModel.generateContent(request);
    
    // Extract the text content from the response
    const landmarks = resp.response.candidates[0].content.parts[0].text.trim();
    return landmarks;
}

module.exports = { getLandmarks };
