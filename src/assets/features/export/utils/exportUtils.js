import { saveAs } from 'file-saver';

class ExportManager {
  constructor() {
    this.supportedFormats = [
      { 
        name: 'MP4 (High Quality)', 
        extension: 'mp4', 
        preset: {
          width: 1920,
          height: 1080,
          bitrate: '10000k'
        }
      },
      { 
        name: 'MP4 (Web Optimized)', 
        extension: 'mp4', 
        preset: {
          width: 1280,
          height: 720,
          bitrate: '5000k'
        }
      },
      { 
        name: 'WebM (Web Streaming)', 
        extension: 'webm', 
        preset: {
          width: 1280,
          height: 720,
          bitrate: '4000k'
        }
      }
    ];

    this.socialMediaPresets = [
      {
        platform: 'YouTube',
        width: 1920,
        height: 1080,
        aspectRatio: '16:9',
        maxDuration: 900 // 15 minutes
      },
      {
        platform: 'Instagram Reels',
        width: 1080,
        height: 1920,
        aspectRatio: '9:16',
        maxDuration: 90 // 90 seconds
      },
      {
        platform: 'TikTok',
        width: 1080,
        height: 1920,
        aspectRatio: '9:16',
        maxDuration: 60 // 60 seconds
      }
    ];
  }

  async exportVideo(videoBlob, options = {}) {
    const {
      format = 'mp4',
      quality = 'high',
      platform = null
    } = options;

    // Select appropriate preset
    const formatPreset = this.supportedFormats.find(f => f.extension === format);
    const platformPreset = platform 
      ? this.socialMediaPresets.find(p => p.platform === platform)
      : null;

    try {
      // Use FFmpeg for advanced export
      const ffmpeg = createFFmpeg({ log: true });
      await ffmpeg.load();

      // Write input file
      ffmpeg.FS('writeFile', 'input.mp4', await fetchFile(videoBlob));

      // Prepare export command
      const exportCommand = [
        '-i', 'input.mp4',
        '-vf', `scale=${platformPreset?.width || formatPreset.preset.width}:${platformPreset?.height || formatPreset.preset.height}`,
        '-b:v', formatPreset.preset.bitrate,
        'output.' + format
      ];

      // Run FFmpeg export
      await ffmpeg.run(...exportCommand);

      // Read exported file
      const exportedData = ffmpeg.FS('readFile', `output.${format}`);
      const exportedBlob = new Blob([exportedData.buffer], { type: `video/${format}` });

      // Trigger download
      saveAs(exportedBlob, `exported_video.${format}`);

      return exportedBlob;
    } catch (error) {
      console.error('Video export failed', error);
      throw error;
    }
  }

  async shareToSocialMedia(videoBlob, platform) {
    // Placeholder for social media sharing
    // In a real app, this would use platform-specific APIs
    const platformPreset = this.socialMediaPresets.find(p => p.platform === platform);
    
    if (!platformPreset) {
      throw new Error('Unsupported platform');
    }

    // Export video with platform-specific settings
    return this.exportVideo(videoBlob, { 
      platform, 
      format: 'mp4' 
    });
  }
}

export default new ExportManager();