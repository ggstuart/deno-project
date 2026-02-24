export function render(viewFn, viewData, status=200) {
    const content = viewFn(viewData);
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>List manager</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    
    <header>
        <h1>List manager</h1>
        <nav>
            <a href="/">Home</a>
        </nav>
    </header>
    <main>
    ${content}
    </main>
    <footer>
        &copy; app developers
    </footer>

</body>
</html>
    `;
    const headers = {"content-type": "text/html"};
    return new Response(html, {headers, status});
}