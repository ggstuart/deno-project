function articlesFromList(list) {
    return `
    <article>
        <h3>${list.name}</h3>
        <p>This is a list</p>
    </article>
    `
}

export function homeView(lists) {
    return `
    <h2>Home page</h2>
    <p>We have ${lists.length} lists!</p>
    <section>
    ${lists.map(articlesFromList).join("")}
    </section>
    `;

}