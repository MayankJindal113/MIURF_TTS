require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");
const pairs = require('../lib');

const model = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


const audioGenerate = async(story, customStory)=>{

let data = {
  text: story,
  voiceId: "en-US-terrell", // Customize according to region
  style: "", // theme and tone based!
  // Customize the audio according to the tone of the story
};
const {
    region,
    character,
    lang,
    duration,
    theme,
    age,
    tone
} = customStory;

data.voiceId = pairs[lang][region];

try{
  const response = await axios.post("https://api.murf.ai/v1/speech/generate", data, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "api-key": process.env.MURF_API_KEY,
      style: "",
    },
  });
  console.log(response.data.audioFile,"the audio file is accessible here");
  return (response.data.audioFile);
}
catch(err){
  console.error(err,"The audio file couldn't be loaded");
}
}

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
    const response = await model.models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: customPrompt,
    });
    for await (const chunk of response) {
      const story = chunk?.candidates[0]?.content?.parts[0]?.text;
      audioGenerate(story, customStory);
    }
    return story;
  } catch (er) {
    console.log(er, "Couldn't query gemini");
  }
};
module.exports = queryGem;
