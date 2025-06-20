import type { I18nBlogPost } from '../types';

export const jwtAuthenticationPost: I18nBlogPost = {
  id: "jwt-authentication",
  slug: "understanding-jwt-authentication-implementation",
  translations: {
    en: {
      title: "Understanding JWT Authentication and Implementation",
      excerpt: "Learn about JSON Web Tokens (JWT), how they work, and how to implement secure authentication in your web applications using this modern approach.",
      content: `
# Understanding JWT Authentication and Implementation

JSON Web Tokens (JWT) have become the standard for modern web application authentication. In this comprehensive guide, we'll explore what JWTs are, how they work, and how to implement them securely in your applications.

## What is JWT?

JWT (JSON Web Token) is an open standard (RFC 7519) that defines a compact and self-contained way for securely transmitting information between parties as a JSON object. This information can be verified and trusted because it is digitally signed.

JWTs can be signed using a secret (with the HMAC algorithm) or a public/private key pair using RSA or ECDSA.

## JWT Structure

A JWT consists of three parts separated by dots (.)

\`\`\`
xxxxx.yyyyy.zzzzz
\`\`\`

1. **Header** - Contains the type of token and the signing algorithm being used
2. **Payload** - Contains the claims (statements about an entity and additional data)
3. **Signature** - Used to verify the message wasn't changed along the way

### Header

The header typically consists of two parts: the type of the token (JWT) and the signing algorithm being used (like HMAC SHA256 or RSA).

\`\`\`json
{
  "alg": "HS256",
  "typ": "JWT"
}
\`\`\`

This JSON is Base64Url encoded to form the first part of the JWT.

### Payload

The payload contains the claims. Claims are statements about an entity (typically, the user) and additional data. There are three types of claims:

1. **Registered claims**: Predefined claims like iss (issuer), exp (expiration time), sub (subject), aud (audience)
2. **Public claims**: Can be defined at will
3. **Private claims**: Custom claims created to share information between parties

\`\`\`json
{
  "sub": "1234567890",
  "name": "John Doe",
  "admin": true,
  "iat": 1516239022,
  "exp": 1516242622
}
\`\`\`

The payload is then Base64Url encoded to form the second part of the JWT.

### Signature

To create the signature part, you take the encoded header, the encoded payload, a secret, and the algorithm specified in the header, and sign that.

\`\`\`
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  secret)
\`\`\`

The signature is used to verify that the sender of the JWT is who it says it is and to ensure that the message wasn't changed along the way.

## How JWT Authentication Works

1. User logs in with credentials (username/password)
2. Server validates credentials
3. Server creates a JWT with a secret
4. Server sends the JWT to the client
5. Client stores the JWT (usually in local storage or cookies)
6. Client includes the JWT in the Authorization header for subsequent requests
7. Server verifies the JWT signature and retrieves user information from it
8. Server responds with protected resources if the JWT is valid

## Implementing JWT Authentication

Let's look at how to implement JWT authentication in different environments:

### Backend Implementation (Node.js with Express)

First, install the required packages:

\`\`\`bash
npm install express jsonwebtoken bcrypt
\`\`\`

Create a simple authentication system:

\`\`\`javascript
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());

// In a real app, you'd use a database
const users = [];
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Register endpoint
app.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Check if user exists
    const userExists = users.find(u => u.username === username);
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create user
    const user = {
      id: users.length + 1,
      username,
      password: hashedPassword
    };
    
    users.push(user);
    
    // Create token
    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    
    res.status(201).json({ token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login endpoint
app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Find user
    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Create token
    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    
    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  
  if (!token) {
    return res.status(401).json({ message: 'Access denied' });
  }
  
  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(403).json({ message: 'Invalid token' });
  }
};

// Protected route
app.get('/protected', authenticateToken, (req, res) => {
  res.json({ 
    message: 'Protected data', 
    user: req.user 
  });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
\`\`\`

### Frontend Implementation (React)

\`\`\`jsx
import React, { useState, useContext, createContext } from 'react';
import axios from 'axios';

// Create auth context
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Check if there's a token on app load
  React.useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = \`Bearer \${token}\`;
      // You might want to validate the token here
    }
  }, []);
  
  const login = async (username, password) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post('/login', { username, password });
      const { token } = response.data;
      
      // Store token and set default headers
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = \`Bearer \${token}\`;
      
      // Decode token to get user info (in a real app, you might want to use a library like jwt-decode)
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(window.atob(base64));
      
      setUser(payload);
      setLoading(false);
      
      return payload;
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
      setLoading(false);
      throw err;
    }
  };
  
  const logout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };
  
  const register = async (username, password) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post('/register', { username, password });
      const { token } = response.data;
      
      // Store token and set default headers
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = \`Bearer \${token}\`;
      
      // Decode token to get user info
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(window.atob(base64));
      
      setUser(payload);
      setLoading(false);
      
      return payload;
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
      setLoading(false);
      throw err;
    }
  };
  
  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
\`\`\`

## Security Considerations

When implementing JWT authentication, keep these security considerations in mind:

1. **Store sensitive data securely**: Never store sensitive information in the JWT payload as it can be decoded.
2. **Use HTTPS**: Always use HTTPS to prevent man-in-the-middle attacks.
3. **Set appropriate expiration**: Short-lived tokens reduce the risk of token theft.
4. **Implement token refresh**: Use refresh tokens to get new access tokens without requiring re-authentication.
5. **Validate all inputs**: Always validate user inputs to prevent injection attacks.
6. **Protect against XSS**: Store tokens in HttpOnly cookies to protect against XSS attacks.
7. **Implement CSRF protection**: Use CSRF tokens to prevent cross-site request forgery.
8. **Use strong secrets**: Use strong, unique secrets for signing JWTs.

## Handling Token Expiration and Refresh

A common pattern is to use refresh tokens:

1. When a user logs in, the server provides an access token and a refresh token
2. The access token is short-lived (e.g., 15 minutes)
3. The refresh token is long-lived (e.g., 7 days)
4. When the access token expires, the client uses the refresh token to get a new access token
5. If the refresh token is expired, the user needs to log in again

Here's a simple implementation:

\`\`\`javascript
// Server-side refresh token endpoint
app.post('/refresh-token', async (req, res) => {
  const { refreshToken } = req.body;
  
  if (!refreshToken) {
    return res.status(401).json({ message: 'Refresh token required' });
  }
  
  try {
    // Verify refresh token
    const decoded = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);
    
    // Find user (in a real app, you'd check if the refresh token is in the database and not revoked)
    const user = users.find(u => u.id === decoded.id);
    
    if (!user) {
      return res.status(403).json({ message: 'Invalid refresh token' });
    }
    
    // Generate new access token
    const accessToken = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: '15m' }
    );
    
    res.json({ accessToken });
  } catch (error) {
    res.status(403).json({ message: 'Invalid refresh token' });
  }
});
\`\`\`

## Conclusion

JWT authentication provides a modern, stateless approach to user authentication in web applications. By understanding the structure of JWTs and following best practices for implementation and security, you can create secure, scalable authentication systems for your applications.

Remember that while JWTs offer many advantages, they're not a silver bullet for all authentication scenarios. Consider your specific requirements and constraints when choosing an authentication strategy.
      `
    },
    id: {
      title: "Memahami Autentikasi JWT dan Implementasinya",
      excerpt: "Pelajari tentang JSON Web Token (JWT), cara kerjanya, dan cara mengimplementasikan autentikasi yang aman dalam aplikasi web Anda menggunakan pendekatan modern ini.",
      content: `
# Memahami Autentikasi JWT dan Implementasinya

JSON Web Token (JWT) telah menjadi standar untuk autentikasi aplikasi web modern. Dalam panduan komprehensif ini, kita akan mengeksplorasi apa itu JWT, bagaimana cara kerjanya, dan bagaimana mengimplementasikannya dengan aman dalam aplikasi Anda.

## Apa itu JWT?

JWT (JSON Web Token) adalah standar terbuka (RFC 7519) yang mendefinisikan cara yang ringkas dan mandiri untuk mentransmisikan informasi antar pihak secara aman sebagai objek JSON. Informasi ini dapat diverifikasi dan dipercaya karena ditandatangani secara digital.

JWT dapat ditandatangani menggunakan rahasia (dengan algoritma HMAC) atau pasangan kunci publik/privat menggunakan RSA atau ECDSA.

## Struktur JWT

JWT terdiri dari tiga bagian yang dipisahkan oleh titik (.)

\`\`\`
xxxxx.yyyyy.zzzzz
\`\`\`

1. **Header** - Berisi jenis token dan algoritma penandatanganan yang digunakan
2. **Payload** - Berisi klaim (pernyataan tentang entitas dan data tambahan)
3. **Tanda Tangan** - Digunakan untuk memverifikasi bahwa pesan tidak diubah di sepanjang jalan

### Header

Header biasanya terdiri dari dua bagian: jenis token (JWT) dan algoritma penandatanganan yang digunakan (seperti HMAC SHA256 atau RSA).

\`\`\`json
{
  "alg": "HS256",
  "typ": "JWT"
}
\`\`\`

JSON ini dikodekan dengan Base64Url untuk membentuk bagian pertama JWT.

### Payload

Payload berisi klaim. Klaim adalah pernyataan tentang entitas (biasanya, pengguna) dan data tambahan. Ada tiga jenis klaim:

1. **Klaim Terdaftar**: Klaim yang telah ditentukan sebelumnya seperti iss (penerbit), exp (waktu kedaluwarsa), sub (subjek), aud (audiens)
2. **Klaim Publik**: Dapat didefinisikan sesuai keinginan
3. **Klaim Privat**: Klaim kustom yang dibuat untuk berbagi informasi antar pihak

\`\`\`json
{
  "sub": "1234567890",
  "name": "John Doe",
  "admin": true,
  "iat": 1516239022,
  "exp": 1516242622
}
\`\`\`

Payload kemudian dikodekan dengan Base64Url untuk membentuk bagian kedua JWT.

### Tanda Tangan

Untuk membuat bagian tanda tangan, Anda mengambil header yang dikodekan, payload yang dikodekan, rahasia, dan algoritma yang ditentukan dalam header, lalu menandatanganinya.

\`\`\`
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  secret)
\`\`\`

Tanda tangan digunakan untuk memverifikasi bahwa pengirim JWT adalah siapa yang dikatakannya dan untuk memastikan bahwa pesan tidak diubah di sepanjang jalan.

## Bagaimana Autentikasi JWT Bekerja

1. Pengguna masuk dengan kredensial (nama pengguna/kata sandi)
2. Server memvalidasi kredensial
3. Server membuat JWT dengan rahasia
4. Server mengirimkan JWT ke klien
5. Klien menyimpan JWT (biasanya di local storage atau cookies)
6. Klien menyertakan JWT di header Authorization untuk permintaan berikutnya
7. Server memverifikasi tanda tangan JWT dan mengambil informasi pengguna darinya
8. Server merespons dengan sumber daya yang dilindungi jika JWT valid

Berikut adalah representasi visual dari alur autentikasi JWT:

\`\`\`mermaid
sequenceDiagram
    participant Client
    participant Server
    participant Database
    
    Note over Client,Server: Alur Autentikasi
    Client->>Server: Permintaan Login (username/password)
    Server->>Database: Validasi Kredensial
    Database-->>Server: Data Pengguna
    
    alt Kredensial Tidak Valid
        Server-->>Client: 401 Tidak Diizinkan
    else Kredensial Valid
        Note over Server: Generate JWT
        Server->>Server: Buat JWT dengan payload & tanda tangan dengan rahasia
        Server-->>Client: Mengembalikan JWT
        Client->>Client: Menyimpan JWT (localStorage/cookies)
        
        Note over Client,Server: Permintaan Berikutnya
        Client->>Server: Permintaan + Authorization: Bearer [JWT]
        Server->>Server: Verifikasi tanda tangan JWT
        
        alt JWT Tidak Valid/Kedaluwarsa
            Server-->>Client: Error 401/403
        else JWT Valid
            Server->>Server: Ekstrak info pengguna dari JWT
            Server-->>Client: Sumber Daya/Data Terproteksi
        end
    end
    
    Note over Client,Server: Alur Refresh Token
    Client->>Server: Permintaan dengan Refresh Token
    Server->>Server: Verifikasi Refresh Token
    
    alt Refresh Token Tidak Valid
        Server-->>Client: 401 Tidak Diizinkan
    else Refresh Token Valid
        Server->>Server: Generate Token Akses baru
        Server-->>Client: Token Akses Baru
    end
\`\`\`

## Mengimplementasikan Autentikasi JWT

Let's look at how to implement JWT authentication in different environments:

### Backend Implementation (Node.js with Express)

First, install the required packages:

\`\`\`bash
npm install express jsonwebtoken bcrypt
\`\`\`

Create a simple authentication system:

\`\`\`javascript
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());

// Dalam aplikasi nyata, Anda akan menggunakan database
const users = [];
const JWT_SECRET = process.env.JWT_SECRET || 'kunci-rahasia-anda';

// Endpoint pendaftaran
app.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Periksa apakah pengguna sudah ada
    const userExists = users.find(u => u.username === username);
    if (userExists) {
      return res.status(400).json({ message: 'Pengguna sudah ada' });
    }
    
    // Hash kata sandi
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Buat pengguna
    const user = {
      id: users.length + 1,
      username,
      password: hashedPassword
    };
    
    users.push(user);
    
    // Buat token
    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    
    res.status(201).json({ token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Endpoint login
app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Temukan pengguna
    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(400).json({ message: 'Kredensial tidak valid' });
    }
    
    // Bandingkan kata sandi
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Kredensial tidak valid' });
    }
    
    // Buat token
    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    
    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Middleware untuk memverifikasi JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  
  if (!token) {
    return res.status(401).json({ message: 'Akses ditolak' });
  }
  
  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(403).json({ message: 'Token tidak valid' });
  }
};

// Rute yang dilindungi
app.get('/protected', authenticateToken, (req, res) => {
  res.json({ 
    message: 'Data yang dilindungi', 
    user: req.user 
  });
});

app.listen(3000, () => {
  console.log('Server berjalan di port 3000');
});
\`\`\`

### Implementasi Frontend (React)

\`\`\`jsx
import React, { useState, useContext, createContext } from 'react';
import axios from 'axios';

// Buat konteks auth
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Periksa apakah ada token saat aplikasi dimuat
  React.useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = \`Bearer \${token}\`;
      // Anda mungkin ingin memvalidasi token di sini
    }
  }, []);
  
  const login = async (username, password) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post('/login', { username, password });
      const { token } = response.data;
      
      // Simpan token dan atur header default
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = \`Bearer \${token}\`;
      
      // Decode token untuk mendapatkan info pengguna (dalam aplikasi nyata, Anda mungkin ingin menggunakan library seperti jwt-decode)
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(window.atob(base64));
      
      setUser(payload);
      setLoading(false);
      
      return payload;
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan');
      setLoading(false);
      throw err;
    }
  };
  
  const logout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };
  
  const register = async (username, password) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post('/register', { username, password });
      const { token } = response.data;
      
      // Simpan token dan atur header default
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = \`Bearer \${token}\`;
      
      // Decode token untuk mendapatkan info pengguna
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(window.atob(base64));
      
      setUser(payload);
      setLoading(false);
      
      return payload;
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan');
      setLoading(false);
      throw err;
    }
  };
  
  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook kustom untuk menggunakan konteks auth
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth harus digunakan dalam AuthProvider');
  }
  return context;
};
\`\`\`

## Security Considerations

When implementing JWT authentication, keep these security considerations in mind:

1. **Store sensitive data securely**: Never store sensitive information in the JWT payload as it can be decoded.
2. **Use HTTPS**: Always use HTTPS to prevent man-in-the-middle attacks.
3. **Set appropriate expiration**: Short-lived tokens reduce the risk of token theft.
4. **Implement token refresh**: Use refresh tokens to get new access tokens without requiring re-authentication.
5. **Validate all inputs**: Always validate user inputs to prevent injection attacks.
6. **Protect against XSS**: Store tokens in HttpOnly cookies to protect against XSS attacks.
7. **Implement CSRF protection**: Use CSRF tokens to prevent cross-site request forgery.
8. **Use strong secrets**: Use strong, unique secrets for signing JWTs.

## Handling Token Expiration and Refresh

A common pattern is to use refresh tokens:

1. When a user logs in, the server provides an access token and a refresh token
2. The access token is short-lived (e.g., 15 minutes)
3. The refresh token is long-lived (e.g., 7 days)
4. When the access token expires, the client uses the refresh token to get a new access token
5. If the refresh token is expired, the user needs to log in again

Here's a simple implementation:

\`\`\`javascript
// Server-side refresh token endpoint
app.post('/refresh-token', async (req, res) => {
  const { refreshToken } = req.body;
  
  if (!refreshToken) {
    return res.status(401).json({ message: 'Refresh token required' });
  }
  
  try {
    // Verify refresh token
    const decoded = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);
    
    // Find user (in a real app, you'd check if the refresh token is in the database and not revoked)
    const user = users.find(u => u.id === decoded.id);
    
    if (!user) {
      return res.status(403).json({ message: 'Invalid refresh token' });
    }
    
    // Generate new access token
    const accessToken = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: '15m' }
    );
    
    res.json({ accessToken });
  } catch (error) {
    res.status(403).json({ message: 'Invalid refresh token' });
  }
});
\`\`\`

## Conclusion

JWT authentication provides a modern, stateless approach to user authentication in web applications. By understanding the structure of JWTs and following best practices for implementation and security, you can create secure, scalable authentication systems for your applications.

Remember that while JWTs offer many advantages, they're not a silver bullet for all authentication scenarios. Consider your specific requirements and constraints when choosing an authentication strategy.
      `
    }
  },
  author: "Developer Team",
  date: "2023-08-15",
  coverImage: "/images/projects/jwt-authentication.jpg",
  tags: ["security", "authentication", "web-development", "api"],
  readTime: {
    en: "15 min read",
    id: "15 menit membaca"
  }
}; 