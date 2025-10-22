export async function onRequest(context) {
    if (context.request.method !== 'POST') {
        return new Response('Method Not Allowed', { status: 405 });
    }

    const { request, env } = context;
    const formData = await request.formData();
    const name = formData.get('name');
    const email = formData.get('email');
    const attendance = formData.get('attendance');
    const guests = formData.get('guests');

    // Basic validation
    if (!name || !email || !attendance) {
        return new Response('Missing required fields', { status: 400 });
    }

    const rsvpData = {
        name,
        email,
        attendance,
        guests,
        timestamp: new Date().toISOString(),
    };

    // In a real application, you would store this data in Cloudflare KV or another database.
    // For this example, we'll just log it.
    console.log('RSVP Data:', rsvpData);

    // We will use Cloudflare KV to store the data
    await env.RSVP.put(email, JSON.stringify(rsvpData));

    return new Response(JSON.stringify({ success: true }), {
        headers: { 'Content-Type': 'application/json' },
    });
}
