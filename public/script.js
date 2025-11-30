const apiKey = 'cfe5aaddee45fe9a4d89f284690f01f1'; // Replace with your GNews API key
const newsContainer = document.getElementById('news-container');
const loader = document.getElementById('loader');
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const loadMoreBtn = document.getElementById('load-more-btn');

let page = 1;
let currentCategory = 'general';
let currentQuery = '';
let isLoading = false;

const fetchNews = async (category, pageNum, query = '') => {
    if (isLoading) return;
    isLoading = true;
    loader.style.display = 'block';

    let url;
    let gnewsQuery;

    if (query) {
        gnewsQuery = query;
        url = `/api/search?q=${gnewsQuery}&lang=en&page=${pageNum}&max=10&token=${apiKey}`;
    } else {
        gnewsQuery = category === 'general' ? 'breaking news' : category;
        url = `/api/top-headlines?category=${gnewsQuery}&lang=en&page=${pageNum}&max=10&token=${apiKey}`;
    }

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.articles) {
            displayNews(data.articles);
        } else {
            newsContainer.innerHTML = '<p class="text-center">Error fetching news. Please try again later.</p>';
        }
    } catch (error) {
        newsContainer.innerHTML = '<p class="text-center">Error fetching news. Please check your network connection.</p>';
    }

    loader.style.display = 'none';
    isLoading = false;
};

const displayNews = (articles) => {
    articles.forEach(article => {
        // Truncate title to 80 characters
        const title = article.title ? article.title.substring(0, 80) : 'No Title';
        // Truncate description to 150 characters
        const description = article.description ? article.description.substring(0, 150) : 'No description available';
        // Get source name - handle both string and object cases
        let source = 'News Source';
        if (article.source) {
            source = typeof article.source === 'string' ? article.source : (article.source.name || 'News Source');
        }
        // Fallback image
        const imageUrl = article.image || 'https://via.placeholder.com/300x200?text=No+Image';
        
        const newsCard = `
            <div class="col-lg-4 col-md-6">
                <div class="card news-card h-100">
                    <img src="${imageUrl}" class="card-img-top" alt="${title}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
                    <div class="card-body">
                        <h5 class="card-title">${title}</h5>
                        <p class="card-text">${description}</p>
                    </div>
                    <div class="card-footer bg-transparent border-0 pt-0">
                        <a href="${article.url}" target="_blank" class="btn btn-primary btn-sm">Read More</a>
                    </div>
                </div>
            </div>
        `;
        newsContainer.innerHTML += newsCard;
    });
};

document.querySelectorAll('.category-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        currentCategory = e.target.dataset.category;
        currentQuery = ''; // Clear search query when category is selected
        searchInput.value = ''; // Clear search input
        newsContainer.innerHTML = ''; // Clear news for new category
        page = 1;
        fetchNews(currentCategory, page);
    });
});

searchButton.addEventListener('click', (e) => {
    e.preventDefault();
    currentQuery = searchInput.value;
    currentCategory = ''; // Clear category when searching
    newsContainer.innerHTML = ''; // Clear news for new search
    page = 1;
    fetchNews(currentCategory, page, currentQuery);
});

loadMoreBtn.addEventListener('click', () => {
    page++;
    fetchNews(currentCategory, page, currentQuery);
});

// Initial load
fetchNews(currentCategory, page);
