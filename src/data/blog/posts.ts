export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string[];
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "jwt-authentication",
    slug: "understanding-jwt-authentication-implementation",
    title: "Understanding JWT Authentication and Implementation",
    date: "2023-08-15",
    author: "Developer Team",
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

Here's a visual representation of the JWT authentication flow:

\`\`\`mermaid
sequenceDiagram
    participant Client
    participant Server
    participant Database
    
    Note over Client,Server: Authentication Flow
    Client->>Server: Login Request (username/password)
    Server->>Database: Validate Credentials
    Database-->>Server: User Data
    
    alt Invalid Credentials
        Server-->>Client: 401 Unauthorized
    else Valid Credentials
        Note over Server: Generate JWT
        Server->>Server: Create JWT with payload & sign with secret
        Server-->>Client: Return JWT
        Client->>Client: Store JWT (localStorage/cookies)
        
        Note over Client,Server: Subsequent Requests
        Client->>Server: Request + Authorization: Bearer [JWT]
        Server->>Server: Verify JWT signature
        
        alt Invalid/Expired JWT
            Server-->>Client: 401/403 Error
        else Valid JWT
            Server->>Server: Extract user info from JWT
            Server-->>Client: Protected Resource/Data
        end
    end
    
    Note over Client,Server: Token Refresh Flow
    Client->>Server: Request with Refresh Token
    Server->>Server: Verify Refresh Token
    
    alt Invalid Refresh Token
        Server-->>Client: 401 Unauthorized
    else Valid Refresh Token
        Server->>Server: Generate new Access Token
        Server-->>Client: New Access Token
    end
\`\`\`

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
`,
    coverImage: "/images/projects/jwt-authentication.jpg",
    tags: ["security", "authentication", "web-development", "api"],
    readTime: "15 min read"
  },
  {
    id: "golang-crud-rest-api",
    slug: "building-golang-crud-rest-api-database-jwt",
    title: "Building a Golang CRUD REST API with Database and JWT Authentication",
    date: "2023-12-15",
    author: "Developer Team",
    excerpt: "Learn how to build a complete REST API in Go with database integration, CRUD operations, and secure JWT authentication for your web applications.",
    content: `
# Building a Golang CRUD REST API with Database and JWT Authentication

In this tutorial, we'll build a complete REST API using Go (Golang) with database integration and JWT authentication. This API will support all CRUD operations (Create, Read, Update, Delete) and secure endpoints using JSON Web Tokens.

## Prerequisites

- Go 1.18 or higher installed
- Basic knowledge of Go syntax and concepts
- PostgreSQL or MySQL database
- Git for version control

## Project Structure

We'll organize our project with a clean architecture approach:

\`\`\`
├── cmd/
│   └── api/
│       └── main.go
├── internal/
│   ├── config/
│   │   └── config.go
│   ├── handlers/
│   │   ├── auth_handler.go
│   │   └── user_handler.go
│   ├── middleware/
│   │   └── auth_middleware.go
│   ├── models/
│   │   └── user.go
│   ├── repository/
│   │   └── user_repository.go
│   └── service/
│       ├── auth_service.go
│       └── user_service.go
├── pkg/
│   ├── database/
│   │   └── database.go
│   └── jwt/
│       └── jwt.go
├── go.mod
└── go.sum
\`\`\`

## Step 1: Setting Up the Project

First, let's create our project and initialize Go modules:

\`\`\`bash
mkdir -p go-rest-api/cmd/api
cd go-rest-api
go mod init github.com/yourusername/go-rest-api
\`\`\`

## Step 2: Database Configuration

We'll use GORM, a popular ORM library for Go, to interact with our database. Let's create our database package:

\`\`\`go
// pkg/database/database.go
package database

import (
	"fmt"
	"log"
	"os"

	"github.com/joho/godotenv"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func InitDB() {
	err := godotenv.Load()
	if err != nil {
		log.Println("Error loading .env file, using environment variables")
	}

	dbUser := os.Getenv("DB_USER")
	dbPassword := os.Getenv("DB_PASSWORD")
	dbHost := os.Getenv("DB_HOST")
	dbPort := os.Getenv("DB_PORT")
	dbName := os.Getenv("DB_NAME")

	dsn := fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=disable",
		dbHost, dbUser, dbPassword, dbName, dbPort)

	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	log.Println("Database connected successfully")
}
\`\`\`

## Step 3: Creating Models

Let's define our User model:

\`\`\`go
// internal/models/user.go
package models

import (
	"time"

	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

type User struct {
	ID        uint      \`json:"id" gorm:"primaryKey"\`
	Name      string    \`json:"name"\`
	Email     string    \`json:"email" gorm:"unique"\`
	Password  string    \`json:"-"\` // Password won't be included in JSON responses
	CreatedAt time.Time \`json:"created_at"\`
	UpdatedAt time.Time \`json:"updated_at"\`
}

// HashPassword hashes the user's password before saving to database
func (u *User) HashPassword() error {
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(u.Password), bcrypt.DefaultCost)
	if err != nil {
		return err
	}
	u.Password = string(hashedPassword)
	return nil
}

// ComparePassword compares the provided password with the stored hash
func (u *User) ComparePassword(password string) error {
	return bcrypt.CompareHashAndPassword([]byte(u.Password), []byte(password))
}

// BeforeCreate hook to hash password before creating user
func (u *User) BeforeCreate(tx *gorm.DB) error {
	return u.HashPassword()
}
\`\`\`

## Step 4: JWT Authentication Package

Let's create a package to handle JWT token generation and validation:

\`\`\`go
// pkg/jwt/jwt.go
package jwt

import (
	"errors"
	"os"
	"time"

	"github.com/golang-jwt/jwt/v4"
	"github.com/yourusername/go-rest-api/internal/models"
)

type JWTClaim struct {
	UserID uint   \`json:"user_id"\`
	Email  string \`json:"email"\`
	jwt.RegisteredClaims
}

func GenerateToken(user models.User) (string, error) {
	// Get JWT secret from environment
	jwtSecret := os.Getenv("JWT_SECRET")
	if jwtSecret == "" {
		jwtSecret = "default_secret" // For development only
	}

	// Set expiration time
	expirationTime := time.Now().Add(24 * time.Hour)
	
	// Create claims
	claims := &JWTClaim{
		UserID: user.ID,
		Email:  user.Email,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(expirationTime),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
			NotBefore: jwt.NewNumericDate(time.Now()),
		},
	}
	
	// Create token with claims
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	
	// Generate encoded token
	tokenString, err := token.SignedString([]byte(jwtSecret))
	if err != nil {
		return "", err
	}
	
	return tokenString, nil
}

func ValidateToken(tokenString string) (*JWTClaim, error) {
	// Get JWT secret from environment
	jwtSecret := os.Getenv("JWT_SECRET")
	if jwtSecret == "" {
		jwtSecret = "default_secret" // For development only
	}
	
	// Parse the token
	token, err := jwt.ParseWithClaims(
		tokenString,
		&JWTClaim{},
		func(token *jwt.Token) (interface{}, error) {
			return []byte(jwtSecret), nil
		},
	)
	
	if err != nil {
		return nil, err
	}
	
	// Validate token
	if !token.Valid {
		return nil, errors.New("invalid token")
	}
	
	// Type assertion to get claims
	claims, ok := token.Claims.(*JWTClaim)
	if !ok {
		return nil, errors.New("couldn't parse claims")
	}
	
	// Check if token is expired
	if claims.ExpiresAt.Time.Before(time.Now()) {
		return nil, errors.New("token expired")
	}
	
	return claims, nil
}
\`\`\`

## Step 5: User Repository

Let's create a repository layer to handle database operations:

\`\`\`go
// internal/repository/user_repository.go
package repository

import (
	"errors"

	"github.com/yourusername/go-rest-api/internal/models"
	"github.com/yourusername/go-rest-api/pkg/database"
	"gorm.io/gorm"
)

type UserRepository interface {
	Create(user *models.User) error
	FindByID(id uint) (*models.User, error)
	FindByEmail(email string) (*models.User, error)
	Update(user *models.User) error
	Delete(id uint) error
	List() ([]models.User, error)
}

type userRepository struct {
	db *gorm.DB
}

func NewUserRepository() UserRepository {
	return &userRepository{
		db: database.DB,
	}
}

func (r *userRepository) Create(user *models.User) error {
	return r.db.Create(user).Error
}

func (r *userRepository) FindByID(id uint) (*models.User, error) {
	var user models.User
	result := r.db.First(&user, id)
	if result.Error != nil {
		if errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return nil, errors.New("user not found")
		}
		return nil, result.Error
	}
	return &user, nil
}

func (r *userRepository) FindByEmail(email string) (*models.User, error) {
	var user models.User
	result := r.db.Where("email = ?", email).First(&user)
	if result.Error != nil {
		if errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return nil, errors.New("user not found")
		}
		return nil, result.Error
	}
	return &user, nil
}

func (r *userRepository) Update(user *models.User) error {
	return r.db.Save(user).Error
}

func (r *userRepository) Delete(id uint) error {
	return r.db.Delete(&models.User{}, id).Error
}

func (r *userRepository) List() ([]models.User, error) {
	var users []models.User
	result := r.db.Find(&users)
	return users, result.Error
}
\`\`\`

## Step 6: Authentication Service

Now, let's create a service layer for authentication:

\`\`\`go
// internal/service/auth_service.go
package service

import (
	"errors"

	"github.com/yourusername/go-rest-api/internal/models"
	"github.com/yourusername/go-rest-api/internal/repository"
	"github.com/yourusername/go-rest-api/pkg/jwt"
)

type AuthService interface {
	Register(user *models.User) error
	Login(email, password string) (string, error)
}

type authService struct {
	userRepo repository.UserRepository
}

func NewAuthService(userRepo repository.UserRepository) AuthService {
	return &authService{
		userRepo: userRepo,
	}
}

func (s *authService) Register(user *models.User) error {
	// Check if user with same email exists
	existingUser, err := s.userRepo.FindByEmail(user.Email)
	if err == nil && existingUser != nil {
		return errors.New("user with this email already exists")
	}
	
	// Create the user
	return s.userRepo.Create(user)
}

func (s *authService) Login(email, password string) (string, error) {
	// Find user by email
	user, err := s.userRepo.FindByEmail(email)
	if err != nil {
		return "", errors.New("invalid email or password")
	}
	
	// Compare password
	err = user.ComparePassword(password)
	if err != nil {
		return "", errors.New("invalid email or password")
	}
	
	// Generate JWT token
	token, err := jwt.GenerateToken(*user)
	if err != nil {
		return "", err
	}
	
	return token, nil
}
\`\`\`

## Step 7: User Service

Let's create a service for user operations:

\`\`\`go
// internal/service/user_service.go
package service

import (
	"github.com/yourusername/go-rest-api/internal/models"
	"github.com/yourusername/go-rest-api/internal/repository"
)

type UserService interface {
	GetUser(id uint) (*models.User, error)
	UpdateUser(user *models.User) error
	DeleteUser(id uint) error
	ListUsers() ([]models.User, error)
}

type userService struct {
	userRepo repository.UserRepository
}

func NewUserService(userRepo repository.UserRepository) UserService {
	return &userService{
		userRepo: userRepo,
	}
}

func (s *userService) GetUser(id uint) (*models.User, error) {
	return s.userRepo.FindByID(id)
}

func (s *userService) UpdateUser(user *models.User) error {
	return s.userRepo.Update(user)
}

func (s *userService) DeleteUser(id uint) error {
	return s.userRepo.Delete(id)
}

func (s *userService) ListUsers() ([]models.User, error) {
	return s.userRepo.List()
}
\`\`\`

## Step 8: Authentication Middleware

Let's create middleware to protect routes that require authentication:

\`\`\`go
// internal/middleware/auth_middleware.go
package middleware

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/yourusername/go-rest-api/pkg/jwt"
)

func AuthMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		// Get Authorization header
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "authorization header is required"})
			c.Abort()
			return
		}
		
		// Check if it's a Bearer token
		parts := strings.Split(authHeader, " ")
		if len(parts) != 2 || parts[0] != "Bearer" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "invalid authorization header format"})
			c.Abort()
			return
		}
		
		// Validate token
		tokenString := parts[1]
		claims, err := jwt.ValidateToken(tokenString)
		if err != nil {
			c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
			c.Abort()
			return
		}
		
		// Set user ID in context
		c.Set("userID", claims.UserID)
		c.Set("email", claims.Email)
		
		c.Next()
	}
}
\`\`\`

## Step 9: Authentication Handler

Now, let's create handlers for authentication:

\`\`\`go
// internal/handlers/auth_handler.go
package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/yourusername/go-rest-api/internal/models"
	"github.com/yourusername/go-rest-api/internal/service"
)

type AuthHandler struct {
	authService service.AuthService
}

func NewAuthHandler(authService service.AuthService) *AuthHandler {
	return &AuthHandler{
		authService: authService,
	}
}

type RegisterRequest struct {
	Name     string \`json:"name" binding:"required"\`
	Email    string \`json:"email" binding:"required,email"\`
	Password string \`json:"password" binding:"required,min=6"\`
}

type LoginRequest struct {
	Email    string \`json:"email" binding:"required,email"\`
	Password string \`json:"password" binding:"required"\`
}

type AuthResponse struct {
	Token string \`json:"token"\`
}

func (h *AuthHandler) Register(c *gin.Context) {
	var req RegisterRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	user := models.User{
		Name:     req.Name,
		Email:    req.Email,
		Password: req.Password,
	}
	
	if err := h.authService.Register(&user); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	c.JSON(http.StatusCreated, gin.H{"message": "user registered successfully"})
}

func (h *AuthHandler) Login(c *gin.Context) {
	var req LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	token, err := h.authService.Login(req.Email, req.Password)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
		return
	}
	
	c.JSON(http.StatusOK, AuthResponse{Token: token})
}
\`\`\`

## Step 10: User Handler

Let's create handlers for user operations:

\`\`\`go
// internal/handlers/user_handler.go
package handlers

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/yourusername/go-rest-api/internal/models"
	"github.com/yourusername/go-rest-api/internal/service"
)

type UserHandler struct {
	userService service.UserService
}

func NewUserHandler(userService service.UserService) *UserHandler {
	return &UserHandler{
		userService: userService,
	}
}

type UpdateUserRequest struct {
	Name  string \`json:"name"\`
	Email string \`json:"email" binding:"omitempty,email"\`
}

func (h *UserHandler) GetUser(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid user ID"})
		return
	}
	
	user, err := h.userService.GetUser(uint(id))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
		return
	}
	
	c.JSON(http.StatusOK, user)
}

func (h *UserHandler) UpdateUser(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid user ID"})
		return
	}
	
	// Check if user exists
	user, err := h.userService.GetUser(uint(id))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
		return
	}
	
	// Parse request body
	var req UpdateUserRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	// Update user fields
	if req.Name != "" {
		user.Name = req.Name
	}
	if req.Email != "" {
		user.Email = req.Email
	}
	
	// Save changes
	if err := h.userService.UpdateUser(user); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	
	c.JSON(http.StatusOK, user)
}

func (h *UserHandler) DeleteUser(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid user ID"})
		return
	}
	
	if err := h.userService.DeleteUser(uint(id)); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	
	c.JSON(http.StatusOK, gin.H{"message": "user deleted successfully"})
}

func (h *UserHandler) ListUsers(c *gin.Context) {
	users, err := h.userService.ListUsers()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	
	c.JSON(http.StatusOK, users)
}

func (h *UserHandler) GetProfile(c *gin.Context) {
	// Get user ID from context (set by auth middleware)
	userID, exists := c.Get("userID")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
		return
	}
	
	user, err := h.userService.GetUser(userID.(uint))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
		return
	}
	
	c.JSON(http.StatusOK, user)
}
\`\`\`

## Step 11: Main Application

Finally, let's create our main application file:

\`\`\`go
// cmd/api/main.go
package main

import (
	"log"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"github.com/yourusername/go-rest-api/internal/handlers"
	"github.com/yourusername/go-rest-api/internal/middleware"
	"github.com/yourusername/go-rest-api/internal/models"
	"github.com/yourusername/go-rest-api/internal/repository"
	"github.com/yourusername/go-rest-api/internal/service"
	"github.com/yourusername/go-rest-api/pkg/database"
)

func main() {
	// Load environment variables
	err := godotenv.Load()
	if err != nil {
		log.Println("Error loading .env file, using environment variables")
	}
	
	// Initialize database
	database.InitDB()
	
	// Auto migrate models
	database.DB.AutoMigrate(&models.User{})
	
	// Initialize repositories
	userRepo := repository.NewUserRepository()
	
	// Initialize services
	authService := service.NewAuthService(userRepo)
	userService := service.NewUserService(userRepo)
	
	// Initialize handlers
	authHandler := handlers.NewAuthHandler(authService)
	userHandler := handlers.NewUserHandler(userService)
	
	// Setup router
	router := gin.Default()
	
	// Public routes
	router.POST("/api/auth/register", authHandler.Register)
	router.POST("/api/auth/login", authHandler.Login)
	
	// Protected routes
	api := router.Group("/api")
	api.Use(middleware.AuthMiddleware())
	{
		// User routes
		api.GET("/users", userHandler.ListUsers)
		api.GET("/users/:id", userHandler.GetUser)
		api.PUT("/users/:id", userHandler.UpdateUser)
		api.DELETE("/users/:id", userHandler.DeleteUser)
		
		// Profile route
		api.GET("/profile", userHandler.GetProfile)
	}
	
	// Get port from environment or use default
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	
	// Start server
	log.Printf("Server running on port %s", port)
	if err := router.Run(":" + port); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
\`\`\`

## Step 12: Create .env File

Create a .env file in the root of your project:

\`\`\`
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=go_rest_api
JWT_SECRET=your_secret_key
PORT=8080
\`\`\`

## Step 13: Setting Up Dependencies

Initialize your Go modules and install dependencies:

\`\`\`bash
go mod init github.com/yourusername/go-rest-api
go get -u github.com/gin-gonic/gin
go get -u gorm.io/gorm
go get -u gorm.io/driver/postgres
go get -u github.com/joho/godotenv
go get -u github.com/golang-jwt/jwt/v4
go get -u golang.org/x/crypto/bcrypt
\`\`\`

## Step 14: Running the Application

Now you can run your application:

\`\`\`bash
go run cmd/api/main.go
\`\`\`

## Testing the API

You can test your API using tools like Postman or curl:

### Register a new user

\`\`\`bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
\`\`\`

### Login

\`\`\`bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
\`\`\`

This will return a JWT token that you can use for authenticated requests.

### Get user profile (authenticated)

\`\`\`bash
curl -X GET http://localhost:8080/api/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
\`\`\`

## Conclusion

You've successfully built a complete REST API in Go with database integration and JWT authentication. This API provides a solid foundation for your web applications, with secure user authentication and full CRUD operations.

### Key Benefits of This Architecture

1. **Clean Separation of Concerns** - Our layered architecture (handlers, services, repositories) makes the codebase maintainable and testable.

2. **Security** - With JWT authentication and password hashing, our API implements essential security practices.

3. **Scalability** - The modular design allows for easy extension as your application grows.

4. **Database Abstraction** - GORM provides a clean interface to work with databases without writing raw SQL.

### Next Steps

To further enhance your API, consider implementing:

1. **Refresh Tokens** - Add token refresh functionality for better security and user experience.

2. **Role-Based Access Control** - Implement user roles and permissions for more granular access control.

3. **Request Validation** - Add more comprehensive input validation using libraries like validator.

4. **API Documentation** - Implement Swagger/OpenAPI documentation for your endpoints.

5. **Logging and Monitoring** - Add structured logging and monitoring capabilities.

6. **Unit and Integration Tests** - Write comprehensive tests for your API endpoints and business logic.

7. **Rate Limiting** - Implement rate limiting to protect against abuse.

8. **Containerization** - Package your application using Docker for easier deployment.

Go's simplicity, performance, and concurrency features make it an excellent choice for building robust APIs. By following the patterns in this tutorial, you've created a solid foundation that can be extended to support more complex business requirements.

Happy coding!
`,
    coverImage: "/images/projects/golang-api.jpg",
    tags: ["golang", "api", "rest", "database", "jwt", "authentication", "crud"],
    readTime: "15 min"
  },
  {
    id: "0",
    slug: "setting-up-laravel-development-environment-ubuntu",
    title: "Setting Up a Complete Laravel Development Environment on Ubuntu",
    date: "2023-11-10",
    author: "Developer Team",
    excerpt: "A comprehensive guide to setting up multiple PHP versions, Composer, NVM, Git, and Nginx for Laravel development on Ubuntu servers.",
    content: `
# Setting Up a Complete Laravel Development Environment on Ubuntu

This guide will walk you through setting up a complete development environment for Laravel projects on an Ubuntu server. We'll cover installing multiple PHP versions, Composer, Node.js via NVM, Git, and Nginx.

## Installing Multiple PHP Versions

Ubuntu's default repositories typically include only one PHP version. To install multiple versions, we'll use a PPA (Personal Package Archive).

### Step 1: Add the PHP Repository

\`\`\`bash
sudo apt update
sudo apt install software-properties-common
sudo add-apt-repository ppa:ondrej/php
sudo apt update
\`\`\`

### Step 2: Install Different PHP Versions

Let's install PHP 7.4, 8.0, and 8.1:

\`\`\`bash
# Install PHP 7.4
sudo apt install php7.4 php7.4-cli php7.4-fpm php7.4-common php7.4-mysql php7.4-zip php7.4-gd php7.4-mbstring php7.4-curl php7.4-xml php7.4-bcmath php7.4-json

# Install PHP 8.0
sudo apt install php8.0 php8.0-cli php8.0-fpm php8.0-common php8.0-mysql php8.0-zip php8.0-gd php8.0-mbstring php8.0-curl php8.0-xml php8.0-bcmath

# Install PHP 8.1
sudo apt install php8.1 php8.1-cli php8.1-fpm php8.1-common php8.1-mysql php8.1-zip php8.1-gd php8.1-mbstring php8.1-curl php8.1-xml php8.1-bcmath
\`\`\`

### Step 3: Switch Between PHP Versions

Use the \`update-alternatives\` command to switch between PHP versions:

\`\`\`bash
# Configure PHP alternatives
sudo update-alternatives --set php /usr/bin/php8.1
\`\`\`

To switch to a different version:

\`\`\`bash
sudo update-alternatives --config php
\`\`\`

This will show a menu where you can select the PHP version you want to use.

## Installing Composer

Composer is a dependency manager for PHP. Here's how to install it:

\`\`\`bash
# Download the installer
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"

# Verify the installer
php -r "if (hash_file('sha384', 'composer-setup.php') === '55ce33d7678c5a611085589f1f3ddf8b3c52d662cd01d4ba75c0ee0459970c2200a51f492d557530c71c15d8dba01eae') { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); } echo PHP_EOL;"

# Install Composer globally
sudo php composer-setup.php --install-dir=/usr/local/bin --filename=composer

# Clean up
php -r "unlink('composer-setup.php');"
\`\`\`

Verify the installation:

\`\`\`bash
composer --version
\`\`\`

## Installing NVM and Node.js

NVM (Node Version Manager) allows you to install and manage multiple versions of Node.js.

### Step 1: Install NVM

\`\`\`bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash
\`\`\`

Load NVM:

\`\`\`bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \\. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \\. "$NVM_DIR/bash_completion"
\`\`\`

### Step 2: Install Node.js

\`\`\`bash
# Install the latest LTS version
nvm install --lts

# Install a specific version
nvm install 16.14.0

# Switch between versions
nvm use 16.14.0
\`\`\`

## Installing Git

\`\`\`bash
sudo apt update
sudo apt install git

# Configure Git
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
\`\`\`

## Installing and Configuring Nginx

### Step 1: Install Nginx

\`\`\`bash
sudo apt update
sudo apt install nginx
\`\`\`

### Step 2: Configure Nginx for Laravel

Create a new server block configuration:

\`\`\`bash
sudo nano /etc/nginx/sites-available/laravel
\`\`\`

Add the following configuration:

\`\`\`nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/laravel/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \\.php$ {
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\\.(?!well-known).* {
        deny all;
    }
}
\`\`\`

Enable the site:

\`\`\`bash
sudo ln -s /etc/nginx/sites-available/laravel /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
\`\`\`

## Setting Up SSL with Certbot

Securing your Laravel application with HTTPS is essential for production environments. Let's set up SSL certificates using Certbot, which automates the process of obtaining and renewing certificates from Let's Encrypt.

### Step 1: Install Certbot

\`\`\`bash
sudo apt update
sudo apt install certbot python3-certbot-nginx
\`\`\`

### Step 2: Obtain SSL Certificate

Run Certbot with the Nginx plugin to automatically obtain and configure SSL for your domain:

\`\`\`bash
sudo certbot --nginx -d your-domain.com
\`\`\`

Follow the interactive prompts:
- Enter your email address for renewal notifications
- Agree to the terms of service
- Choose whether to redirect HTTP traffic to HTTPS (recommended)

### Step 3: Verify Auto-Renewal

Certbot sets up a timer to automatically renew certificates before they expire. You can verify this with:

\`\`\`bash
sudo systemctl status certbot.timer
\`\`\`

To test the renewal process without actually renewing the certificate:

\`\`\`bash
sudo certbot renew --dry-run
\`\`\`

### Step 4: Verify SSL Configuration

After Certbot completes, it will modify your Nginx configuration to include SSL settings. The updated configuration should look similar to this:

\`\`\`nginx
server {
    server_name your-domain.com;
    root /var/www/laravel/public;
    
    # ... other Laravel configuration ...
    
    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot
}

server {
    if ($host = your-domain.com) {
        return 301 https://$host$request_uri;
    } # managed by Certbot
    
    listen 80;
    server_name your-domain.com;
    return 404; # managed by Certbot
}
\`\`\`

## Setting Up a New Laravel Project

Now that we have all the necessary tools installed, let's create a new Laravel project:

\`\`\`bash
# Create a new Laravel project
composer create-project laravel/laravel example-app

# Navigate to the project directory
cd example-app

# Install npm dependencies
npm install

# Start the development server
php artisan serve
\`\`\`

## Switching PHP Versions for a Specific Project

If you need to use a specific PHP version for a project:

\`\`\`bash
# For CLI operations
sudo update-alternatives --set php /usr/bin/php7.4

# For Nginx (edit the server block)
sudo nano /etc/nginx/sites-available/laravel
# Change: fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
# To: fastcgi_pass unix:/var/run/php/php7.4-fpm.sock;

sudo systemctl restart nginx
\`\`\`

## Conclusion

You now have a complete Laravel development environment set up on your Ubuntu server with multiple PHP versions, Composer, Node.js, Git, and Nginx with SSL encryption. This setup gives you the flexibility to work with different Laravel projects that might require different PHP versions while ensuring your applications are served securely.

Remember to keep your software updated regularly:

\`\`\`bash
sudo apt update
sudo apt upgrade
composer self-update
nvm install --lts
sudo certbot renew
\`\`\`

Happy coding with Laravel!
    `,
    coverImage: "https://images.unsplash.com/photo-1566837945700-30057527ade0?q=80&w=1000&auto=format&fit=crop",
    tags: ["PHP", "Laravel", "Ubuntu", "DevOps", "Nginx", "Development Environment"],
    readTime: "10 min"
  },
  {
    id: "1",
    slug: "getting-started-with-react-hooks",
    title: "Getting Started with React Hooks",
    date: "2023-06-15",
    author: "John Doe",
    excerpt: "Learn how to use React Hooks to simplify your functional components and manage state effectively.",
    content: `
# Getting Started with React Hooks

React Hooks were introduced in React 16.8 as a way to use state and other React features without writing a class. They allow you to "hook into" React state and lifecycle features from function components.

## Why Hooks?

Before Hooks, if you needed state in a component, you had to use a class component. This led to complex component hierarchies and made it difficult to reuse stateful logic between components.

Hooks solve these problems by:

- Allowing you to reuse stateful logic without changing your component hierarchy
- Organizing related code together in a single component
- Using functions instead of classes (which can be confusing with 'this')

## Basic Hooks

### useState

The \`useState\` hook lets you add state to functional components:

\`\`\`jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

### useEffect

The \`useEffect\` hook lets you perform side effects in function components:

\`\`\`jsx
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

### useContext

The \`useContext\` hook lets you subscribe to React context without introducing nesting:

\`\`\`jsx
import React, { useContext } from 'react';
import { ThemeContext } from './theme-context';

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return (
    <button style={{ background: theme.background, color: theme.foreground }}>
      I am styled by theme context!
    </button>
  );
}
\`\`\`

## Custom Hooks

One of the best features of Hooks is that you can create your own to extract component logic into reusable functions.

\`\`\`jsx
import { useState, useEffect } from 'react';

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return width;
}

function MyResponsiveComponent() {
  const width = useWindowWidth();
  return (
    <div>
      {width > 768 ? 'Desktop' : 'Mobile'} view
    </div>
  );
}
\`\`\`

## Rules of Hooks

There are two important rules to follow when using Hooks:

1. Only call Hooks at the top level (not inside loops, conditions, or nested functions)
2. Only call Hooks from React function components or custom Hooks

Following these rules ensures that Hooks work correctly and maintain their state between renders.

## Conclusion

React Hooks provide a more direct API to React concepts you already know: props, state, context, refs, and lifecycle. They make it easier to reuse stateful logic between components and make your code more readable and maintainable.

Start by replacing class components with function components using Hooks, and you'll quickly see the benefits in your React applications.
    `,
    coverImage: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "JavaScript", "Web Development", "Frontend"],
    readTime: "5 min"
  },
  {
    id: "2",
    slug: "building-restful-apis-with-node-express",
    title: "Building RESTful APIs with Node.js and Express",
    date: "2023-07-22",
    author: "Jane Smith",
    excerpt: "Learn how to create robust and scalable RESTful APIs using Node.js and Express framework.",
    content: `
# Building RESTful APIs with Node.js and Express

RESTful APIs are the backbone of modern web applications, allowing frontend and backend systems to communicate efficiently. In this guide, we'll explore how to build a robust API using Node.js and Express.

## What is REST?

REST (Representational State Transfer) is an architectural style for designing networked applications. RESTful APIs use HTTP requests to perform CRUD operations (Create, Read, Update, Delete) on resources, which are represented as URLs.

## Setting Up Your Project

First, let's set up a new Node.js project:

\`\`\`bash
mkdir express-api
cd express-api
npm init -y
npm install express mongoose dotenv
\`\`\`

Create an \`index.js\` file:

\`\`\`javascript
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
\`\`\`

## Creating API Routes

Let's create routes for a simple user management API:

\`\`\`javascript
// User routes
const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

// Get all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// Get single user
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// Create user
app.post('/api/users', (req, res) => {
  const user = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };
  users.push(user);
  res.status(201).json(user);
});

// Update user
app.put('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  
  user.name = req.body.name;
  user.email = req.body.email;
  
  res.json(user);
});

// Delete user
app.delete('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'User not found' });
  
  const deletedUser = users.splice(index, 1);
  res.json(deletedUser[0]);
});
\`\`\`

## Adding MongoDB Integration

For a real-world application, you'll want to use a database. Let's integrate MongoDB using Mongoose:

\`\`\`javascript
const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// User model
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Create user with MongoDB
app.post('/api/users', async (req, res) => {
  try {
    const user = new User({
      name: req.body.name,
      email: req.body.email
    });
    
    const savedUser = await user.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all users from MongoDB
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
\`\`\`

## Best Practices for RESTful APIs

1. **Use HTTP methods appropriately**:
   - GET for retrieving data
   - POST for creating data
   - PUT/PATCH for updating data
   - DELETE for removing data

2. **Use proper HTTP status codes**:
   - 200: Success
   - 201: Created
   - 400: Bad Request
   - 401: Unauthorized
   - 404: Not Found
   - 500: Server Error

3. **Version your API**: Include version information in the URL (e.g., /api/v1/users)

4. **Implement authentication**: Use JWT, OAuth, or API keys

5. **Add validation**: Validate all inputs to prevent security issues

6. **Use error handling middleware**:

\`\`\`javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'production' ? {} : err
  });
});
\`\`\`

## Conclusion

Building RESTful APIs with Node.js and Express provides a flexible and powerful way to create backend services for your applications. By following REST principles and best practices, you can create APIs that are maintainable, scalable, and easy to use.

Remember to implement proper error handling, validation, and authentication to ensure your API is secure and robust.
    `,
    coverImage: "https://images.unsplash.com/photo-1555066931-bf19f8fd1085?q=80&w=1000&auto=format&fit=crop",
    tags: ["Node.js", "Express", "API", "Backend", "JavaScript"],
    readTime: "7 min"
  },
  {
    id: "3",
    slug: "introduction-to-tailwind-css",
    title: "Introduction to Tailwind CSS",
    date: "2023-08-10",
    author: "Mark Johnson",
    excerpt: "Discover how Tailwind CSS can revolutionize your frontend development workflow with its utility-first approach.",
    content: `
# Introduction to Tailwind CSS

Tailwind CSS has gained immense popularity in recent years as a utility-first CSS framework. Unlike traditional frameworks like Bootstrap or Foundation, Tailwind doesn't provide pre-designed components. Instead, it offers low-level utility classes that let you build completely custom designs without leaving your HTML.

## Why Tailwind CSS?

Traditional CSS frameworks often force you into their design patterns, making it difficult to create unique interfaces. Tailwind takes a different approach:

- **Utility-First**: Apply styles directly in your markup with utility classes
- **Highly Customizable**: Easily extend or modify the default configuration
- **Responsive Design**: Built-in responsive modifiers make mobile-first design simple
- **Component Extraction**: Extract repeated patterns into components or custom classes
- **Optimized for Production**: Automatically removes unused CSS in production builds

## Getting Started

Install Tailwind CSS in your project:

\`\`\`bash
npm install tailwindcss
npx tailwindcss init
\`\`\`

Configure your template paths in \`tailwind.config.js\`:

\`\`\`javascript
module.exports = {
  content: [
    './src/**/*.{html,js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
\`\`\`

Create a CSS file that includes Tailwind's directives:

\`\`\`css
@tailwind base;
@tailwind components;
@tailwind utilities;
\`\`\`

## Basic Usage

Tailwind provides utility classes for nearly everything:

### Typography

\`\`\`html
<h1 class="text-3xl font-bold text-blue-600">Hello World</h1>
<p class="text-gray-700 text-lg leading-relaxed">
  This is a paragraph with Tailwind styling.
</p>
\`\`\`

### Spacing and Layout

\`\`\`html
<div class="p-6 m-4 space-y-4">
  <div class="flex justify-between items-center">
    <span>Left</span>
    <span>Right</span>
  </div>
</div>
\`\`\`

### Colors

\`\`\`html
<button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Click Me
</button>
\`\`\`

### Responsive Design

\`\`\`html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div class="bg-gray-200 p-4">Item 1</div>
  <div class="bg-gray-300 p-4">Item 2</div>
  <div class="bg-gray-400 p-4">Item 3</div>
</div>
\`\`\`

## Creating Custom Components

While Tailwind is utility-first, you can extract repeated patterns into components or custom classes:

Using CSS:

\`\`\`css
@layer components {
  .btn-primary {
    @apply py-2 px-4 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75;
  }
}
\`\`\`

Using JavaScript components (React example):

\`\`\`jsx
function Button({ children }) {
  return (
    <button className="py-2 px-4 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
      {children}
    </button>
  );
}
\`\`\`

## Dark Mode

Tailwind makes implementing dark mode simple:

\`\`\`javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class', // or 'media' for OS preference
  // ...
}
\`\`\`

\`\`\`html
<div class="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  This text changes color in dark mode!
</div>
\`\`\`

## Customizing Tailwind

You can extend or override Tailwind's default configuration:

\`\`\`javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#FFEDD5',
          DEFAULT: '#F97316',
          dark: '#C2410C',
        }
      },
      fontFamily: {
        headline: ['Montserrat', 'sans-serif'],
      }
    }
  }
}
\`\`\`

## Best Practices

1. **Extract components** for repeated patterns
2. **Use consistent spacing** with Tailwind's spacing scale
3. **Leverage Tailwind plugins** for additional functionality
4. **Organize complex classes** with @apply or components
5. **Use PurgeCSS** (built into Tailwind v2+) to minimize file size

## Conclusion

Tailwind CSS provides a refreshing approach to styling web applications. Its utility-first methodology allows for rapid development without sacrificing customization. By composing small, single-purpose classes, you can build complex components while maintaining complete control over your design.

As you become more familiar with Tailwind's utility classes, you'll find that you can build interfaces faster and with more consistency than traditional CSS approaches.
    `,
    coverImage: "https://images.unsplash.com/photo-1517134191118-9d595e4c8c2b?q=80&w=1000&auto=format&fit=crop",
    tags: ["CSS", "Tailwind", "Frontend", "Web Development"],
    readTime: "6 min"
  },
  {
    id: "4",
    slug: "mastering-typescript-advanced-patterns",
    title: "Mastering TypeScript: Advanced Patterns and Best Practices",
    date: "2023-09-15",
    author: "Alex Thompson",
    excerpt: "Explore advanced TypeScript patterns and best practices to write more maintainable and type-safe code.",
    content: `
# Mastering TypeScript: Advanced Patterns and Best Practices

TypeScript has become the language of choice for many developers building large-scale applications. Its powerful type system helps catch errors at compile time rather than runtime, making your code more robust and maintainable. In this article, we'll explore advanced TypeScript patterns and best practices that will take your coding skills to the next level.

## Discriminated Unions

One of the most powerful patterns in TypeScript is the discriminated union. This pattern allows you to create a type that could be one of several types, but with a common property that lets TypeScript know which one it is.

\`\`\`typescript
// Define a discriminated union
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; sideLength: number }
  | { kind: "rectangle"; width: number; height: number };

// Function that uses the discriminated union
function calculateArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
    case "rectangle":
      return shape.width * shape.height;
    default:
      // Exhaustiveness checking
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}

// Usage
const circle: Shape = { kind: "circle", radius: 5 };
console.log(calculateArea(circle)); // 78.54...
\`\`\`

The \`never\` type in the default case ensures that if we add a new shape to our union but forget to update the \`calculateArea\` function, TypeScript will give us a compile-time error.

## Generic Constraints and Defaults

TypeScript's generics are incredibly powerful, especially when combined with constraints and defaults.

\`\`\`typescript
// Generic with constraint
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Usage
const user = { name: "John", age: 30 };
const name = getProperty(user, "name"); // Works fine
// const invalid = getProperty(user, "email"); // Error: "email" is not in keyof user

// Generic with default
interface DefaultGeneric<T = string> {
  value: T;
  getValue(): T;
}

// Implementation with string (default)
class StringValue implements DefaultGeneric {
  constructor(public value: string) {}
  getValue() {
    return this.value;
  }
}

// Implementation with number
class NumberValue implements DefaultGeneric<number> {
  constructor(public value: number) {}
  getValue() {
    return this.value;
  }
}
\`\`\`

## Utility Types

TypeScript provides several built-in utility types that can help you transform types in various ways:

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

// Partial - makes all properties optional
type PartialUser = Partial<User>;
// { id?: number; name?: string; email?: string; createdAt?: Date; updatedAt?: Date; }

// Pick - creates a type with only the specified properties
type UserBasicInfo = Pick<User, "id" | "name">;
// { id: number; name: string; }

// Omit - creates a type without the specified properties
type UserWithoutDates = Omit<User, "createdAt" | "updatedAt">;
// { id: number; name: string; email: string; }

// Record - creates a type with properties of specific types
type UserRoles = Record<string, boolean>;
// { [key: string]: boolean }

// ReturnType - extracts the return type of a function
function createUser(name: string, email: string): User {
  return { id: 1, name, email, createdAt: new Date(), updatedAt: new Date() };
}

type NewUser = ReturnType<typeof createUser>;
// User
\`\`\`

## Mapped Types

Mapped types allow you to create new types based on old ones by transforming properties:

\`\`\`typescript
// Make all properties nullable
type Nullable<T> = { [P in keyof T]: T[P] | null };
const nullableUser: Nullable<User> = {
  id: 1,
  name: null,
  email: "john@example.com",
  createdAt: new Date(),
  updatedAt: null,
};

// Make all properties readonly
type ReadonlyUser = { readonly [P in keyof User]: User[P] };
const readonlyUser: ReadonlyUser = {
  id: 1,
  name: "John",
  email: "john@example.com",
  createdAt: new Date(),
  updatedAt: new Date(),
};
// readonlyUser.name = "Jane"; // Error: Cannot assign to 'name' because it is a read-only property

// Conditional types with mapped types
type OptionalIfNullable<T> = { [K in keyof T]: null extends T[K] ? T[K] | undefined : T[K] };
\`\`\`

## Type Guards and Assertions

Type guards help you narrow down the type of a variable within a conditional block:

\`\`\`typescript
// User-defined type guard
function isString(value: unknown): value is string {
  return typeof value === "string";
}

function processValue(value: unknown) {
  if (isString(value)) {
    // TypeScript knows value is a string in this block
    console.log(value.toUpperCase());
  } else {
    console.log("Not a string:", value);
  }
}

// instanceof type guard
class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}

class Dog extends Animal {
  bark() {
    console.log("Woof!");
  }
}

function makeNoise(animal: Animal) {
  if (animal instanceof Dog) {
    // TypeScript knows animal is a Dog in this block
    animal.bark();
  } else {
    console.log("Unknown animal sound");
  }
}
\`\`\`

## Advanced Async Patterns

TypeScript works great with async/await and Promises:

\`\`\`typescript
// Generic async result type
interface Result<T, E = Error> {
  success: boolean;
  data?: T;
  error?: E;
}

// Async function with proper error handling
async function fetchUserData(userId: string): Promise<Result<User>> {
  try {
    const response = await fetch(\`/api/users/\${userId}\`);
    if (!response.ok) {
      return {
        success: false,
        error: new Error(\`HTTP error! status: \${response.status}\`),
      };
    }
    const data = await response.json();
    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error : new Error(String(error)),
    };
  }
}

// Usage
async function displayUser(userId: string) {
  const result = await fetchUserData(userId);
  if (result.success && result.data) {
    console.log(\`User: \${result.data.name}\`);
  } else {
    console.error(\`Error fetching user: \${result.error?.message}\`);
  }
}
\`\`\`

## Decorators

TypeScript supports decorators, which are a way to add annotations and metadata to your classes and class members:

\`\`\`typescript
// Method decorator
function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;
  
  descriptor.value = function(...args: any[]) {
    console.log(\`Calling \${propertyKey} with args: \${JSON.stringify(args)}\`);
    const result = originalMethod.apply(this, args);
    console.log(\`Method \${propertyKey} returned: \${JSON.stringify(result)}\`);
    return result;
  };
  
  return descriptor;
}

class Calculator {
  @log
  add(a: number, b: number): number {
    return a + b;
  }
}

const calc = new Calculator();
calc.add(1, 2);
// Output:
// Calling add with args: [1,2]
// Method add returned: 3
\`\`\`

## Best Practices

1. **Use strict mode**: Always enable \`"strict": true\` in your \`tsconfig.json\` to catch more potential issues.

2. **Avoid using \`any\`**: The \`any\` type defeats the purpose of using TypeScript. Use \`unknown\` instead when the type is truly unknown.

3. **Make illegal states unrepresentable**: Design your types so that invalid states can't be represented.

4. **Use readonly where appropriate**: Mark properties that shouldn't change as \`readonly\`.

5. **Leverage type inference**: Let TypeScript infer types when possible to reduce verbosity.

6. **Use const assertions**: For literal values, use \`as const\` to get more specific types.

\`\`\`typescript
// Without const assertion
const config = {
  endpoint: "/api",
  method: "GET",
};
// config.method has type string

// With const assertion
const configConst = {
  endpoint: "/api",
  method: "GET",
} as const;
// configConst.method has type "GET"
\`\`\`

7. **Use branded types for nominal typing**:

\`\`\`typescript
// Create branded types
type UserId = string & { readonly _brand: unique symbol };
type OrderId = string & { readonly _brand: unique symbol };

// Create factory functions
function createUserId(id: string): UserId {
  return id as UserId;
}

function createOrderId(id: string): OrderId {
  return id as OrderId;
}

// Usage
function processUser(userId: UserId) {
  // Process user
}

const userId = createUserId("user-123");
const orderId = createOrderId("order-456");

processUser(userId); // OK
// processUser(orderId); // Error: Argument of type 'OrderId' is not assignable to parameter of type 'UserId'
\`\`\`

## Conclusion

TypeScript offers a rich set of features that can help you write safer, more maintainable code. By leveraging advanced patterns like discriminated unions, generics, utility types, and type guards, you can create robust applications that are easier to refactor and extend.

Remember, the goal of TypeScript is not just to add types to JavaScript, but to make your development experience better and your applications more reliable. Use these patterns wisely, and you'll reap the benefits of TypeScript's powerful type system.
    `,
    coverImage: "https://images.unsplash.com/photo-1555066931-bf19f8fd1085?q=80&w=1000&auto=format&fit=crop",
    tags: ["TypeScript", "Programming", "Web Development", "JavaScript"],
    readTime: "10 min"
  },
  {
    id: "docker-ubuntu-server",
    slug: "installing-setting-up-docker-ubuntu-server",
    title: "Installing and Setting Up Docker on Ubuntu Server",
    date: "2023-12-15",
    author: "Developer Team",
    excerpt: "A comprehensive guide to installing Docker on Ubuntu Server, configuring it properly, and running your first containers with best practices for security and performance.",
    content: `
# Installing and Setting Up Docker on Ubuntu Server

Docker has become an essential tool for developers and system administrators, allowing applications to be packaged and run in isolated environments called containers. This guide will walk you through installing Docker on Ubuntu Server, configuring it properly, and getting started with containers.

## Prerequisites

- Ubuntu Server 20.04 LTS or newer
- A user with sudo privileges
- Internet connection

## Step 1: Update Your System

Before installing any new software, it's always a good practice to update your system:

\`\`\`bash
sudo apt update
sudo apt upgrade -y
\`\`\`

## Step 2: Install Required Dependencies

Install packages that allow apt to use repositories over HTTPS:

\`\`\`bash
sudo apt install -y apt-transport-https ca-certificates curl software-properties-common
\`\`\`

## Step 3: Add Docker's Official GPG Key

\`\`\`bash
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
\`\`\`

## Step 4: Set Up the Docker Repository

\`\`\`bash
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
\`\`\`

## Step 5: Install Docker Engine

Update the package database with the Docker packages from the newly added repo:

\`\`\`bash
sudo apt update
\`\`\`

Install Docker Engine, containerd, and Docker Compose:

\`\`\`bash
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
\`\`\`

## Step 6: Verify the Installation

Verify that Docker Engine is installed correctly by running the hello-world image:

\`\`\`bash
sudo docker run hello-world
\`\`\`

If successful, you'll see a message indicating that your installation is working correctly.

## Step 7: Configure Docker to Start on Boot

Enable Docker to start on system boot:

\`\`\`bash
sudo systemctl enable docker
\`\`\`

## Step 8: Add Your User to the Docker Group

To avoid typing sudo whenever you run the docker command, add your username to the docker group:

\`\`\`bash
sudo usermod -aG docker your-username
\`\`\`

Apply the new group membership by logging out and back in, or run:

\`\`\`bash
newgrp docker
\`\`\`

Verify you can run docker commands without sudo:

\`\`\`bash
docker run hello-world
\`\`\`

## Step 9: Configure Docker Daemon

Create a daemon.json file to configure Docker:

\`\`\`bash
sudo mkdir -p /etc/docker
sudo nano /etc/docker/daemon.json
\`\`\`

Add the following configuration (adjust as needed):

\`\`\`json
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  },
  "default-address-pools": [
    {"base": "172.17.0.0/16", "size": 24}
  ]
}
\`\`\`

Restart Docker to apply changes:

\`\`\`bash
sudo systemctl restart docker
\`\`\`

## Step 10: Set Up Docker Compose

Docker Compose is already installed with the docker-compose-plugin package. Verify its installation:

\`\`\`bash
docker compose version
\`\`\`

## Step 11: Running Your First Container

Let's run a simple web server container:

\`\`\`bash
docker run -d -p 80:80 --name webserver nginx
\`\`\`

This command:
- Runs an Nginx container in detached mode (-d)
- Maps port 80 of the container to port 80 on the host (-p 80:80)
- Names the container "webserver" (--name webserver)

Visit http://your-server-ip in a web browser to see the Nginx welcome page.

## Step 12: Basic Docker Commands

Here are some essential Docker commands to get you started:

- List running containers:
  \`\`\`bash
  docker ps
  \`\`\`

- List all containers (including stopped ones):
  \`\`\`bash
  docker ps -a
  \`\`\`

- Stop a container:
  \`\`\`bash
  docker stop webserver
  \`\`\`

- Start a container:
  \`\`\`bash
  docker start webserver
  \`\`\`

- Remove a container (must be stopped first):
  \`\`\`bash
  docker rm webserver
  \`\`\`

- List Docker images:
  \`\`\`bash
  docker images
  \`\`\`

- Pull an image from Docker Hub:
  \`\`\`bash
  docker pull ubuntu:20.04
  \`\`\`

## Step 13: Creating a Simple Docker Compose Application

Create a directory for your project:

\`\`\`bash
mkdir ~/docker-compose-demo
cd ~/docker-compose-demo
\`\`\`

Create a docker-compose.yml file:

\`\`\`bash
nano docker-compose.yml
\`\`\`

Add the following content:

\`\`\`yaml
version: '3'

services:
  web:
    image: nginx:latest
    ports:
      - "8080:80"
    volumes:
      - ./html:/usr/share/nginx/html
    restart: always

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: mydb
      MYSQL_USER: user
      MYSQL_PASSWORD: password
    volumes:
      - mysql-data:/var/lib/mysql
    restart: always

volumes:
  mysql-data:
\`\`\`

Create an HTML directory and index file:

\`\`\`bash
mkdir -p html
echo '<h1>Hello from Docker Compose!</h1>' > html/index.html
\`\`\`

Start the services:

\`\`\`bash
docker compose up -d
\`\`\`

Visit http://your-server-ip:8080 to see your web page.

## Step 14: Docker Security Best Practices

1. **Keep Docker Updated**: Regularly update Docker to the latest version.

2. **Use Official Images**: Prefer official images from Docker Hub or trusted sources.

3. **Scan Images for Vulnerabilities**:
   \`\`\`bash
   docker scan your-image-name
   \`\`\`

4. **Limit Container Resources**:
   \`\`\`bash
   docker run --memory="512m" --cpus="1.0" nginx
   \`\`\`

5. **Use Non-Root Users**: Create Dockerfiles that use non-root users:
   \`\`\`dockerfile
   FROM ubuntu:20.04
   RUN useradd -ms /bin/bash appuser
   USER appuser
   \`\`\`

6. **Use Docker Content Trust**:
   \`\`\`bash
   export DOCKER_CONTENT_TRUST=1
   \`\`\`

## Conclusion

You've successfully installed Docker on your Ubuntu Server and learned the basics of container management. Docker provides a powerful platform for developing, shipping, and running applications in isolated environments, making deployment more consistent and efficient.

As you continue your Docker journey, explore Docker networks, volumes, and more advanced Docker Compose configurations to build complex, multi-container applications.

Happy containerizing!
`,
    coverImage: "/images/projects/docker-ubuntu.jpg",
    tags: ["Docker", "Ubuntu", "DevOps", "Containers", "Server"],
    readTime: "12 min",
  }
];

// Function to get a blog post by slug
export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}

// Function to get all blog posts
export function getAllPosts(): BlogPost[] {
  return blogPosts;
}

// Function to get recent posts (limited number)
export function getRecentPosts(count: number = 3): BlogPost[] {
  return [...blogPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

// Function to get posts by tag
export function getPostsByTag(tag: string): BlogPost[] {
  return blogPosts.filter(post => post.tags.includes(tag));
} 