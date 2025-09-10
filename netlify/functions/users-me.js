\
  const { readUsers, verifyToken } = require('./_lib');

  exports.handler = async function(event, context) {
    if(event.httpMethod !== 'GET') return { statusCode: 405, body: 'Method Not Allowed' };
    const auth = event.headers.authorization || event.headers.Authorization;
    const userId = verifyToken(auth);
    if(!userId) return { statusCode:401, body: JSON.stringify({ error: 'Unauthorized' }) };
    const users = readUsers();
    const user = users.find(u => u.id == String(userId));
    if(!user) return { statusCode:404, body: JSON.stringify({ error: 'User not found' }) };
    return { statusCode:200, body: JSON.stringify(user) };
  };
