document.getElementById('brandFilter').addEventListener('change', function () {
    let selectedCategory = this.value;
    let brands = document.querySelectorAll('.brand');

    brands.forEach(brand => {
        if (selectedCategory === 'all' || brand.getAttribute('data-category') === selectedCategory) {
            brand.style.display = 'block';
        } else {
            brand.style.display = 'none';
        }
    });
});