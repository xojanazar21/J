\
  const fs = require('fs');
  const path = require('path');
  const DATA_DIR = path.join(process.cwd(), 'netlify', 'data');
  const USERS_FILE = path.join(DATA_DIR, 'users.json');

  function readUsers(){
    try {
      const txt = fs.readFileSync(USERS_FILE, 'utf-8');
      return JSON.parse(txt || '[]');
    } catch(e){
      return [];
    }
  }

  function writeUsers(users){
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
      return true;
    } catch(e){ return false; }
  }

  function makeToken(id){
    return 'demo:'+String(id);
  }

  function verifyToken(authHeader){
    if(!authHeader) return null;
    const m = authHeader.match(/Bearer\s+(.+)/i);
    if(!m) return null;
    const token = m[1];
    if(!token.startsWith('demo:')) return null;
    return token.slice(5);
  }

  module.exports = { readUsers, writeUsers, makeToken, verifyToken };
