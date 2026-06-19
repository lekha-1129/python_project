async function loadResults() {

    try {
        let res = await fetch("http://127.0.0.1:8000/get-results/");
        let data = await res.json();

        console.log("Results:", data);

        let html = `
            <table>
                <tr>
                    <th>Name</th>
                    <th>Score</th>
                    <th>Total</th>
                </tr>
        `;

        if (!data.results || data.results.length === 0) {
            html += `<tr><td colspan="3">No results yet</td></tr>`;
        } else {
            data.results.forEach(r => {
                html += `
                    <tr>
                        <td>${r.name}</td>
                        <td>${r.score}</td>
                        <td>${r.total}</td>
                    </tr>
                `;
            });
        }

        html += `</table>`;

        document.getElementById("content").innerHTML = html;

    } catch (err) {
        console.log(err);
        document.getElementById("content").innerHTML =
            "<h3>Error loading results</h3>";
    }
}


setInterval(loadResults, 2000);

loadResults();