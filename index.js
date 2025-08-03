// const status = require ('express-status-monitor');
require('dotenv').config();
const express = require("express");
const app = express();
const  queryGem = require('./text/geminiStream');
const audioGenerate = require('./audio/voice');
const googleAuthHandler = require('./auth/handleGoogleAuth');

app.get('/', (req, res) => {
  // send a button to redirect to /auth/google
  res.send('<h1>Welcome to the Bed-Time Stories API!</h1><p>Use <a href="/auth/google">button</a> to authenticate with Google.</p>');
});

app.use('/auth', googleAuthHandler);


app.get('/success', async(req, res)=>{
      try {
    res.send("Welcome To Bed-Time Stories :)");
  } catch (error) {
    res.status(500).send("Something went wrong while calling the API.");
  }
});
app.get('/fail', async(req, res)=>{
      try {
    res.send("Login was failed :)");
  } catch (error) {
    res.status(500).send("Something went wrong while calling the API.");
  }
});

app.get('/api', async(req, res)=>{
  try{
    let customStory={
      region: "Scotland",
      character: "fairy",
      lang: "English",
      duration: "10 seconds",
      theme: "magical and calming",
      age: "10",
      tone:"calming"
    };
    const story = await queryGem(customStory);
    console.log("Story generated:", story);
    // const storyLink = await audioGenerate(story, customStory);
    // res.send(`The story is accessible here! Good Night! Don't let the bed bugs bite! Link: ${storyLink}`);
  }catch(err){
    res.status(500).send("Something went wrong while fetching the data from Gemini");
  }
})

app.listen(process.env.PORT,()=>{
    console.log("Yo wassup! ur bro's listenin on", process.env.PORT );
});