import express from "express";
import fs from "fs"

interface ApodResponse {
  date: string;
  explanation: string;
  hdurl?: string;
  media_type: 'image' | 'video';
  service_version: string;
  title: string;
  url: string;
}

interface DogImage {
    message: string;
    status: string;
}

const NASA_API_KEY = 'fbqasdvSkfZ5JcnmlJY1dQ9igRdB7TfHtwB6p7d7';


const app = express();
const port = 8000;

async function getApod(): Promise<String> {
    const baseUrl = `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`;

    const response = await fetch(`${baseUrl}`);
    const data = (await response.json()) as ApodResponse;
    const url = data.url;
    const response_image = await fetch (`${url}`);
    const buffer = await response_image.arrayBuffer();
    const bufferView = new Uint8Array(buffer);
    fs.writeFile('picture.png', bufferView, (err) => {
        if (err) throw err;
            console.log('Image saved successfully!');
    });
    return url;
}


app.use(express.json());

const router = express.Router();
router.get('/test', (req, res) => res.send(getApod()));
app.use('/', router);
app.listen(port, () => {
  console.log(`Test backend is running on port ${port}`);
});