// WebCards caches cards for an hour. Recheck older topics only when filtering,
// using the same paginated list request, never a request per repository.
const cardLifetime = 60 * 60 * 1000;
const topicLifetime = 60 * 1000;

function topicsOf(repo) {
    return (repo.topics ?? repo.repoTopics ?? []).map(topic => topic.toLowerCase());
}

async function fetchTopics(api, user) {
    const topics = new Map();
    for (let page = 1; ; page++) {
        const repos = await api.getData(`users/${user}/repos?per_page=100&page=${page}&sort=created&direction=desc`);
        for (const repo of repos) {
            if (!repo.fork) topics.set(repo.name.toLowerCase(), topicsOf(repo));
        }
        if (repos.length < 100) return topics;
    }
}

// WebCards accepts one initialisation per script. Each Astro visit has a fresh
// template and script instance, while the library shares its one-hour cache.
document.addEventListener('astro:page-load', () => {
    const template = document.getElementById('projects-template');
    const filters = document.getElementById('project-filters');
    const status = document.getElementById('project-status');
    let grid = document.getElementById('projects-grid');
    if (!grid || !template || !filters || !status) return;

    const cards = template.content.firstElementChild;
    const user = cards.dataset.user.toLowerCase();
    const selected = () => filters.querySelector('input:checked').value;
    let topics = new Map();
    let emptyMessage = status.dataset.loading;
    let api;
    let refreshAt = Infinity;

    function render() {
        const category = selected();
        let visible = 0;
        for (const card of grid.children) {
            const name = card.querySelector('.gh-repos-cards-name').textContent.toLowerCase();
            card.hidden = category !== 'all' && !topics.get(name)?.includes(category);
            if (!card.hidden) visible++;
        }
        status.classList.toggle('sr-only', visible > 0);
        status.textContent = visible ? `${status.dataset.count}: ${visible}` : emptyMessage;
    }

    async function applyFilter() {
        if (selected() !== 'all' && Date.now() >= refreshAt) {
            refreshAt = Infinity;
            emptyMessage = status.dataset.loading;
            render();
            try {
                topics = await fetchTopics(api, user);
                emptyMessage = status.dataset.empty;
            } catch {
                // Keep cached matches without claiming that other categories are empty.
                emptyMessage = status.dataset.error;
            }
            refreshAt = Date.now() + topicLifetime;
        }
        render();
    }

    // Keep the chosen category when switching between the two languages.
    const initial = new URLSearchParams(location.search).get('topic')?.toLowerCase();
    for (const input of filters.querySelectorAll('input')) {
        if (input.value === initial) input.checked = true;
    }
    filters.addEventListener('change', () => {
        const url = new URL(location.href);
        if (selected() === 'all') url.searchParams.delete('topic');
        else url.searchParams.set('topic', selected());
        history.replaceState(history.state, '', url);
        applyFilter();
    });
    filters.hidden = false;
    render();

    function unavailable() {
        emptyMessage = status.dataset.error;
        render();
    }

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/juliusnixi/GitHub-Repos-WebCards@2.1.0/ghreposcards.js';
    script.integrity = 'sha384-5kqWwIcm8Dpm5o6oDop2IbAbDZQNR3JvTbf6vFdie4ftqMdHrQkhRtdMYgjrCIdq';
    script.crossOrigin = 'anonymous';
    script.onerror = unavailable;
    script.onload = async () => {
        if (!grid.isConnected) return;
        script.replaceWith(cards);
        try {
            api = await window.GHRepoCardsInit(true);
            if (!cards.isConnected) return;
            if (api.errors.length) return unavailable();

            // The main language and fork flag are already in the list response.
            // No per-repository language or watcher requests are needed.
            const cache = api.getDataLocal();
            const loadedTopics = new Map();
            let oldest = Date.now();
            const summaries = new Map([...grid.children].map(card => [
                card.querySelector('.gh-repos-cards-name').textContent,
                card.querySelector('.gh-repos-cards-description').textContent,
            ]));

            // Snapshot the live collection so removing adjacent forks skips no cards.
            for (const card of [...cards.children]) {
                const link = card.querySelector('.gh-repos-cards-name');
                const name = link.textContent;
                const entry = cache[name.toLowerCase()];
                const repo = entry?.repoData;
                if (!repo || repo.owner.login.toLowerCase() !== user) return unavailable();
                if (repo.fork) {
                    card.remove();
                    continue;
                }

                loadedTopics.set(name.toLowerCase(), topicsOf(repo));
                oldest = Math.min(oldest, entry.expiry - cardLifetime);
                link.href = `https://github.com/${cards.dataset.user}/${encodeURIComponent(name)}`;
                if (summaries.has(name)) {
                    card.querySelector('.gh-repos-cards-description').textContent = summaries.get(name);
                }

                const language = card.querySelector('.language');
                language.hidden = !repo.language;
                language.textContent = repo.language || '';
                language.dataset.language = language.textContent;
                card.querySelector('.stars').hidden = !repo.repoStars;
                card.querySelector('time').textContent = repo.created_at.slice(0, 4);
            }

            // Do not steal focus from someone already navigating the static links.
            if (!grid.contains(document.activeElement)) {
                cards.className = grid.className;
                cards.id = grid.id;
                cards.hidden = false;
                grid.replaceWith(cards);
                grid = cards;
            }
            topics = loadedTopics;
            refreshAt = oldest + topicLifetime;
            emptyMessage = status.dataset.empty;
            applyFilter();
        } catch (error) {
            // The static list stays available when local storage is blocked.
            console.warn('GitHub-Repos-WebCards', error);
            unavailable();
        } finally {
            if (cards.hidden) cards.remove();
        }
    };
    template.replaceWith(script);
});
