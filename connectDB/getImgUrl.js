const Hosting = `https://api.imgbb.com/1/upload?key=${process.env.API_KEY}`;
const getImgUrl = async ({ buffer, prompt }) => {
    console.log(prompt, "lllcccl");
  const imgData = new FormData();
  imgData.append(
    "image",
    new Blob([buffer], { type: "image/png" }),
    `${prompt}.png`
  );
  const response = await fetch(Hosting, {
    method: "POST",
    body: imgData,
  });
  const data = await response.json();
//   console.log(data);
  return data;
};

module.exports = { getImgUrl };
