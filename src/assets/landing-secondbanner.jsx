
const SecondLandingPage = () => {
    return (
        <section className="mainbanner">
            <div className="mainbanner-parent">

                <img
                    className="mobile-bg-land"
                    src="/public/img/66043465-0-di2-mobile-banner.avif"
                    alt="Islands 2"
                />
                <img
                    className=" desktop-bg-land"
                    src="/public/img/66043475-0-di2-half-desktop-ban.avif"
                    alt="Islands 2"
                />

                <div className="mainbanner-content">

                    <div className="islands-logo">
                        <span className="damac-text">DAMAC</span>
                        <h1>ISLANDS2</h1>
                    </div>

                    <div className="mainbanner-heading">
                        <h2>PAY LIKE FOUR LIVE IN FIVE</h2>

                        <p>
                            5-BR TOWNHOUSES IN DUBAI STARTING
                            <br />
                            FROM <strong>USD 967,000*</strong>
                        </p>
                    </div>

                    <div className="islands-payment">
                        16% DOWN PAYMENT PLUS 100% DLD
                        <br />
                        WAIVER
                    </div>

                    <div className="mainbanner-buttons">
                        <a href="#" className="callback-btn">
                            GET AN INSTANT CALL BACK
                        </a>
                    </div>

                </div>


            </div>
        </section>
    );
};

export default SecondLandingPage;
