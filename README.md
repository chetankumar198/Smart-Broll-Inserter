   <!-- Smart B-Roll Inserter -->
Smart B-Roll Inserter is a tool that automatically suggests where B-roll clips can be inserted into
talking-head (UGC-style) videos to enhance visual engagement without disrupting narration.


   <!-- What's in This Repository -->

Backend (Node.js): Video processing, transcription, and B-roll matching logic.

Frontend (React): Upload videos, view transcripts, B-roll suggestions, and export JSON.

  <!-- Setup Requirements -->

1 Node.js v18 or later
2 ffmpeg or ffmpeg-static
3 OpenAI API key

  <!-- Running the Backend -->

.Navigate to Backend folder ® npm install ® npm run dev

Runs at http://localhost:4000 | Health: GET /api/plan/health

  <!-- Running the Frontend -->

Navigate to Frontend folder ® npm install ® npm run dev

Runs at http://localhost:5173

  <!-- UI Capabilities -->
1 Upload A-roll video
2 Upload optional B-roll clips
3 Generate timestamped transcript
4 View B-roll insertion suggestions
5 Export timeline JSON

  <!-- Environment Variables -->
Create a .env file in Backend directory with OPENAI_API_KEY.

 <!-- Output Artifacts -->
The main output is a timeline JSON containing transcript segments, suggested B-roll insertions,
confidence scores, accuracy labels, and explanations.

 <!-- Design Decisions -->

1 B-roll is not forced into every segment
2 Explainable confidence-based matching logic
3 Simple, clarity-focused UI
4 Clear fallback behavior when no B-roll fits

  <!-- Future Improvements -->
1 Shot-length optimization
2 Visual similarity matching
3 Automatic B-roll trimming
4 Editor export support
5 Multilingual transcription