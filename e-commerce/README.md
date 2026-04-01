# E-Commerce Project Setup

## Prerequisites

To run the authentication and database features (PHP + SQLite), you need **PHP** installed on your system.

### Option 1: Using XAMPP (Recommended for Beginners)

1. Download and install [XAMPP](https://www.apachefriends.org/index.html).
2. Move this entire project folder into `C:\xampp\htdocs\`.
   - Result: `C:\xampp\htdocs\e-commerce\...`
3. Start "Apache" from the XAMPP Control Panel.
4. Open your browser and visit: `http://localhost/e-commerce/pages/home/home.html`

### Option 2: Using Built-in PHP Server (If PHP is defined in PATH)

1. Open the terminal in this project directory.
2. Run the following command:
   ```bash
   php -S localhost:8000
   ```
   _(If you get "command not found", you need to install PHP or add it to your PATH)_
3. Open your browser and visit: [http://localhost:8000/pages/home/home.html](http://localhost:8000/pages/home/home.html)

## Features

- **Shop**: Browse items.
- **Cart**: Add items, view summary, persistent storage.
- **Auth**: Register/Login (stored in `backend/ecommerce.db`).
- **Admin**: View users at `pages/admin/admin.php`.
