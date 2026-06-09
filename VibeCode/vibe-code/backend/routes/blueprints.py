from fastapi import APIRouter, HTTPException
from models.blueprint import Blueprint

router = APIRouter(prefix="/api/blueprints", tags=["blueprints"])

BLUEPRINTS = [
    {
        "id": "velocity",
        "name": "Velocity Landing Page",
        "blueprint": "A modern SaaS landing page with hero section, features grid, pricing cards, and footer.",
        "headline": "Ship products 10x faster",
        "body": "The modern development platform that turns your ideas into production-ready applications.",
        "primaryCta": "Start Building Free",
        "secondaryCta": "Watch Demo",
    },
    {
        "id": "ecommerce",
        "name": "E-Commerce Store",
        "blueprint": "A full-featured e-commerce platform with product catalog, shopping cart, and checkout.",
        "headline": "Shop with confidence",
        "body": "Discover thousands of products from trusted sellers. Fast shipping, secure payments.",
        "primaryCta": "Start Shopping",
        "secondaryCta": "View Catalog",
    },
    {
        "id": "dashboard",
        "name": "Analytics Dashboard",
        "blueprint": "A comprehensive analytics dashboard with real-time charts and reporting.",
        "headline": "Understand your data",
        "body": "Get instant insights into your business metrics with customizable dashboards.",
        "primaryCta": "View Analytics",
        "secondaryCta": "Learn More",
    },
    {
        "id": "blog",
        "name": "Blog Platform",
        "blueprint": "A modern blogging platform with article management and reader engagement.",
        "headline": "Share your stories",
        "body": "Build and grow your audience with our intuitive content management system.",
        "primaryCta": "Start Writing",
        "secondaryCta": "Browse Posts",
    },
]

