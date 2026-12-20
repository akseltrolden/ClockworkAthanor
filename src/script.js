const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let font;
let story;

async function init() {
  try {
    // Start both fetches simultaneously and wait for both to finish
    const [imgResponse, storyResponse] = await Promise.all([
      fetch("./fonts/alphahex.png"),
      fetch("./story/story.json")
    ]);

    if (!imgResponse.ok) {
      throw new Error(`Could not load alphahex.png: ${imgResponse.status}`);
    }
    if (!storyResponse.ok) {
      throw new Error(`Could not load story.json: ${storyResponse.status}`);
    }

    // Decode the image blob and parse the JSON simultaneously
    const imgBlob = await imgResponse.blob();
    [font, story] = await Promise.all([
      createImageBitmap(imgBlob),
      storyResponse.json()
    ]);

    // Safe to render now that both 'font' and 'story' are ready
    render();
  } catch (error) {
    console.error("Error loading assets:", error);
  }
}

function choose(c) {

}

function render() {
  // Clear canvas before redrawing new frames
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  console.log(story.choices.a);
  ctx.drawImage(font, 10, 10);
  
  // Do NOT call font.close() here if you plan to call render() again later!
}

init();
