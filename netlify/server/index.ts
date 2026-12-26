// Netlify Server waits for the imported Express app to listen on PORT.
process.env.NODE_ENV = "production";
await import("../../server.ts");
