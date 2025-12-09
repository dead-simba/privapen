export const DEFAULT_CODE = `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: system-ui, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    .card {
      background: rgba(255, 255, 255, 0.2);
      padding: 2rem;
      border-radius: 1rem;
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      text-align: center;
    }
    h1 { margin-top: 0; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello, PrivaPen!</h1>
    <p>Edit this code to see changes live.</p>
    <button onclick="alert('It works!')" style="padding: 10px 20px; border: none; border-radius: 5px; background: white; color: #764ba2; font-weight: bold; cursor: pointer; margin-top: 10px;">
      Click Me
    </button>
  </div>
</body>
</html>`;

export const APP_NAME = "PrivaPen";