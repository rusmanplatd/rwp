import type { I18nBlogPost } from '../types';

export const golangCrudRestApiTutorialPost: I18nBlogPost = {
    id: "golang-crud-rest-api-tutorial",
    slug: "building-golang-crud-rest-api-database-jwt",
    translations: {
      en: {
        title: "Building a Golang CRUD REST API with Database and JWT Authentication",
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
        `
      },
      id: {
        title: "Membangun Golang CRUD REST API dengan Database dan Autentikasi JWT",
        excerpt: "Pelajari cara membangun REST API lengkap di Go dengan integrasi database, operasi CRUD, dan autentikasi JWT yang aman untuk aplikasi web Anda.",
        content: `
# Membangun Golang CRUD REST API dengan Database dan Autentikasi JWT

Dalam tutorial ini, kita akan membangun REST API lengkap menggunakan Go (Golang) dengan integrasi database dan autentikasi JWT. API ini akan mendukung semua operasi CRUD (Create, Read, Update, Delete) dan mengamankan endpoint menggunakan JSON Web Tokens.

## Prasyarat

- Go 1.18 atau lebih tinggi terinstal
- Pengetahuan dasar tentang sintaks dan konsep Go
- Database PostgreSQL atau MySQL
- Git untuk kontrol versi

## Struktur Proyek

Kita akan mengorganisir proyek kita dengan pendekatan arsitektur bersih:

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

## Langkah 1: Menyiapkan Proyek

Pertama, mari buat proyek kita dan inisialisasi modul Go:

\`\`\`bash
mkdir -p go-rest-api/cmd/api
cd go-rest-api
go mod init github.com/yourusername/go-rest-api
\`\`\`

## Langkah 2: Database Configuration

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

## Langkah 3: Membuat Model

Mari definisikan model User kita:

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
	Password  string    \`json:"-"\` // Password tidak akan disertakan dalam respons JSON
	CreatedAt time.Time \`json:"created_at"\`
	UpdatedAt time.Time \`json:"updated_at"\`
}

// HashPassword mengenkripsi password pengguna sebelum menyimpan ke database
func (u *User) HashPassword() error {
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(u.Password), bcrypt.DefaultCost)
	if err != nil {
		return err
	}
	u.Password = string(hashedPassword)
	return nil
}

// ComparePassword membandingkan password yang diberikan dengan hash yang tersimpan
func (u *User) ComparePassword(password string) error {
	return bcrypt.CompareHashAndPassword([]byte(u.Password), []byte(password))
}

// BeforeCreate hook untuk mengenkripsi password sebelum membuat user
func (u *User) BeforeCreate(tx *gorm.DB) error {
	return u.HashPassword()
}
\`\`\`

## Langkah 4: Package Autentikasi JWT

Mari buat package untuk menangani pembuatan dan validasi token JWT:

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
	// Ambil JWT secret dari environment
	jwtSecret := os.Getenv("JWT_SECRET")
	if jwtSecret == "" {
		jwtSecret = "default_secret" // Hanya untuk pengembangan
	}

	// Atur waktu kedaluwarsa
	expirationTime := time.Now().Add(24 * time.Hour)
	
	// Buat klaim
	claims := &JWTClaim{
		UserID: user.ID,
		Email:  user.Email,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(expirationTime),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
			NotBefore: jwt.NewNumericDate(time.Now()),
		},
	}
	
	// Buat token dengan klaim
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	
	// Generate token terenkripsi
	tokenString, err := token.SignedString([]byte(jwtSecret))
	if err != nil {
		return "", err
	}
	
	return tokenString, nil
}

func ValidateToken(tokenString string) (*JWTClaim, error) {
	// Ambil JWT secret dari environment
	jwtSecret := os.Getenv("JWT_SECRET")
	if jwtSecret == "" {
		jwtSecret = "default_secret" // Hanya untuk pengembangan
	}
	
	// Parse token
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
	
	// Validasi token
	if !token.Valid {
		return nil, errors.New("token tidak valid")
	}
	
	// Type assertion untuk mendapatkan klaim
	claims, ok := token.Claims.(*JWTClaim)
	if !ok {
		return nil, errors.New("tidak bisa mengurai klaim")
	}
	
	// Periksa apakah token sudah kedaluwarsa
	if claims.ExpiresAt.Time.Before(time.Now()) {
		return nil, errors.New("token kedaluwarsa")
	}
	
	return claims, nil
}
\`\`\`

## Langkah 5: Repository User

Mari buat layer repository untuk menangani operasi database:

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
			return nil, errors.New("user tidak ditemukan")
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
			return nil, errors.New("user tidak ditemukan")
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

## Langkah 6: Layanan Autentikasi

Sekarang, mari buat layer service untuk autentikasi:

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
		return errors.New("user dengan email ini sudah ada")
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

## Langkah 7: User Service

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

## Langkah 8: Authentication Middleware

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
		// Ambil header Authorization
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "header authorization diperlukan"})
			c.Abort()
			return
		}
		
		// Periksa apakah itu token Bearer
		parts := strings.Split(authHeader, " ")
		if len(parts) != 2 || parts[0] != "Bearer" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "format header authorization tidak valid"})
			c.Abort()
			return
		}
		
		// Validasi token
		tokenString := parts[1]
		claims, err := jwt.ValidateToken(tokenString)
		if err != nil {
			c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
			c.Abort()
			return
		}
		
		// Atur ID user dalam konteks
		c.Set("userID", claims.UserID)
		c.Set("email", claims.Email)
		
		c.Next()
	}
}
\`\`\`

## Langkah 9: Authentication Handler

Sekarang, mari buat handler untuk autentikasi:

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
	
	c.JSON(http.StatusCreated, gin.H{"message": "user berhasil didaftarkan"})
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

## Langkah 10: User Handler

Mari buat handler untuk operasi user:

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
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID user tidak valid"})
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
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID user tidak valid"})
		return
	}
	
	// Check if user exists
	user, err := h.userService.GetUser(uint(id))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
		return
	}
	
	// Parse body request
	var req UpdateUserRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	// Perbarui field user
	if req.Name != "" {
		user.Name = req.Name
	}
	if req.Email != "" {
		user.Email = req.Email
	}
	
	// Simpan perubahan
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
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID user tidak valid"})
		return
	}
	
	if err := h.userService.DeleteUser(uint(id)); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	
	c.JSON(http.StatusOK, gin.H{"message": "user berhasil dihapus"})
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
	// Ambil ID user dari konteks (ditetapkan oleh middleware auth)
	userID, exists := c.Get("userID")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "tidak diotorisasi"})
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

## Langkah 11: Aplikasi Utama

Akhirnya, mari buat file aplikasi utama kita:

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
	// Muat variabel lingkungan
	err := godotenv.Load()
	if err != nil {
		log.Println("Error loading .env file, using environment variables")
	}
	
	// Inisialisasi database
	database.InitDB()
	
	// Auto migrate model
	database.DB.AutoMigrate(&models.User{})
	
	// Inisialisasi repository
	userRepo := repository.NewUserRepository()
	
	// Inisialisasi service
	authService := service.NewAuthService(userRepo)
	userService := service.NewUserService(userRepo)
	
	// Inisialisasi handler
	authHandler := handlers.NewAuthHandler(authService)
	userHandler := handlers.NewUserHandler(userService)
	
	// Setup router
	router := gin.Default()
	
	// Route publik
	router.POST("/api/auth/register", authHandler.Register)
	router.POST("/api/auth/login", authHandler.Login)
	
	// Route terproteksi
	api := router.Group("/api")
	api.Use(middleware.AuthMiddleware())
	{
		// Route user
		api.GET("/users", userHandler.ListUsers)
		api.GET("/users/:id", userHandler.GetUser)
		api.PUT("/users/:id", userHandler.UpdateUser)
		api.DELETE("/users/:id", userHandler.DeleteUser)
		
		// Route profil
		api.GET("/profile", userHandler.GetProfile)
	}
	
	// Ambil port dari lingkungan atau gunakan default
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	
	// Mulai server
	log.Printf("Server berjalan di port %s", port)
	if err := router.Run(":" + port); err != nil {
		log.Fatal("Gagal memulai server:", err)
	}
}
\`\`\`

## Langkah 12: Buat File .env

Buat file .env di root proyek Anda:

\`\`\`
DB_USER=postgres
DB_PASSWORD=password_anda
DB_HOST=localhost
DB_PORT=5432
DB_NAME=go_rest_api
JWT_SECRET=kunci_rahasia_anda
PORT=8080
\`\`\`

## Langkah 13: Menyiapkan Dependensi

Inisialisasi modul Go Anda dan instal dependensi:

\`\`\`bash
go mod init github.com/yourusername/go-rest-api
go get -u github.com/gin-gonic/gin
go get -u gorm.io/gorm
go get -u gorm.io/driver/postgres
go get -u github.com/joho/godotenv
go get -u github.com/golang-jwt/jwt/v4
go get -u golang.org/x/crypto/bcrypt
\`\`\`

## Langkah 14: Menjalankan Aplikasi

Sekarang Anda dapat menjalankan aplikasi Anda:

\`\`\`bash
go run cmd/api/main.go
\`\`\`

## Menguji API

Anda dapat menguji API Anda menggunakan alat seperti Postman atau curl:

### Mendaftarkan user baru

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

Ini akan mengembalikan token JWT yang dapat Anda gunakan untuk permintaan terautentikasi.

### Mendapatkan profil user (terautentikasi)

\`\`\`bash
curl -X GET http://localhost:8080/api/profile \
  -H "Authorization: Bearer TOKEN_JWT_ANDA"
\`\`\`

## Kesimpulan

Anda telah berhasil membangun REST API lengkap di Go dengan integrasi database dan autentikasi JWT. API ini menyediakan fondasi yang kuat untuk aplikasi web Anda, dengan autentikasi pengguna yang aman dan operasi CRUD lengkap.

### Manfaat Utama Arsitektur Ini

1. **Pemisahan Kepentingan yang Bersih** - Arsitektur berlapis kita (handlers, services, repositories) membuat kode dapat dipelihara dan diuji.

2. **Keamanan** - Dengan autentikasi JWT dan enkripsi password, API kita menerapkan praktik keamanan penting.

3. **Skalabilitas** - Desain modular memungkinkan ekstensi yang mudah saat aplikasi Anda berkembang.

4. **Abstraksi Database** - GORM menyediakan antarmuka yang bersih untuk bekerja dengan database tanpa menulis SQL mentah.

Selamat coding dengan Go!
        `
      }
    },
    author: "Developer Team",
    date: "2023-12-15",
    coverImage: "/images/projects/golang-api.jpg",
    tags: ["golang", "api", "rest", "database", "jwt", "authentication", "crud"],
    readTime: {
      en: "15 min",
      id: "15 menit"
    }
  }