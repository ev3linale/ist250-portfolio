const formatFilter = document.getElementById("format-filter");
const meetupRows = document.querySelectorAll(".meetup-table tbody tr");

function filterMeetups() {
    const selectedFormat = formatFilter.value;

    for (const row of meetupRows) {
        // The fourth column contains the game format.
        const gameFormat = row.cells[3].textContent.trim();

        if (selectedFormat === "all" || selectedFormat === gameFormat) {
            row.hidden = false;
        } else {
            row.hidden = true;
        }
    }
}

formatFilter.addEventListener("change", filterMeetups);
filterMeetups();