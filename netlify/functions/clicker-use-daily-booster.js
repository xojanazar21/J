\
  const { readUsers, writeUsers, verifyToken } = require('./_lib');

  exports.handler = async function(event, context) {
    if(event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
    const auth = event.headers.authorization || event.headers.Authorization;
    const userId = verifyToken(auth);
    if(!userId) return { statusCode:401, body: JSON.stringify({ error: 'Unauthorized' }) };
    let body;
    try { body = JSON.parse(event.body); } catch(e){ return { statusCode:400, body: 'Invalid JSON' }; }
    const { boosterType } = body;
    const users = readUsers();
    const user = users.find(u => u.id == String(userId));
    if(!user) return { statusCode:404, body: JSON.stringify({ error: 'User not found' }) };
    // naive: add small score for daily use
    user.score = (user.score||0) + 10;
    writeUsers(users);
    return { statusCode:200, body: JSON.stringify({ success:true, user }) };
  };
