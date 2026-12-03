// Design-approval preview: the homepage and healthcheck require no database.
export function GET() {
  return Response.json({ ok: true, mode: "homepage-preview" });
}
