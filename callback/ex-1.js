function readData(callback) {

    setTimeout(() => {
        console.log("Data read successfully");

        callback("Hello World");
    }, 1000);

}

function validateData(data, callback) {

    setTimeout(() => {
        console.log("Data validated");

        callback(data);
    }, 1000);

}

function processData(data, callback) {

    setTimeout(() => {
        console.log("Data processed");

        callback(data.toUpperCase());
    }, 1000);

}



readData(function (data) {

    validateData(data, function (validatedData) {

        processData(validatedData, function (result) {

            console.log(result);

        });

    });

});