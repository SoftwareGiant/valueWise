export async function POST(req) {
  try {
    const body = await req.json();

    const response = await fetch(
      process.env.GOOGLE_SCRIPT_URL,
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    );

    const data = await response.text();

    return Response.json({
      success: true,
      data,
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