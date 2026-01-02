let problems = {};

const problemSelect = document.getElementById("problemSelect");
const resultDiv = document.getElementById("result");

fetch("data/problems.json")
  .then((response) => response.json())
  .then((data) => {
    problems = data;

    for (let key in problems) {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = problems[key].problem;
      problemSelect.appendChild(option);
    }
  })
  .catch((error) => console.log("Error loading problems:", error));

problemSelect.addEventListener("change", function () {
  const selected = this.value;

  if (selected && problems[selected]) {
    const p = problems[selected];

    let html = `<p><strong>Ministry:</strong> ${p.ministry}</p>`;
    html += `<p><strong>Authority:</strong> ${p.authority}</p>`;
    html += `<p><strong>Level:</strong> ${p.level}</p>`;
    html += `<p><strong>What to do:</strong></p><ul>`;

    p.what_to_do.forEach((item) => {
      html += `<li>${item}</li>`;
    });

    html += `</ul>`;
    resultDiv.innerHTML = html;
  } else {
    resultDiv.innerHTML = "<p>Please select a problem to see details.</p>";
  }
});
