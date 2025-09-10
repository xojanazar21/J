\
  const { readUsers, writeUsers, makeToken } = require('./_lib');

  exports.handler = async function(event, context) {
    if(event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
    let body;
    try { body = JSON.parse(event.body); } catch(e){ return { statusCode:400, body: 'Invalid JSON' }; }
    const { telegram_id, first_name, last_name, username, referred_by } = body;
    if(!telegram_id) return { statusCode:400, body: 'telegram_id required' };

    const users = readUsers();
    let user = users.find(u => u.id == String(telegram_id));
    const isFirst = !user;
    if(!user){
      user = {
        id: String(telegram_id),
        username: username || first_name || ('user'+telegram_id),
        first_name: first_name || '',
        last_name: last_name || '',
        score: 0,
        boosters: [],
        referred_by: referred_by || null,
        created_at: new Date().toISOString()
      };
      users.push(user);
      writeUsers(users);
    } else {
      // update basic info
      user.username = username || user.username;
      user.first_name = first_name || user.first_name;
      user.last_name = last_name || user.last_name;
      writeUsers(users);
    }

    const token = makeToken(user.id);
    return {
      statusCode: 200,
      body: JSON.stringify({ token, first_login: isFirst })
    };
  };
