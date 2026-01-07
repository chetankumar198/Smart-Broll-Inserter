export function normalizeBrolls(brollFiles) {
  return brollFiles.map((file) => ({
    id: file.originalname.replace(/\.[^/.]+$/, ""),
    path: file.path
  }));
}
