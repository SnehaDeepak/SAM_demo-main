$.ajax({
    url: '/insurance_fraud/metrics',
    method: "GET",
    datatype: JSON,
    success: function (response) {
        console.log(response);
        console.log(response.commit_id);
        console.log(response.accuracy);
        console.log(response.precision);
        console.log(response.recall);
        console.log(response.F1);
        var ctx = document.getElementById("myChart").getContext("2d");
        new Chart(ctx, {
            type: "line",
            data: {
                labels: response['commit_id'],
                datasets: [{
                    data: response.accuracy,
                    label: "Accuracy",
                    borderColor: "#3e95cd",
                    fill: false
                }, {
                    data: response.precision,
                    label: "Precision",
                    borderColor: "#8e5ea2",
                    fill: false
                }, {
                    data: response.recall,
                    label: "Recall",
                    borderColor: "#3cba9f",
                    fill: false
                }, {
                    data: response.F1,
                    label: "F1",
                    borderColor: "#c45850",
                    fill: false
                }]
            },
            options: {
                responsive: true,
                title: {
                    display: true,
                    text: "Commit wise Metrics Line chart "
                },
                scales: {
                    xAxes: [{
                        display: true,
                        scaleLabel: {
                            display: true,
                            labelString: "Commit ID ( Oldest to Latest ) "
                        }
                    }],
                    yAxes: [{
                        display: true,
                        scaleLabel: {
                            display: true,
                            labelString: "Metrics Value"
                        }
                    }]
                },
            }
        });
    },
    error: function (error) {
        console.log(error);
    },
})

$(document).ready(function () {
    // add a change event listener to the commit ID radio buttons
    $('input[name="commit_id"]').change(function () {
        // get the selected commit ID from the radio button value
        var commit_id = $(this).val();

        // send an Ajax POST request to get the parameters for the selected commit ID
        $.post('/insurance_fraud/get_params_commits', { 'commit_id': commit_id }, function (data) {
            // update the parameters div with the new parameters
            $('#params').html(`
                <h4><p style="font-weight: bold ;text-decoration: underline;text-align: center;"> Commit Details </p></h4>
                <p><strong>Commit ID:</strong>&emsp; ${data.commit_id}</p>
                <p><strong>Commit Date:</strong>&emsp; ${data.commit_date}</p>
                <p><strong>Commit Branch:</strong>&emsp; ${data.branch}</p>
                <p><strong>Commit Message:</strong>&emsp; ${data.commit_msg}</p>
                <h4><p style="font-weight: bold;text-decoration: underline;text-align: center;"> Model Metrics </p></h4>
                <p><strong>Accuracy:</strong>&emsp; ${data.accuracy}</p>
                <p><strong>Precision:</strong>&emsp; ${data.precision}</p>
                <p><strong>Recall:</strong>&emsp; ${data.recall}</p>
                <p><strong>F1:</strong>&emsp; ${data.F1}</p>
                <h4><p style="font-weight: bold;text-decoration: underline;text-align: center;"> Hyper parameters </p></h4>
                <p><strong>Data Split Split:</strong>&emsp; ${data['data-split_split']}</p>
                <p><strong>Data Split Seed:</strong>&emsp; ${data['data-split_seed']}</p>
                <p><strong>Training Reg Lambda:</strong>&emsp; ${data['training_reg_lambda']}</p>
                <p><strong>Training Reg Alpha:</strong>&emsp; ${data['training_reg_alpha']}</p>
                <p><strong>Training N Est:</strong>&emsp; ${data['training_n_est']}</p>
                <p><strong>Training Max Depth:</strong>&emsp; ${data['training_max_depth']}</p>
                <p><strong>Training Gamma:</strong>&emsp; ${data['training_gamma']}</p>
                <p><strong>Training Learning Rate:</strong>&emsp; ${data['training_learning_rate']}</p>
            `);
        });
    });
});

// function to fetch the list of commit IDs from the Flask API
function fetchCommitIDs() {
    fetch('/insurance_fraud')
        .then(response => response.json())
    console.log(response)
        .then(commit_ids => {
            // call the function to generate commit ID checkboxes
            generateCommitCheckboxes(commit_ids);
        });
}

// function to dynamically generate the commit ID checkboxes
function generateCommitCheckboxes(commit_ids) {
    const commitList = document.getElementById("commitList");
    for (const commit_id of commit_ids) {
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "commitID";
        checkbox.value = commit_id;
        checkbox.id = commit_id;
        checkbox.onchange = updatePlots;

        const label = document.createElement("label");
        label.htmlFor = commit_id;
        label.appendChild(document.createTextNode(commit_id));

        const div = document.createElement("div");
        div.appendChild(checkbox);
        div.appendChild(label);

        commitList.appendChild(div);
    }
}

// function to update the plot section when checkboxes are checked/unchecked
function updatePlots() {
    const plotSection = document.getElementById("plotSection");
    plotSection.innerHTML = "";

    const checkboxes = document.getElementsByName("commitID");
    const checkedCommitIDs = [];
    for (const checkbox of checkboxes) {
        if (checkbox.checked) {
            checkedCommitIDs.push(checkbox.value);
        }
    }

    for (const commit_id of checkedCommitIDs) {
        const plotDiv = document.createElement("div");
        plotDiv.classList.add("plot-container");

        const confusionMatrixImg = document.createElement("img");
        confusionMatrixImg.src = `artifacts/${commit_id}/confusion_matrix.png`;
        confusionMatrixImg.alt = "Confusion matrix";
        confusionMatrixImg.classList.add("plot");

        const aucRocCurveImg = document.createElement("img");
        aucRocCurveImg.src = `artifacts/${commit_id}/auc_roc_curve.png`;
        aucRocCurveImg.alt = "AUC-ROC curve";
        aucRocCurveImg.classList.add("plot");

        plotDiv.appendChild(confusionMatrixImg);
        plotDiv.appendChild(aucRocCurveImg);
        plotSection.appendChild(plotDiv);
    }
}

// call the function to fetch the list of commit IDs from the Flask API
fetchCommitIDs();
