const { ObjectId } = require("mongodb");
const { db } = require("../connectDB/connect");
const { getImgUrl } = require("../connectDB/getImgUrl");
const { imgData } = require("../connectDB/ImageData");
const paintingsCollection = db.collection("paitings");

const paitings = async (req, res) => {
  const result = await paintingsCollection.find().toArray();
  res.send(result);
};

const paitingsDetails = async (req, res) => {
  const id = req.params.id;
  console.log(id);
  const query = { _id: new ObjectId(id) };
  const result = await paintingsCollection.findOne(query);
  console.log(result);
  res.send(result);
};

const paintingsGenerate = async (req, res) => {
  const { prompt, category, type } = req.body;
  const em = req.query;
  const finalPrompt = `Generate a beutiful ${type} ${category} painting about ${prompt}`;
  console.log(finalPrompt)
  const buffer = await imgData({ finalPrompt });
  const data = await getImgUrl({ buffer, prompt });
  const paintingsData = {
    title: data?.data.title,
    prompt,
    email: em?.email,
    category,
    type,
    thumb: data?.data.thumb.url,
    url: data?.data.url,
    medium_url: data?.data.medium.url,
    detail: prompt,
    date: new Date(),
  };
  const result = await paintingsCollection.insertOne(paintingsData);
  res.send(result);
};
module.exports = { paitings, paitingsDetails, paintingsGenerate };
