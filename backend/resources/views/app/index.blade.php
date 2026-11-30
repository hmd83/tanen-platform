<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="refresh" content="3; url={{ config('webapp.url', 'https://app.tanen.eu') }}">
  <title>Redirecting to Tanen app...</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      text-align: center;
      padding-top: 200px;
    }
  </style>
</head>
<body>
  <h1>Redirecting...</h1>
  <p>You will be redirected in 3 seconds.</p>
  <p>If not, <a href="{{ config('webapp.url', 'https://app.tanen.eu') }}">click here</a>.</p>
</body>
</html>