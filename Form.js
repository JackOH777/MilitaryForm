function submitInformation()
{
    let inputFieldC = document.querySelector("#inputData");
    let inputData = inputFieldC.value;
    let MilitaryForm = document.querySelector("#outputData");
    MilitaryForm.innerHTML = inputData
    console.log(inputData);
}