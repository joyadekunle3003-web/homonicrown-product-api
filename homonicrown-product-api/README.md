# Homonicrown Business Ventures Product API

A simple Express.js API for managing Homonicrown products.

## Run the project

You need Node.js installed.

1. Open this folder in VS Code.
2. Open the terminal in this folder.
3. Run `npm install`.
4. Run `npm start`.
5. Visit `http://localhost:3000`.

## API routes

| Method | URL | Purpose |
|---|---|---|
| GET | `/` | Welcome message |
| POST | `/products` | Create a product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get one product by ID |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

## Example JSON for creating a product

Choose Body > raw > JSON in Postman or Thunder Client:

```json
{
  "name": "Leather Shoes",
  "category": "Shoes",
  "price": 30000,
  "description": "A pair of leather shoes"
}
```

## Storage

The products are stored in a JavaScript array in the server's memory. They reset to the sample products whenever the server restarts. This is expected for this assignment's in-memory storage requirement.
