// import { z } from "zod";
// import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
// import { Anthropic } from "@anthropic-ai/sdk";

// const anthropic = new Anthropic({
//   apiKey: process.env.ANTHROPIC_API_KEY,
// });

export const generationRouter = {
  // Mock tRPC router definition
  // In a real app this would use createTRPCRouter
  generateResponse: async ({ input }: { input: { tenderId: string, section: string } }) => {
    // 1. Fetch Tender + Requirements from DB
    // 2. Fetch Company Profile + Docs from DB
    // 3. Construct massive prompt for Claude 3 Opus/Sonnet
    
    /*
    const response = await anthropic.messages.create({
      model: "claude-3-sonnet-20240229",
      max_tokens: 4000,
      system: "You are an expert government tender writer specializing in the construction and trades industry...",
      messages: [
        {
          role: "user",
          content: `Write the ${input.section} for this tender. Use the following company profile: ...`
        }
      ]
    });
    
    // 4. Save response to DB
    return response.content[0].text;
    */

    return "Mock generated response based on Anthropic API";
  }
};
