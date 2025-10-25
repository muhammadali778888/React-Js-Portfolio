import data from "../../data/index.json"

export default function Testimonials() {
    return (
        <section className="testimonial--section" id="testimonials" >
            <div className="portfolio--container-box">
                <div className="portfolio--container">
                    <p className="sub--title">Clients Feedback</p>
                    <h2 className="sectio--heading">Customer Feedback</h2>
                </div>
            </div>
            <div className="portfolio--section--container">
                {data?.testimonials?.map((item, index) => (
                    <div key={index} className="testimonial--section--card">
                        <div className="testimonial--section--card--review">
                        </div>
                        <p className="text-md">{item.description}</p>
                        <div className="testimonial--section--card--author--detail">
                            <img src={item.src} alt="Anvatar" />
                            <div>
                                <p className="text-md testmonial--author--name">{item.author_name}</p>
                                <p className="text-md testmonial--author--name">{item.author_designation}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}



