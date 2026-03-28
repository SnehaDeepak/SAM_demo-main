$.ajax({
    url: '/bank_usecase/metrics_bank',
    method: "GET",
    datatype: JSON,
    success: function (response) {
        console.log(response);
        console.log(response.commit_id);
        console.log(response.accuracy_xgb);
        console.log(response.accuracy_lgb);
        console.log(response.accuracy_rfc);
        console.log(response.accuracy_gbc);

        console.log(response.f1_xgb);
        console.log(response.f1_lgb);
        console.log(response.f1_rfc);
        console.log(response.f1_gbc);        

        var ctx = document.getElementById("myChart_bank").getContext("2d");
        new Chart(ctx, {
            type: "line",
            data: {
                labels: response['commit_id'],
                datasets: [{
                    data: response.accuracy_xgb,
                    label: "accuracy_xgb",
                    borderColor: "#3e95cd",
                    fill: false
                }, {
                    data: response.accuracy_lgb,
                    label: "accuracy_lgb",
                    borderColor: "#8e5ea2",
                    fill: false
                }, {
                    data: response.accuracy_rfc,
                    label: "accuracy_rfc",
                    borderColor: "#3cba9f",
                    fill: false
                }, {
                    data: response.accuracy_gbc,
                    label: "accuracy_gbc",
                    borderColor: "#c45850",
                    fill: false
                }, {
                    data: response.f1_xgb,
                    label: "f1_xgb",
                    borderColor: "#D7FF33",
                    fill: false
                }, {
                    data: response.f1_lgb,
                    label: "f1_lgb",
                    borderColor: "#333CFF",
                    fill: false
                }, {
                    data: response.f1_rfc,
                    label: "f1_rfc",
                    borderColor: "#FC33FF",
                    fill: false
                }, {
                    data: response.f1_gbc,
                    label: "f1_gbc",
                    borderColor: "#FFDA33",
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
    $('input[name="commit_id_bank"]').change(function () {
        // get the selected commit ID from the radio button value
        var commit_id_bank = $(this).val();

        // send an Ajax POST request to get the parameters for the selected commit ID
        $.post('/bank_usecase/get_params_commits_bank', { 'commit_id_bank': commit_id_bank }, function (data) {
            // update the parameters div with the new parameters
            $('#params').html(`               

                <h4><p style="font-weight: bold ;text-decoration: underline;text-align: center;"> Commit Details</p></h4>
                            <p><strong>Commit ID:</strong> &emsp; ${ data.commit_id }</p>
                            <p><strong>Commit Date:</strong> &emsp; ${ data.commit_date }</p>
                            <p><strong>Commit Branch:</strong> &emsp; ${ data.branch }</p>
                            <p><strong>Commit Message:</strong> &emsp; ${ data.commit_msg }</p>

                <h4><p style="font-weight: bold;text-decoration: underline;text-align: center;"> Model Metrics </p></h4>
                            <p><strong>Accuracy-XGB:</strong>&emsp; ${ data.accuracy_xgb }</p>
                            <p><strong>Accuracy-LGB:</strong>&emsp; ${ data.accuracy_lgb }</p>
                            <p><strong>Accuracy-RFC:</strong>&emsp; ${ data.accuracy_rfc }</p>
                            <p><strong>Accuracy-GBC:</strong>&emsp; ${ data.accuracy_gbc }</p>

                            <p><strong>F1-XGB:</strong>&emsp; ${ data.f1_xgb }</p>
                            <p><strong>F1-LGB:</strong>&emsp; ${ data.f1_lgb }</p>
                            <p><strong>F1-RFC:</strong>&emsp; ${ data.f1_rfc }</p>
                            <p><strong>F1-GBC:</strong>&emsp; ${ data.f1_gbc }</p>

                <h4><p style="font-weight: bold;text-decoration: underline;text-align: center;"> Hyper parameters </p> </h4>
                            <p><strong>Base Random State:</strong>&emsp; ${ data['base_random_state'] }</p>
                            <p><strong>Split Data size:</strong>&emsp; ${ data['split_data_test_size'] }</p>
                            <p><strong>Learning Rate:</strong>&emsp; ${ data['learning_rate'] }</p>
                            <p><strong>Number of leaves:</strong>&emsp; ${ data['estimators_params_num_leaves'] }</p>

                            <p><strong>Number of estimators-LGB:</strong>&emsp; ${ data['estimators_params_n_estimators_lgb'] }</p>
                            <p><strong>Number of estimators-RFC:</strong>&emsp; ${ data['estimators_params_n_estimators_rfc'] }</p>
                            <p><strong>Max Features:</strong>&emsp; ${ data['estimators_params_max_features'] }</p>
                            <p><strong>Number of estimators-GBC:</strong>&emsp; ${ data['estimators_params_n_estimators_gbc'] }</p>

                            <p><strong>Learning Rate-GBC:</strong>&emsp; ${ data['estimators_params_learning_rate_gbc'] }</p>
                            <p><strong>Random state-GBC:</strong>&emsp; ${ data['estimators_params_random_state_gbc'] }</p>
            `);
        });
    });
});