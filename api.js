 export async function getData() {
    const data = await fetch("https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=31471c193ca5470bb9a23a1c018c6160")
    return data.json();
}