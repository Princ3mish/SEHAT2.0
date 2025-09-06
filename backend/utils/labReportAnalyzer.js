import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const labReportAnalyzer = async (reportText) => {
    const model = genAI.getGenerativeModel({ model: "models/gemini-2.0-flash" });
    
    const prompt = `You are an expert medical AI assistant. Analyze the provided lab report data and generate a personalized, comprehensive analysis.

INSTRUCTIONS:
- Generate unique analysis based on the specific data provided
- If data is limited or unclear, work with what's available and provide educational insights
- Explain medical terms in simple language
- Provide specific recommendations based on the actual data
- Make each response unique and tailored to the individual report

Lab Report Data: ${reportText}

Provide a detailed analysis covering:
- Key findings from the actual data
- Explanation of test results in simple terms
- Health recommendations based on these specific results
- Important medical disclaimer

Generate a complete, personalized analysis now.`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        console.log("Lab Report Analysis Generated:", response.text().substring(0, 100) + "...");
        return response.text().trim();
    } catch (error) {
        console.error("Error in lab report analysis:", error);
        throw new Error("Failed to analyze lab report");
    }
}
