export function calculateTax(income: number){

    const checkMonthlyTax = () => {
        const minimumWage = 70000
        if (income <= minimumWage){
            return "No Tax required"
        }
    }

    const checkYearlyTax = () => {
        const yearlyIncome = 800000
        if (income === 800000){
            return "No Tax required"
        }
        else if (income > 800001 && income <= 3000000){
            return "15% Tax applied"
        }
        else if (income > 3000001 && income <= 12000000){
            return "18% Tax applied"
        }
        else if (income > 12000001 && income <= 25000000){
            return "21% Tax applied"
        }
        else if (income > 25000001 && income <= 50000000){
            return "23% Tax applied"
        }
        else if (income > 50000000){
            return "25% Tax applied"
        }
    }
}