function CalcEMI(){
    let Loan = parseFloat(document.getElementById("LoanAmount").value);
    let Interest = parseFloat(document.getElementById("AnnualInterest").value);
    let Years = parseFloat(document.getElementById("Years").value);
    let error = document.querySelector("#ErrorMessage");
    let EMI = document.getElementById("EMI");

    error.textContent = "";
    if (isNaN(Loan) || isNaN(Interest) || isNaN(Years)){
        error.textContent = "Please enter valid numbers in all fields";
    }
    else if (Loan <=0 || Interest <=0 || Years <=0){
        error.textContent = "Please enter positive values";
    }
    else{
        let r = Interest/12/100;
        let n= 12 * Years;
        let emi = (Loan*r* Math.pow(1+r,n))/(Math.pow(1+r,n)-1);
        EMI.value = emi.toFixed(2);
    }
}