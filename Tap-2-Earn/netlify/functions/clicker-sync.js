\
  const { readUsers, writeUsers, verifyToken } = require('./_lib');

  exports.handler = async function(event, context) {
    if(event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
    const auth = event.headers.authorization || event.headers.Authorization;
    const userId = verifyToken(auth);
    if(!userId) return { statusCode:401, body: JSON.stringify({ error: 'Unauthorized' }) };
    let body;
    try { body = JSON.parse(event.body); } catch(e){ return { statusCode:400, body: 'Invalid JSON' }; }
    const { action, amount } = body; // action: 'tap'|'sync', amount: number
    const users = readUsers();
    const user = users.find(u => u.id == String(userId));
    if(!user) return { statusCode:404, body: JSON.stringify({ error: 'User not found' }) };
    if(action === 'tap'){
      user.score = (user.score || 0) + (Number(amount) || 1);
    } else if(action === 'sync'){
      // replace score if provided and larger
      if(typeof amount === 'number') user.score = amount;
    } else {
      return { statusCode:400, body: JSON.stringify({ error: 'Unknown action' }) };
    }
    writeUsers(users);
    return { statusCode:200, body: JSON.stringify({ success: true, user }) };
  };
