require('dotenv').config();
const axios = require('axios');
const pairs = require('../lib');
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

module.exports  = audioGenerate;