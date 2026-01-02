type CardProps = {
    cardTitle:string
    cardDescription:string
    cardIncrease:string
}

export default function Card({ cardTitle, cardDescription, cardIncrease}:CardProps){
    return(
        <section className="rounded-2xl border-amber-200 mt-5 h-30 w-90 bg-white text-black text-left">
            <div className="information">
                <h2 className="pt-5">{cardTitle}</h2>
                <h1>{cardDescription}</h1>
                <h2>{cardIncrease}</h2>
            </div>
        </section>
    )
}