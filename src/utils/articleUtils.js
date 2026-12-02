export function getArticleImage(image) {
    if (!image) return null;

    return `data:image/png;base64,${image}`;
}

export function truncateText(text = "", max = 150) {
    if (text.length <= max) return text;
    const cut = text.slice(0, max);
    const lastSpace = cut.lastIndexOf(" ");
    return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd() + "…";
}
