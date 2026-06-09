// All the fake data lives here
// When backend is ready, we delete this file and use real API instead

export const projects = [
  {
    id: 'velocity',
    name: 'Velocity Landing Page',
    blueprint: 'A modern SaaS landing page with hero section, features grid, pricing cards, and footer.',
    headline: 'Ship products 10x faster',
    body: 'The modern development platform that turns your ideas into production-ready applications.',
    primaryCta: 'Start Building Free',
    secondaryCta: 'Watch Demo',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Store',
    blueprint: 'A full-featured e-commerce platform with product catalog, shopping cart, and checkout.',
    headline: 'Shop with confidence',
    body: 'Discover thousands of products from trusted sellers. Fast shipping, secure payments.',
    primaryCta: 'Start Shopping',
    secondaryCta: 'View Catalog',
  },
  {
    id: 'dashboard',
    name: 'Analytics Dashboard',
    blueprint: 'A comprehensive analytics dashboard with real-time charts and reporting.',
    headline: 'Understand your data',
    body: 'Get instant insights into your business metrics with customizable dashboards.',
    primaryCta: 'View Analytics',
    secondaryCta: 'Learn More',
  },
  {
    id: 'blog',
    name: 'Blog Platform',
    blueprint: 'A modern blogging platform with article management and reader engagement.',
    headline: 'Share your stories',
    body: 'Build and grow your audience with our intuitive content management system.',
    primaryCta: 'Start Writing',
    secondaryCta: 'Browse Posts',
  },
]

export const fileTree = [
  {
    id: 'project',
    name: 'project',
    type: 'folder',
    children: [
      {
        id: 'env',
        name: '.env.example',
        type: 'file',
        path: '.env.example',
        content: 'DATABASE_URL=mongodb://localhost:27017\nAPI_KEY=your_api_key_here\nSECRET_KEY=your_secret_key\nDEBUG=True',
      },
      {
        id: 'gitignore',
        name: '.gitignore',
        type: 'file',
        path: '.gitignore',
        content: 'node_modules/\n.env\n__pycache__/\n*.pyc\n.DS_Store\ndist/',
      },
      {
        id: 'backend',
        name: 'backend',
        type: 'folder',
        children: [
          {
            id: 'database',
            name: 'config/database.py',
            type: 'file',
            path: 'backend/config/database.py',
            content: 'from pymongo import MongoClient\n\nclient = MongoClient("mongodb://localhost:27017")\ndb = client["senzai"]\n\ndef get_db():\n    return db',
          },
          {
            id: 'middleware',
            name: 'middleware/auth_middleware.py',
            type: 'file',
            path: 'backend/middleware/auth_middleware.py',
            content: 'from fastapi import Request\n\nasync def auth_middleware(request: Request, call_next):\n    token = request.headers.get("Authorization")\n    if not token:\n        return {"error": "Unauthorized"}\n    return await call_next(request)',
          },
          {
            id: 'models',
            name: 'models/user.py',
            type: 'file',
            path: 'backend/models/user.py',
            content: 'from pydantic import BaseModel\nfrom typing import Optional\n\nclass User(BaseModel):\n    id: str\n    name: str\n    email: str\n    role: Optional[str] = "user"',
          },
          {
            id: 'main',
            name: 'main.py',
            type: 'file',
            path: 'backend/main.py',
            content: 'from fastapi import FastAPI\nfrom fastapi.middleware.cors import CORSMiddleware\n\napp = FastAPI()\n\napp.add_middleware(\n    CORSMiddleware,\n    allow_origins=["*"],\n    allow_methods=["*"],\n    allow_headers=["*"],\n)\n\n@app.get("/")\ndef read_root():\n    return {"message": "Hello from SenzAI!"}',
          },
          {
  id: 'indexhtml',
  name: 'index.html',
  type: 'file',
  path: 'index.html',
  content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Velocity - Ship Faster</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    nav { display: flex; justify-content: space-between; align-items: center; padding: 16px 32px; border-bottom: 1px solid #f3f4f6; }
    .brand { font-size: 18px; font-weight: 700; }
    .nav-links { display: flex; gap: 24px; }
    .nav-links a { color: #4b5563; text-decoration: none; font-size: 14px; }
    .btn { background: #1a202c; color: white; border: none; border-radius: 999px; padding: 8px 20px; cursor: pointer; font-size: 14px; }
    .hero { text-align: center; padding: 80px 32px; }
    .badge { display: inline-block; padding: 4px 14px; border-radius: 999px; background: #dbeafe; color: #2563eb; font-size: 13px; font-weight: 500; margin-bottom: 20px; }
    h1 { font-size: 48px; font-weight: 800; color: #1a202c; margin-bottom: 16px; line-height: 1.1; }
    .subtitle { color: #4b5563; font-size: 15px; line-height: 1.7; max-width: 480px; margin: 0 auto 32px; }
    .actions { display: flex; gap: 12px; justify-content: center; }
    .btn-secondary { background: white; color: #1a202c; border: 1px solid #d1d5db; border-radius: 999px; padding: 12px 28px; font-size: 15px; cursor: pointer; }
    .btn-primary { background: #1a202c; color: white; border: none; border-radius: 999px; padding: 12px 28px; font-size: 15px; cursor: pointer; }
  </style>
</head>
<body>
  <nav>
    <div class="brand">Velocity</div>
    <div class="nav-links">
      <a href="#">Features</a>
      <a href="#">Pricing</a>
    </div>
    <button class="btn">Get Started</button>
  </nav>
  <div class="hero">
    <span class="badge">Now in Beta</span>
    <h1>Ship products 10x faster</h1>
    <p class="subtitle">The modern development platform that turns your ideas into production-ready applications.</p>
    <div class="actions">
      <button class="btn-primary">Start Building Free</button>
      <button class="btn-secondary">Watch Demo</button>
    </div>
  </div>
</body>
</html>`,
},
        ],
      },
    ],
  },
]