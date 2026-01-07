import ffmpeg from "fluent-ffmpeg";
import ffmpegPath from "ffmpeg-static";

ffmpeg.setFfmpegPath(ffmpegPath);

export function extractAudio(videoPath, outputPath) {
  return new Promise((resolve, reject) => {
    ffmpeg(videoPath)
      .outputOptions("-y")
      .output(outputPath)
      .noVideo()
      .audioCodec("pcm_s16le")
      .on("end", resolve)
      .on("error", reject)
      .run();
  });
}

export function extractFrames(videoPath, outputDir, fps = 1) {
  return new Promise((resolve, reject) => {
    ffmpeg(videoPath)
      .output(path.join(outputDir, "frame_%04d.png"))
      .fps(fps)
      .on("end", resolve)
      .on("error", reject)
      .run();
  });
}