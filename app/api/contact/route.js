export async function POST(request) {
  try {
    const body = await request.json();
    const timestamp = new Date().toISOString();

    // In a production scenario you'd forward to a CRM, Slack, or email service.
    console.info("[Adcraze Lead]", timestamp, body);

    return new Response(
      JSON.stringify({ success: true, receivedAt: timestamp }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("[Adcraze Lead Error]", error);
    return new Response(JSON.stringify({ success: false }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
