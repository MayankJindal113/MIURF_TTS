require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const model = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const queryGem = async (customStory) => {
  try {
    const customPrompt = `Write a personalized bedtime story in ${customStory.lang ?? ""} for a child aged ${customStory.age ?? ""}. The story should be ${customStory.tone ?? ""}, centered around ${customStory.character ?? ""}. It should subtly reflect the culture, places, or daily life in ${customStory.region ?? ""}, and revolve around the theme of${customStory.theme??""}. Keep the language age-appropriate, and make the story engaging and imaginative. The story should be brief enough to be read aloud in about ${customStory.duration ?? ""}.`;
        // If the customStory is "" ask it to add on its own
        // to make it randomised!:)
        // Restructure this promot:
        // First we send a key: value for the tweaks
        // Then we Write a prompt accordingly
        // just notifiying it to generate a 
        // story based upon the above aspects
    console.log(customPrompt);
    const response = await model.models.generateContent({
      model: "gemini-2.5-flash",
      contents: customPrompt,
    });
    const story = response.candidates[0].content.parts[0].text;
    return story;
  } catch (er) {
    console.log(er, "Couldn't query gemini");
  }
};
module.exports = queryGem;
