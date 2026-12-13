// Prices are for demonstration purposes and may not reflect actual Gemini API pricing.
// Based on characters as a proxy for tokens.
const INPUT_PRICE_PER_1000_CHARS = 0.0001; // Example price for gemini-2.5-flash input
const OUTPUT_PRICE_PER_1000_CHARS = 0.0003; // Example price for gemini-2.5-flash output

/**
 * Calculates the estimated cost of a Gemini API call based on character count.
 * @param inputText The text sent to the model.
 * @param outputText The text received from the model.
 * @returns The estimated cost in USD.
 */
export function calculateCost(inputText: string, outputText: string): number {
  const inputCost = (inputText.length / 1000) * INPUT_PRICE_PER_1000_CHARS;
  const outputCost = (outputText.length / 1000) * OUTPUT_PRICE_PER_1000_CHARS;
  return inputCost + outputCost;
}
