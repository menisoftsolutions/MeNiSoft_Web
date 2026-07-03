

export default function ChooseUs1() {
    return (
        <>
            <section className="choose-us-section fix section-padding-1">
                <div className="choose-shape">
                    <img src="/assets/img/choose/shape.png" alt="shape-img" />
                </div>
                <div className="bottom-shape">
                    <img src="/assets/img/choose/bottom-shape.png" alt="shape-img" />
                </div>
                <div className="arrow-shape-1 bounce-x">
                    <img src="/assets/img/choose/arrow-shape-1.png" alt="shape-img" />
                </div>
                <div className="circle-shape">
                    <img src="/assets/img/choose/circle.png" alt="shape-img" />
                </div>
                <div className="line-shape">
                    <img src="/assets/img/choose/line-shape.png" alt="shape-img" />
                </div>
                <div className="container">
                    <div className="choose-us-wrapper">
                        <div className="row">
                            <div className="col-lg-4">
                                <div className="choose-us-image wow fadeInUp" data-wow-delay=".4s">
                                    {/* <img src="/assets/img/choose/01.png" alt="img" /> */}
                                </div>
                            </div>
                            <div className="col-lg-8 mt-4 mt-lg-0">
                                <div className="choose-content">
                                    <div className="section-title">
                                        <span className="wow fadeInUp">WHY CHOOSE MENISOFT</span>
                                        <h2 className="wow fadeInUp" data-wow-delay=".3s">
                                            Your Trusted Partner For <br />
                                            Digital Innovation
                                        </h2>
                                    </div>
                                    <p className="mt-3 mt-md-0 wow fadeInUp" data-wow-delay=".5s">
                                        We combine innovation, technology, and industry expertise to deliver
                                        scalable software solutions, SaaS platforms, and digital products that
                                        help businesses accelerate growth and stay ahead in a competitive market.
                                    </p>
                                    <div className="choose-list-area">
                                        <ul className="choose-list wow fadeInUp" data-wow-delay=".7s">
                                            <li>
                                                <i className="fa-solid fa-check" />
                                                Custom Software Development
                                            </li>
                                            <li>
                                                <i className="fa-solid fa-check" />
                                                Web & Mobile App Development
                                            </li>
                                        </ul>
                                        <ul className="choose-list wow fadeInUp" data-wow-delay=".9s">
                                            <li>
                                                <i className="fa-solid fa-check" />
                                                SaaS Product Development
                                            </li>
                                            <li>
                                                <i className="fa-solid fa-check" />
                                                Cloud Deployment & Support
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="progress-wrap">
                                        <div className="pro-items wow fadeInUp" data-wow-delay=".5s">
                                            <div className="pro-head">
                                                <h6 className="title">
                                                    Customer Satisfaction
                                                </h6>
                                                <span className="point">
                                                    98%
                                                </span>
                                            </div>
                                            <div className="progress">
                                                <div className="progress-value" />
                                            </div>
                                        </div>
                                        <div className="pro-items wow fadeInUp" data-wow-delay=".7s">
                                            <div className="pro-head">
                                                <h6 className="title">
                                                    Project Delivery Success
                                                </h6>
                                                <span className="point">
                                                    90%
                                                </span>
                                            </div>
                                            <div className="progress">
                                                <div className="progress-value style-two" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
