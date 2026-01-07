import multer from "multer";

const upload = multer({ dest: "src/data/uploads/" });

export const uploadFields = upload.fields([
  { name: "aroll", maxCount: 1 },
  { name: "brolls", maxCount: 10 }
]);
