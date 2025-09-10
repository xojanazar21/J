\
  const { readUsers, writeUsers, verifyToken } = require('./_lib');

  exports.handler = async function(event, context) {
    if(event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
    const auth = event.headers.authorization || event.headers.Authorization;
    const userId = verifyToken(auth);
    if(!userId) return { statusCode:401, body: JSON.stringify({ error: 'Unauthorized' }) };
    let body;
    try { body = JSON.parse(event.body); } catch(e){ return { statusCode:400, body: 'Invalid JSON' }; }
    const { boosterType, price } = body;
    const users = readUsers();
    const user = users.find(u => u.id == String(userId));
    if(!user) return { statusCode:404, body: JSON.stringify({ error: 'User not found' }) };
    // naive purchase: deduct price if enough score
    if(typeof price === 'number' && (user.score||0) < price) return { statusCode:400, body: JSON.stringify({ error: 'Not enough score' }) };
    if(typeof price === 'number') user.score -= price;
    user.boosters = user.boosters || [];
    user.boosters.push({ type: boosterType, bought_at: new Date().toISOString() });
    writeUsers(users);
    return { statusCode:200, body: JSON.stringify({ success:true, user }) };
  };
