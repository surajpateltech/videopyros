import * as speechRecognition from '@google-cloud/speech';

class CaptionGenerator {
  constructor() {
    // Initialize with Google Cloud credentials
    this.client = new speechRecognition.SpeechClient({
      keyFilename: process.env.GOOGLE_CLOUD_KEY_PATH
    });
  }

  async generateCaptions(audioFile) {
    const audio = {
      content: fs.readFileSync(audioFile).toString('base64')
    };

    const config = {
      encoding: 'LINEAR16',
      sampleRateHertz: 16000,
      languageCode: 'en-US'
    };

    const request = {
      audio,
      config
    };

    try {
      const [response] = await this.client.recognize(request);
      
      return response.results
        .map(result => result.alternatives[0].transcript)
        .join(' ');
    } catch (error) {
      console.error('Caption generation failed', error);
      return '';
    }
  }

  formatCaptions(transcript, videoDuration) {
    // Basic caption formatting
    const words = transcript.split(' ');
    const captionInterval = videoDuration / words.length;

    return words.map((word, index) => ({
      text: word,
      start: index * captionInterval,
      end: (index + 1) * captionInterval
    }));
  }
}

export default new CaptionGenerator();