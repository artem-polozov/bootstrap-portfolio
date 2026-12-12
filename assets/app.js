document.addEventListener('DOMContentLoaded', () => {
    const rows = [...document.querySelectorAll('#moduleRows tr')];
    const search = document.getElementById('moduleSearch');
    const gradeFilter = document.getElementById('gradeFilter');
    const resultCount = document.getElementById('resultCount');
    const noResults = document.getElementById('noResults');
    const chart = document.getElementById('gradeChart');

    function filterModules() {
        const query = search.value.toLowerCase().trim();
        let count = 0;
        rows.forEach(row => {
            const name = row.cells[0].textContent.toLowerCase();
            const grade = row.cells[1].textContent;
            const visible = name.includes(query) && (gradeFilter.value === 'all' || grade.startsWith(gradeFilter.value));
            row.classList.toggle('d-none', !visible);
            if (visible) count += 1;
        });
        resultCount.textContent = `${count} of ${rows.length} modules shown`;
        noResults.classList.toggle('d-none', count !== 0);
    }
    search.addEventListener('input', filterModules);
    gradeFilter.addEventListener('change', filterModules);
    filterModules();

    const groups = [{ grade: 'A', label: 'A grades', className: '' }, { grade: 'B', label: 'B grades', className: '' }, { grade: 'PS', label: 'Pass', className: 'pass' }];
    groups.forEach(group => {
        const count = rows.filter(row => row.cells[1].textContent.startsWith(group.grade)).length;
        const percentage = Math.round(count / rows.length * 100);
        chart.insertAdjacentHTML('beforeend', `<div class="grade-item"><div class="grade-item-head"><span>${group.label}</span><span>${count}</span></div><div class="grade-track"><div class="grade-fill ${group.className}" style="width:${percentage}%" role="progressbar" aria-label="${group.label}" aria-valuenow="${percentage}" aria-valuemin="0" aria-valuemax="100"></div></div></div>`);
    });

    const projectFilter = document.getElementById('projectFilter');
    const projects = [...document.querySelectorAll('.project')];
    const noProjects = document.getElementById('noProjects');
    projectFilter.addEventListener('change', () => {
        let visibleCount = 0;
        projects.forEach(project => {
            const visible = projectFilter.value === 'all' || project.dataset.category === projectFilter.value;
            project.classList.toggle('d-none', !visible);
            if (visible) visibleCount += 1;
        });
        noProjects.classList.toggle('d-none', visibleCount !== 0);
    });

    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', () => {
        const lightMode = document.body.classList.toggle('light-mode');
        themeToggle.textContent = lightMode ? '☾' : '☼';
        themeToggle.setAttribute('aria-label', lightMode ? 'Switch to dark theme' : 'Switch to light theme');
    });

    const copyEmail = document.getElementById('copyEmail');
    copyEmail.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(copyEmail.dataset.email);
            copyEmail.textContent = 'Copied ✓';
            setTimeout(() => { copyEmail.textContent = 'Copy email'; }, 1800);
        } catch (error) {
            copyEmail.textContent = 'Select email above';
        }
    });

    const progress = document.getElementById('scrollProgress');
    const updateProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${scrollable ? window.scrollY / scrollable * 100 : 0}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
});
