/** The chat is on only when both variables are set. The page reads them when it is built: redeploy after a change. */
export const chatModel = process.env.OPENROUTER_API_KEY ? process.env.CHAT_MODEL || "" : "";
