import validator from 'validator'
import { getDBConnection } from '../db/db.js'
import console from 'node:console'
import bcrypt from 'bcrypt'

export async function registerUser(req, res) {

  let { name, email, username, password } = req.body

  if ( !name || !email || !username || !password ) {

    return res.status(400).json({ error: 'All fields are required.' })

  }

  name = name.trim()
  email = email.trim()
  username = username.trim()

  if (!/^[a-zA-Z0-9_-]{1,20}$/.test(username)) {

    return res.status(400).json({ error: 'Username must be 1–20 characters, using letters, numbers, _ or -.' })

  }

  if (!validator.isEmail(email)) {

    return res.status(400).json({ error: 'Invalid email format' })

  }

  console.log(req.body)
  try{
    const db= await getDBConnection();
    const existing = await db.get('SELECT id FROM users WHERE email = ? OR username = ?', 
      [email, username])
      if (existing) {
      return res.status(400).json({ error: 'Email or username already in use.' })
    }
    /* PASSWORD HASHING APPLY */
   const password=req.body.password;
   const hashedPassword = await bcrypt.hash(password, 10);
    const result = await db.run('INSERT INTO users (name, email, username, password) VALUES (?, ?, ?, ?)', [name, email, username, hashedPassword ])

    // Save session for newly registered user
    req.session.userId = result.lastID
    
    res.status(201).json({ message: 'User registered'})
 }
  catch(err){
    console.error('Registration error:', err.message);
    res.status(500).json({ error: 'Registration failed. Please try again.' })
  }
}

// ===== Login User =====
export async function loginUser(req, res) {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' })
  }

  try {
    const db = await getDBConnection()
    const user = await db.get('SELECT id, name, password FROM users WHERE username = ?', [username])

    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password.' })
    }

    const isValid = await bcrypt.compare(password, user.password)

    if (!isValid) {
      return res.status(401).json({ error: 'Invalid username or password.' })
    }

    // Save session
    req.session.userId = user.id

    res.json({ message: 'Login successful', name: user.name })
  } catch (err) {
    console.error('Login error:', err.message)
    res.status(500).json({ error: 'Login failed. Please try again.' })
  }
}

/* Logout user */
// export async function logoutUser(req, res) {
//   req.session.destroy((err)=>{
//     if(err){
//       res.json({massage:'Logged out' })
//     }

// }
export async function logoutUser(req, res) {

  req.session.destroy((err) => {

    if (err) {
      console.error("Logout error:", err);

      return res.status(500).json({
        error: "Failed to logout."
      });
    }

    res.status(200).json({
      message: "Logged out"
    });

  });

}

// const password = 'skywalker96'

// const hashed = await bcrypt.hash(password, 10)
// console.log(hashed)

// const userInDb = {
//   name: 'Luke Skywalker',
//   password: '$2b$10$pyzxk19lHZbx/aGmjbVGeOswnmX7lwxnDg2RQUhnOSMhFeRYaXtSq'
// } 

// const loginAttempt = {
//   name: 'Luke Skywalker',
//   password: 'skywalker96'
// }

// const userIsValid = await bcrypt.compare(loginAttempt.password, userInDb.password)
// console.log(userIsValid)
