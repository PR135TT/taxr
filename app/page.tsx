import Card from './ui/card';
import InputBox from './ui/inputBox'; 
import CalculateButton from './ui/calculateButton'

export default function Home() {
  return (
    <section className="dashboard-section pl-5 h-screen w-full bg-gray-200 text-black">
    <div className="header pt-5">
      <h1 className="text-3xl">Taxr</h1>
    </div>
    <div className="content text-left">
      <p className="text-2xl mt-5">Manage and estimate your tax for the fiscal year.</p>
    </div>
    
    <Card 
    cardTitle="Monthly Tax" 
    cardDescription="Tax Amount"
    cardIncrease="2.1% Last year" 
    />
    <div className="input-section bg-white mt-5 w-90 h-auto pb-5 rounded-2xl">
      <InputBox
      inputLabel="Salary Income"
      />

      <InputBox
      inputLabel="Investment Income"
      />

      <InputBox
      inputLabel="401(k) Contribution"
      />

      <InputBox
      inputLabel="Other Deductions"
      />

      <InputBox
      inputLabel="Tax Credits"
      />
    </div>
    <CalculateButton />
    </section>
  );
}
