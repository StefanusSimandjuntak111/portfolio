// Dependency-free Vercel serverless handler for the static contact form.
// Added to keep the form POST working on Vercel "static-only" deploys.

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ status: "error", error: `Method ${req.method} Not Allowed` });
    return;
  }

  let body = "";
  req.on("data", (chunk) => { body += chunk; });
  req.on("end", () => {
    let data = {};
    try { data = JSON.parse(body); } catch (e) {
      try { data = Object.fromEntries(new URLSearchParams(body)); } catch (e2) { /* ignore */ }
    }
    // Delivery seam: drop a real service here (email/SMS/backend).
    console.log("Contact received:", { name: data.name, email: data.email, message: data.message });

    res.status(200).json({ status: "ok", received: true });
  });
  req.on("error", () => res.status(400).json({ status: "error", error: "Bad request" }));
}
