import { createFFmpeg, fetchFile } from '@ffmpeg/ffmpeg';

class VideoProcessor {
  constructor() {
    this.ffmpeg = createFFmpeg({ 
      log: process.env.NODE_ENV === 'development' 
    });
    this.isLoaded = false;
  }

  async initialize() {
    if (!this.isLoaded) {
      await this.ffmpeg.load();
      this.isLoaded = true;
    }
  }

  // Trim Video
  async trimVideo(file, startTime, endTime) {
    await this.initialize();
    
    this.ffmpeg.FS('writeFile', 'input.mp4', await fetchFile(file));
    
    await this.ffmpeg.run(
      '-i', 'input.mp4', 
      '-ss', `${startTime}`, 
      '-to', `${endTime}`, 
      '-c', 'copy', 
      'output.mp4'
    );

    const data = this.ffmpeg.FS('readFile', 'output.mp4');
    return new Blob([data.buffer], { type: 'video/mp4' });
  }

  // Merge Multiple Videos
  async mergeVideos(files) {
    await this.initialize();
    
    // Write input files
    const inputFiles = files.map((file, index) => {
      const fileName = `input${index}.mp4`;
      this.ffmpeg.FS('writeFile', fileName, fetchFile(file));
      return fileName;
    });

    // Create input list file
    const listContent = inputFiles.map(file => `file '${file}'`).join('\n');
    this.ffmpeg.FS('writeFile', 'input.txt', listContent);

    // Merge videos
    await this.ffmpeg.run(
      '-f', 'concat', 
      '-safe', '0', 
      '-i', 'input.txt', 
      '-c', 'copy', 
      'output.mp4'
    );

    const data = this.ffmpeg.FS('readFile', 'output.mp4');
    return new Blob([data.buffer], { type: 'video/mp4' });
  }

  // Apply Filter
  async applyFilter(file, filterType) {
    await this.initialize();
    
    this.ffmpeg.FS('writeFile', 'input.mp4', await fetchFile(file));
    
    const filterMap = {
      grayscale: ['-vf', 'hue=s=0'],
      sepia: ['-vf', 'colorchannelmixer=.393:.769:.189:0:.349:.686:.168:0:.272:.534:.131'],
      vintage: ['-vf', 'curves=preset=vintage']
    };

    await this.ffmpeg.run(
      '-i', 'input.mp4', 
      ...filterMap[filterType] || [], 
      'output.mp4'
    );

    const data = this.ffmpeg.FS('readFile', 'output.mp4');
    return new Blob([data.buffer], { type: 'video/mp4' });
  }

  // Color Correction
  async adjustColor(file, brightness, contrast, saturation) {
    await this.initialize();
    
    this.ffmpeg.FS('writeFile', 'input.mp4', await fetchFile(file));
    
    await this.ffmpeg.run(
      '-i', 'input.mp4', 
      '-vf', `eq=brightness=${brightness}:contrast=${contrast}:saturation=${saturation}`, 
      'output.mp4'
    );

    const data = this.ffmpeg.FS('readFile', 'output.mp4');
    return new Blob([data.buffer], { type: 'video/mp4' });
  }

  // Speed Manipulation
  async changeSpeed(file, speed) {
    await this.initialize();
    
    this.ffmpeg.FS('writeFile', 'input.mp4', await fetchFile(file));
    
    await this.ffmpeg.run(
      '-i', 'input.mp4', 
      '-filter:v', `setpts=${1/speed}*PTS`, 
      '-filter:a', `atempo=${speed}`, 
      'output.mp4'
    );

    const data = this.ffmpeg.FS('readFile', 'output.mp4');
    return new Blob([data.buffer], { type: 'video/mp4' });
  }
}

export default new VideoProcessor();