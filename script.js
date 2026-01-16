const countriesDiv = document.getElementById("countries");
fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital")
  .then(res => res.json())
  .then(data => {
    data.forEach(country => {
      const div = document.createElement("div");
      div.className = "country";
      div.innerHTML = `
        <img src="${country.flags.png}">
        <h3>${country.name.common}</h3>
        <button>Show Capital</button>
        <p style="display:none">${country.capital ? country.capital[0] : "N/A"}</p>
      `;
      const btn = div.querySelector("button");
      const p = div.querySelector("p");
      btn.addEventListener("click", () => {
        p.style.display = p.style.display === "none" ? "block" : "none";
      });
      countriesDiv.appendChild(div);
    });
  });