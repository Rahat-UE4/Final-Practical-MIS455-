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

                    statusBox.innerHTML = "Showing <b>" + showCount + "</b> of <b>" + allMeals.length + "</b> meals found.";

                    if (allMeals.length > showCount) {
                        showAllBtn.classList.remove("d-none");
                    }
                }
            });
    }
}