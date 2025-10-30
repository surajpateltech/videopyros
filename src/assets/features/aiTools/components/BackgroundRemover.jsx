import React, { useState, useRef } from 'react';
import * as bodySegmentation from '@tensorflow-models/body-segmentation';
import * as tf from '@tensorflow/tfjs';

const BackgroundRemover = ({ videoFile, onBackgroundRemoved }) => {
  const [processing, setProcessing] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const removeBackground = async () => {
    setProcessing(true);
    try {
      // Load the body segmentation model
      const model = await bodySegmentation.createSegmenter(
        bodySegmentation.SupportedModels.MediaPipeSelfieSegmentation,
        {
          runtime: 'mediapipe',
          modelType: 'general'
        }
      );

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      video.addEventListener('loadedmetadata', async () => {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const processFrame = async () => {
          if (video.paused || video.ended) return;

          // Perform segmentation
          const segmentation = await model.segmentPeople(video);
          
          // Draw original video
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          
          // Get image data
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imageData.data;

          // Process segmentation mask
          for (let i = 0; i < data.length; i += 4) {
            // Check if pixel is part of person
            const maskValue = segmentation.mask.data[i / 4];
            
            if (maskValue < 0.5) {
              // Background pixel - make transparent
              data[i + 3] = 0;
            }
          }

          // Put modified image data back
          ctx.putImageData(imageData, 0, 0);

          // Continue processing
          requestAnimationFrame(processFrame);
        };

        // Start processing
        processFrame();
      });

      // Convert canvas to blob when processing is complete
      canvas.toBlob((blob) => {
        onBackgroundRemoved(blob);
        setProcessing(false);
      });

    } catch (error) {
      console.error('Background removal failed', error);
      setProcessing(false);
    }
  };

  return (
    <div className="background-remover">
      <video 
        ref={videoRef} 
        src={URL.createObjectURL(videoFile)} 
        style={{ display: 'none' }}
      />
      <canvas ref={canvasRef} />
      <button 
        onClick={removeBackground} 
        disabled={processing}
      >
        {processing ? 'Processing...' : 'Remove Background'}
      </button>
    </div>
  );
};

export default BackgroundRemover;