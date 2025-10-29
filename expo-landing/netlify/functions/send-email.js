const { Resend } = require('resend');

exports.handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  
  try {
    const data = JSON.parse(event.body);
    
    await resend.emails.send({
      from: 'Expo Leads <quotes@quotes.marqueelavs.com>',
      to: 'info@marqueelavs.com',
      subject: 'Wedding Date Hold - Happily Ever Expo',
      html: `
        <h2>New Wedding Date Hold Request</h2>
        <p><strong>Source:</strong> Happily Ever Expo - Sea Crest Hotel, Falmouth, MA</p>
        <hr>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Wedding Date:</strong> ${data.weddingDate}</p>
        <p><strong>Venue:</strong> ${data.venue || 'Not specified'}</p>
        <hr>
        <p><em>This customer is securing their 48-hour hold with the $250 refundable deposit.</em></p>
      `
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to send email' })
    };
  }
};