import {AiFillCalculator} from 'react-icons/ai';

export default function calculateButton(){
    return(
        <section className="text-center mt-5 place-items-center">
            <button className="bg-[#1152d4] flex items-center justify-center text-white h-10 w-60 rounded-2xl"><AiFillCalculator/><span className="pl-2">Calculate Taxes</span></button>
        </section>
    )
}