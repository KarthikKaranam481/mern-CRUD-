# Trail-1: User Management API

A Node.js/Express REST API for managing users with MongoDB persistence.

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update as needed:

```bash
cp .env.example .env
```

**`.env` configuration:**

```
MONGO_URI=mongodb://127.0.0.1:27017
DB_NAME=test
PORT=3000
```

### 3. Ensure MongoDB is Running

- **Local MongoDB:** `mongod` (ensure service is running)
- **MongoDB Atlas:** Update `MONGO_URI` with your connection string

### 4. Start the Server

```bash
npm start
# or
node server.js
```

Expected output:

```
DB connected to database: test
Server is running http://localhost:3000
```

## MongoDB Compass Setup

To view your data in MongoDB Compass:

1. **Open Compass** and connect to your MongoDB instance
   - Default: `mongodb://localhost:27017`
   - Or your MongoDB Atlas connection string

2. **Navigate to the database**
   - Look for database: `test` (or your custom `DB_NAME`)
   - Expand to see the `users` collection
   - Click `users` to view all documents

3. **Refresh if needed**
   - Compass may need a refresh to show new collections
   - Press `Ctrl+R` or use the refresh button

## API Endpoints

### GET /users

Retrieve all users

```bash
curl http://localhost:3000/users
```

### POST /users

Create a new user

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","roll":1}'
```

### GET /users/:id

Retrieve a specific user

```bash
curl http://localhost:3000/users/6a3114cf4bb680abdd84d81f
```

### PUT /users/:id

Update a user

```bash
curl -X PUT http://localhost:3000/users/6a3114cf4bb680abdd84d81f \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name"}'
```

### DELETE /users/:id

Delete a user

```bash
curl -X DELETE http://localhost:3000/users/6a3114cf4bb680abdd84d81f
```

## Testing with Thunder Client

1. **Create POST request**
   - URL: `http://localhost:3000/users`
   - Method: `POST`
   - Header: `Content-Type: application/json`
   - Body (JSON):

   ```json
   {
     "name": "Your Name",
     "email": "your@email.com",
     "roll": 1
   }
   ```

2. **Verify in MongoDB Compass**
   - Open Compass
   - Navigate to `test` database → `users` collection
   - You should see your newly created document

## Fixed Issues

✅ **MongoDB Import:** Fixed typo `mogodb` → `mongodb`  
✅ **Route Handlers:** Corrected Express route syntax (router.post/get/put/delete)  
✅ **Handler Responses:** Now return actual service results instead of undefined variables  
✅ **Model Imports:** Fixed ObjectId import and collection method calls  
✅ **Database Connection:** Added defaults for MONGO_URI and DB_NAME  
✅ **Error Handling:** Added middleware to handle malformed JSON gracefully  
✅ **Collection Creation:** Ensures `users` collection exists on startup  
✅ **Port Configuration:** Added default port (3000) when not specified

## Troubleshooting

### Database not visible in Compass

- Verify MongoDB is running
- Check `MONGO_URI` and `DB_NAME` in `.env`
- Refresh Compass (Ctrl+R)
- Ensure collections have been created (POST a user first)

### JSON parsing errors in Thunder Client

- Verify request `Content-Type` header is `application/json`
- Ensure request body is valid JSON (use proper quotes)
- Check the response for error details

### Connection refused

- Verify MongoDB is running: `mongod` (local) or check Atlas cluster
- Confirm `MONGO_URI` points to correct MongoDB instance
