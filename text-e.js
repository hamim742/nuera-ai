const genAI = new GoogleGenerativeAI(process.env.GEMINI_AI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
const form = `
    <form action="/prompt" method="POST">
 <textarea className="textarea" name="prompt"></textarea>
    <button type="submit">Generate </button>
     </form>
    `;

//From
app.get("/prompt", async (req, res) => {
  res.send(form);
});

//Gemini AI
app.post("/prompt", async (req, res) => {
  let { prompt } = req.body;
  prompt = prompt + ". data will be returned as json. ";
  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const rerfe = text.split("```json\n")[1];
  console.log(rerfe);
  res.send({ data: rerfe, status: 200 });
  // res.send({ data: prompt, status: 200 });
});
