const { GoogleGenerativeAI } = require('@google/generative-ai');

async function test() {
  const genAI = new GoogleGenerativeAI('AIzaSyCYMFuZt3YSYOS7ojvILGftK_POVvP7fsg');
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    await model.generateContent("hello");
    console.log("gemini-1.5-flash WORKS");
  } catch(e) {
    console.error("gemini-1.5-flash FAILED:", e.message);
  }
}

test();
