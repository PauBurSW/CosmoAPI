import express from "express";
import path from "path";
import fs from "fs"

import { NASA_API_KEY } from './config';

interface ApodResponse {
  date: string;
  explanation: string;
  hdurl?: string;
  media_type: 'image' | 'video';
  service_version: string;
  title: string;
  url: string;
}

const app = express();
const port = 8000;

async function getApod(date:String): Promise<String> {
    const baseUrl = `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}&date=${date}`;

    const response = await fetch(`${baseUrl}`);
    const data = (await response.json()) as ApodResponse;
    const image_url = data.url;
    const response_image = await fetch (`${image_url}`);
    const buffer = await response_image.arrayBuffer();
    const bufferView = new Uint8Array(buffer);
    fs.writeFile('picture.png', bufferView, (err) => {
        if (err) throw err;
            console.log('Image saved successfully!');
    });
    return image_url;
}


app.use(express.json());

const router = express.Router();
router.get('/apod/photos/:date', (req, res) => {
    res.send(getApod(req.params.date))
});
app.use('/', router);
app.listen(port, () => {
  console.log(`Test backend is running on port ${port}`);
});