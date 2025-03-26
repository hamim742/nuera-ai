const imgData = async ({ finalPrompt }) => {
  // const { prompt } = req.body;
  const form = new FormData();
  console.log(finalPrompt, "llll");
  form.append("prompt", finalPrompt);

  const response = await fetch("https://clipdrop-api.co/text-to-image/v1", {
    method: "POST",
    headers: {
      "x-api-key": process.env.IMG_API,
    },
    body: form,
  });
  const buffer = await response.arrayBuffer();
  return buffer;
};

module.exports = {imgData}