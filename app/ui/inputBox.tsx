type inputProps = {
    inputLabel:string
}

export default function inputBox({inputLabel}:inputProps){
    return(
        <>
            <div className="input flex align-center justify-center">
                <div className="mt-5">
                <p>{inputLabel}</p>
                <input className="mt-2 border-gray-500 p-2 text-2xl rounded-2xl border-2 w-80 h-15 placeholder:text-black placeholder:text-2xl" type="number" id="input-income" name="input-income" min="6" max="10" step="1000" placeholder="$ 800,000"/>
                </div>
            </div>
        </>
    )
}