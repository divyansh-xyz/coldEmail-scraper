const fs = require('fs');

async function download() {
  const url = "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzBmZjY3MzA4ZWFhNTQzOGE4NGI1NGI2NGU5OTZmNGQ3EgsSBxC3o-v38AoYAZIBJAoKcHJvamVjdF9pZBIWQhQxMjAxOTQxOTM2NDY4MjkyODY4NA&filename=&opi=96797242";
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    fs.mkdirSync('htmlOutput', { recursive: true });
    fs.writeFileSync('htmlOutput/landing.html', text);
    console.log("Downloaded successfully! Start:");
    console.log(text.slice(0, 500));
  } catch (err) {
    console.error(err);
  }
}

download();
