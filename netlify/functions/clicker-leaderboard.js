\
  const { readUsers } = require('./_lib');

  exports.handler = async function(event, context) {
    if(event.httpMethod !== 'GET') return { statusCode: 405, body: 'Method Not Allowed' };
    const users = readUsers();
    const sorted = users.slice().sort((a,b)=> (b.score||0)-(a.score||0));
    return { statusCode:200, body: JSON.stringify({ leaderboard: sorted.slice(0,50) }) };
  };
