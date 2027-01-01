## node-learning.js

```js
// -----------------------------------------------------------------------------------------------------------------------------

/**
 * Summary:
 * Module: File System:
 * 1. fs.readFile(): Read file content
 * 2. fs.writeFile(): Write content to file
 * 3. fs.readdir(): Read directory contents
 * 4. fs.appendFile(): Append content to file
 * 5. fs.createReadStream(): Read large files in chunks
 *
 * Module: HTTP:
 * 1. http.createServer(): Create a basic HTTP server
 * 2. http.get(): Fetch data from a URL
 * 3. http.request(): Make HTTP requests
 *
 * Request/Response handling:
 * 1. req.method: Get HTTP method
 * 2. req.url: Get request URL
 * 3. req.ip: Get client IP address
 * 4. req.connection.remoteAddress: Get client IP address
 * 5. req.connection: Access connection information
 * 6. req.cookies: Access cookies sent by the client
 * 7. req.on('data'): Handle incoming data
 * 8. req.on('end'): End of data reception
 * 9. res.write(): Write response data
 * 10. res.writeHead(): Set response headers
 * 11. res.end(): End the response
 *
 * Module: HTTPS:
 * 1. https.get(): Fetch data from a secure URL
 *
 * Module: Path:
 * 1. path.join(): Join path segments
 *
 * Module: Process:
 * 1. process.argv: Access command-line arguments
 *
 * Module: Net:
 * 1. net.createServer(): Create a TCP server
 *
 * Module: URL:
 * 1. url.parse(): Parse a URL into components
 *
 * Module: Events:
 * 1. events.EventEmitter: Create and handle custom events
 *
 * Module: Other Packages:
 * 1. axios: Make HTTP requests
 * 2. cheerio: Parse HTML content
 * 3. nodemailer: Send emails
 * 4. formidable: Handle file uploads
 * 5. string_decoder.StringDecoder: Decode buffer data to strings
 * 6. form-data: Handle form data for file uploads
 */

// -----------------------------------------------------------------------------------------------------------------------------
```

## nodejs-coding.js

```js
// ============================================================
// QUICK MODULE REFERENCE
// ============================================================
//
// File System:
// fs.readFile(), fs.writeFile(), fs.appendFile()
// fs.readdir(), fs.stat(), fs.access()
// fs.createReadStream(), fs.createWriteStream(), fs.watch()
//
// HTTP:
// http.createServer(), http.request(), http.get()
//
// HTTPS:
// https.get()
//
// Path:
// path.join(), path.resolve()
//
// Process:
// process.argv, process.env
//
// Network:
// net.createServer()
//
// URL:
// URL, URLSearchParams
//
// Events:
// EventEmitter, .on(), .emit()
//
// Other Packages:
// nodemailer
//
// ============================================================
```

## express-learning.js

```js
// -----------------------------------------------------------------------------------------------------------------------------

/**
 * Summary:
 * Request Object:
 * 1. req.params: Access path parameters
 * 2. req.query: Access query parameters
 * 3. req.body: Access POST request body data
 * 4. req.headers: Access HTTP headers
 * 5. req.method: Get the HTTP method of the request
 * 6. req.url: Get the requested URL
 * 7. req.ip: Get the client's IP address
 * 8. req.connection: Access connection information
 * 9. req.cookies: Access cookies sent by the client
 * 10. req.session: Access session data
 * 
 * Response Object:
 * 1. res.send(): Send a response to the client
 * 2. res.json(): Send a JSON response
 * 3. res.status(): Set the HTTP status code
 * 4. res.redirect(): Redirect to another URL
 * 5. res.set(): Set HTTP headers
 * 6. res.cookie(): Set cookies
 * 7. res.clearCookie(): Clear cookies
 * 8. res.render(): Render a view template
 * 9. res.download(): Prompt file download
 * 10. res.end(): End the response
 * 11. res.type(): Set the Content-Type header
 * 
 * Middleware:
 * 1. app.use(): Apply middleware functions
 * 2. next(): Pass control to the next middleware
 * 
 * Error Handling:
 * 1. Error-handling middleware functions
 * 2. try-catch blocks for async operations
 * 3. Custom error classes
 * 4. Logging errors
 * 5. Sending appropriate HTTP status codes and messages
 * 
 * Routing:
 * 1. app.get(): Handle GET requests
 * 2. app.post(): Handle POST requests
 * 3. app.put(): Handle PUT requests
 * 4. app.delete(): Handle DELETE requests
 * 
 * Static Files:
 * 1. express.static(): Serve static files from a directory
 * 
 * Third party libraries:
 * 1. body-parser: Parse incoming request bodies
 * 2. express-session: Manage user sessions
 * 3. mongoose: Connect to MongoDB and define schemas
 * 4. jsonwebtoken: Implement JWT authentication
 * 5. multer: Handle file uploads
 * 6. cors: Enable Cross-Origin Resource Sharing
 * 7. axios: Make HTTP requests
 * 8. rate-limit: Implement rate limiting for APIs
 */

// -----------------------------------------------------------------------------------------------------------------------------
```

## express-coding.js

```js
// ============================================================
// QUICK EXPRESS REFERENCE
// ============================================================
//
// Application:
// express(), app.listen()
//
// Routing:
// app.get(), app.post(), app.put(), app.patch(), app.delete()
//
// Middleware:
// app.use(), next()
//
// Request:
// req.params, req.query, req.body, req.headers
//
// Response:
// res.send(), res.json(), res.status(), res.redirect()
//
// Error handling:
// next(error), error-handling middleware
//
// Authentication:
// JWT, express-session, bcrypt
//
// Database:
// mongoose.connect(), Model.find(), Model.create()
// Model.findById(), Model.findByIdAndUpdate()
// Model.findByIdAndDelete()
//
// File uploads:
// multer(), upload.single()
//
// External APIs:
// axios.get(), axios.post()
//
// Security:
// cors(), rateLimit(), validationResult(), sanitizeHtml()
//
// ============================================================
```