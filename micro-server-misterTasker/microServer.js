const { createServer } = require('node:http');
const { parse } = require('node:url');
const WorkerController = require('./controllers/workerController'); // Fixed typo in the path
const { connectDB } = require('./config/database'); // Assuming you have a database configuration that exports a connectDB function

const hostname = '127.0.0.1';
const port = process.env.PORT || 3000;

// Wrapping the server startup in an async function to use await for DB connection
async function startServer() {
    try {
        await connectDB(); // Ensure DB connection before starting the server

        const server = createServer((req, res) => {
            // Set CORS headers
            res.setHeader('Access-Control-Allow-Origin', '*'); // Allows access from any origin
            res.setHeader('Access-Control-Allow-Methods', 'OPTIONS, GET, POST, PUT, DELETE'); // Specify methods to allow
            res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization'); // Specify headers to allow

            // Handling preflight requests
            if (req.method === 'OPTIONS') {
                res.statusCode = 204; // No content
                res.end();
                return;
            }

            // Parsing the URL from the request to retrieve the pathname
            const { pathname } = parse(req.url);

            // Basic routing logic
            switch (pathname) {
                case '/':
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'text/plain');
                    res.end('Hello Worker');
                    break;
                case '/start-worker':
                    WorkerController.startWorker(req, res);
                    break;
                case '/stop-worker':
                    WorkerController.stopWorker(req, res);
                    break;
                default:
                    res.statusCode = 404;
                    res.setHeader('Content-Type', 'text/plain');
                    res.end('404 Not Found');
            }
        });

        server.listen(port, hostname, () => {
            console.log(`Server running at http://${hostname}:${port}/`);
        });
    } catch (error) {
        console.error('Failed to connect to the database:', error);
        process.exit(1); // Exit process if DB connection fails
    }
}

startServer(); // Call the function to start the server
