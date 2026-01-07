export async function generatePlan(file) {
  const formData = new FormData();
  formData.append("aroll", file);

  const response = await fetch("http://localhost:4000/api/plan/generate", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to generate plan");
  }

  return response.json();
}
