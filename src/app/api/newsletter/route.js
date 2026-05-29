export async function POST(req) {
  try {
    const body = await req.json();

    await fetch(process.env.GOOGLE_SCRIPT_NEWSLETTER_URL, {
      method: "POST",
      body: JSON.stringify({
        ...body,
      }),
    });

    return Response.json({
      success: true,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}