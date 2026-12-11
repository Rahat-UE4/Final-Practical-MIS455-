let allMeals = [];
let resultLimit = 3;

function searchMeals() {
    let mealName = document.getElementById("mealInput").value.trim();
    let limitBoxValue = parseInt(document.getElementById("limitInput").value);
    let resultsArea = document.getElementById("mealResults");
    let statusBox = document.getElementById("statusBox");
    let alertArea = document.getElementById("alertArea");
    let showAllBtn = document.getElementById("showAllBtn");

    resultsArea.innerHTML = "";
    alertArea.innerHTML = "";
    showAllBtn.classList.add("d-none");
    window.scrollTo(0, 0);

    if (mealName === "") {
        statusBox.textContent = "";
        alertArea.innerHTML = `
            <div class="alert alert-warning" role="alert">
                Please type a meal name first (e.g. Chicken, Pasta, Cake).
            </div>
        `;
    } else {
        if (limitBoxValue >= 1) {
            resultLimit = limitBoxValue;
        } else {
            resultLimit = 3;
        }

        statusBox.textContent = "Searching recipes for \"" + mealName + "\"...";

        let url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + mealName;

        fetch(url)
            .then(response => response.json())
            .then(data => {
                resultsArea.innerHTML = "";

                if (!data.meals) {
                    allMeals = [];
                    statusBox.textContent = "";
                    alertArea.innerHTML = `
                        <div class="alert alert-danger" role="alert">
                            No meals found for "<b>${mealName}</b>". Try another keyword!
                        </div>
                    `;
                } else {
                    allMeals = data.meals;

                    let showCount = resultLimit;
                    if (showCount > allMeals.length) {
                        showCount = allMeals.length;
                    }
                    renderMeals(showCount);
                    statusBox.innerHTML = "Showing <b>" + showCount + "</b> of <b>" + allMeals.length + "</b> meals found.";

                    if (allMeals.length > showCount) {
                        showAllBtn.classList.remove("d-none");
                    }
                }
            });
    }
}
function renderMeals(count) {
    let resultsArea = document.getElementById("mealResults");
    resultsArea.innerHTML = "";

    for (let i = 0; i < count; i = i + 1) {
        let meal = allMeals[i];
        let mealTitle = meal.strCategory + " | " + meal.strArea;

        let col = document.createElement("div");
        col.className = "col-md-6 col-lg-4";

        col.innerHTML = `
            <div class="card mealCard h-100">
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="mealImg">
                <div class="card-body d-flex flex-column">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge mealIdBadge">ID: ${meal.idMeal}</span>
                        <span class="badge bg-secondary">${meal.strArea}</span>
                    </div>
                    <h3 class="h5 card-title fw-bold mb-1">${meal.strMeal}</h3>
                    <p class="text-muted small mb-2"><b>Title:</b> ${mealTitle}</p>
                    <p class="card-text mealInstructions mb-3"><b>Instructions:</b> ${meal.strInstructions}</p>
                    <button type="button" class="btn recipeBtn btn-sm mt-auto fw-semibold py-2" onclick="openRecipeModal(${i})">
                        Read Full Recipe
                    </button>
                </div>
            </div>
        `;

        resultsArea.appendChild(col);
    }
}

function showAllMeals() {
    let showAllBtn = document.getElementById("showAllBtn");
    let statusBox = document.getElementById("statusBox");

    renderMeals(allMeals.length);
    showAllBtn.classList.add("d-none");
    statusBox.innerHTML = "Showing all <b>" + allMeals.length + "</b> meals.";
}

function getRandomMeal() {
    let resultsArea = document.getElementById("mealResults");
    let statusBox = document.getElementById("statusBox");
    let alertArea = document.getElementById("alertArea");
    let showAllBtn = document.getElementById("showAllBtn");

    resultsArea.innerHTML = "";
    alertArea.innerHTML = "";
    showAllBtn.classList.add("d-none");
    statusBox.textContent = "Picking a random meal for you...";
    window.scrollTo(0, 0);

    fetch("https://www.themealdb.com/api/json/v1/1/random.php")
        .then(response => response.json())
        .then(data => {
            if (data.meals && data.meals.length > 0) {
                allMeals = data.meals;
                document.getElementById("mealInput").value = allMeals[0].strMeal;
                renderMeals(1);
                statusBox.innerHTML = "Random Pick: <b>" + allMeals[0].strMeal + "</b>";
            }
        });
}

function quickPick(keyword) {
    document.getElementById("mealInput").value = keyword;
    searchMeals();
}

function showPopularSection() {
    window.scrollTo(0, 0);
    let banner = document.getElementById("popularBanner");
    banner.scrollIntoView({ behavior: "smooth" });
}

function openRecipeModal(index) {
    let meal = allMeals[index];
    document.getElementById("modalMealTitle").textContent = "Recipe Details";
    document.getElementById("modalMealBody").innerHTML = `
        <h4 class="fw-bold text-center mb-3">${meal.strMeal}</h4>
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="modalRecipeImg mb-3">
        <p class="mb-2 text-center">
            <span class="badge mealIdBadge me-1">Category: ${meal.strCategory}</span>
            <span class="badge bg-dark">Cuisine: ${meal.strArea}</span>
        </p>
        <h6 class="fw-bold mt-3">Cooking Instructions:</h6>
        <p style="white-space: pre-line;">${meal.strInstructions}</p>
    `;

    let modalElement = document.getElementById("recipeModal");
    let recipeModal = new bootstrap.Modal(modalElement);
    recipeModal.show();
}