# Dummy file trees per blueprint — replace with real DB/storage later
FILE_TREES = {
    "velocity": [
        {
            "id": "project",
            "name": "velocity-project",
            "type": "folder",
            "children": [
                {
                    "id": "env",
                    "name": ".env.example",
                    "type": "file",
                    "path": ".env.example",
                    "content": "API_URL=http://localhost:8000\nAPP_NAME=Velocity\nDEBUG=true",
                },
                {
                    "id": "gitignore",
                    "name": ".gitignore",
                    "type": "file",
                    "path": ".gitignore",
                    "content": "node_modules/\n.env\n__pycache__/\ndist/\n.DS_Store",
                },
                {
                    "id": "indexhtml",
                    "name": "index.html",
                    "type": "file",
                    "path": "index.html",
                    "content": """<!DOCTYPE html>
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
    .btn { background: #7c3aed; color: white; border: none; border-radius: 999px; padding: 8px 20px; cursor: pointer; font-size: 14px; }
    .hero { text-align: center; padding: 80px 32px; }
    .badge { display: inline-block; padding: 4px 14px; border-radius: 999px; background: #f5f3ff; color: #7c3aed; font-size: 13px; font-weight: 500; margin-bottom: 20px; }
    h1 { font-size: 48px; font-weight: 800; color: #09090b; margin-bottom: 16px; line-height: 1.1; }
    .subtitle { color: #52525b; font-size: 15px; line-height: 1.7; max-width: 480px; margin: 0 auto 32px; }
    .actions { display: flex; gap: 12px; justify-content: center; }
    .btn-primary { background: #7c3aed; color: white; border: none; border-radius: 999px; padding: 12px 28px; font-size: 15px; cursor: pointer; }
    .btn-secondary { background: white; color: #09090b; border: 1px solid #d1d5db; border-radius: 999px; padding: 12px 28px; font-size: 15px; cursor: pointer; }
  </style>
</head>
<body>
  <nav>
    <div class="brand">Velocity</div>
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
</html>""",
                },
                {
                    "id": "backend-folder",
                    "name": "backend",
                    "type": "folder",
                    "children": [
                        {
                            "id": "main-py",
                            "name": "main.py",
                            "type": "file",
                            "path": "backend/main.py",
                            "content": "from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get('/')\ndef read_root():\n    return {'message': 'Hello from Velocity!'}\n",
                        },
                        {
                            "id": "models-py",
                            "name": "models.py",
                            "type": "file",
                            "path": "backend/models.py",
                            "content": "from pydantic import BaseModel\n\nclass User(BaseModel):\n    id: str\n    name: str\n    email: str\n",
                        },
                    ],
                },
                {
                    "id": "frontend-folder",
                    "name": "frontend",
                    "type": "folder",
                    "children": [
                        {
                            "id": "styles-css",
                            "name": "styles.css",
                            "type": "file",
                            "path": "frontend/styles.css",
                            "content": "body {\n  font-family: Inter, sans-serif;\n  background: #fafafa;\n  color: #09090b;\n}\n\n.container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 24px;\n}\n",
                        },
                        {
                            "id": "app-js",
                            "name": "app.js",
                            "type": "file",
                            "path": "frontend/app.js",
                            "content": "// Velocity frontend entry point\nconsole.log('Velocity app loaded')\n\ndocument.addEventListener('DOMContentLoaded', () => {\n  console.log('DOM ready')\n})\n",
                        },
                    ],
                },
            ],
        }
    ],
    "ecommerce": [
        {
            "id": "project",
            "name": "ecommerce-project",
            "type": "folder",
            "children": [
                {
                    "id": "indexhtml",
                    "name": "index.html",
                    "type": "file",
                    "path": "index.html",
                    "content": "<!DOCTYPE html>\n<html>\n<head><title>E-Commerce Store</title></head>\n<body><h1>Shop with confidence</h1></body>\n</html>",
                },
                {
                    "id": "products-js",
                    "name": "products.js",
                    "type": "file",
                    "path": "products.js",
                    "content": "const products = [\n  { id: 1, name: 'Product A', price: 29.99 },\n  { id: 2, name: 'Product B', price: 49.99 },\n]\n\nexport default products\n",
                },
            ],
        }
    ],
    "dashboard": [
        {
            "id": "project",
            "name": "dashboard-project",
            "type": "folder",
            "children": [
                {
                    "id": "indexhtml",
                    "name": "index.html",
                    "type": "file",
                    "path": "index.html",
                    "content": "<!DOCTYPE html>\n<html>\n<head><title>Analytics Dashboard</title></head>\n<body><h1>Understand your data</h1></body>\n</html>",
                },
                {
                    "id": "charts-js",
                    "name": "charts.js",
                    "type": "file",
                    "path": "charts.js",
                    "content": "// Chart configuration\nconst chartConfig = {\n  type: 'bar',\n  data: { labels: ['Jan','Feb','Mar'], datasets: [] },\n}\n",
                },
            ],
        }
    ],
    "blog": [
        {
            "id": "project",
            "name": "blog-project",
            "type": "folder",
            "children": [
                {
                    "id": "indexhtml",
                    "name": "index.html",
                    "type": "file",
                    "path": "index.html",
                    "content": "<!DOCTYPE html>\n<html>\n<head><title>Blog Platform</title></head>\n<body><h1>Share your stories</h1></body>\n</html>",
                },
                {
                    "id": "posts-js",
                    "name": "posts.js",
                    "type": "file",
                    "path": "posts.js",
                    "content": "const posts = [\n  { id: 1, title: 'Hello World', content: 'My first post' },\n]\n\nexport default posts\n",
                },
            ],
        }
    ],
}


@router.get("/", response_model=list[Blueprint])
def get_blueprints():
    return BLUEPRINTS


@router.get("/{blueprint_id}", response_model=Blueprint)
def get_blueprint(blueprint_id: str):
    match = next((b for b in BLUEPRINTS if b["id"] == blueprint_id), None)
    if not match:
        raise HTTPException(status_code=404, detail="Blueprint not found")
    return match


@router.get("/{blueprint_id}/files")
def get_blueprint_files(blueprint_id: str):
    """Return file tree for a blueprint."""
    files = FILE_TREES.get(blueprint_id, [])
    return files
