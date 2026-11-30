
const svgProps = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};

const Whydamac = () => {

    return (
        <section className="why-damac">
            <div className="why-damac__inner">
                <h2 className="why-damac__title">WHY DAMAC PROPERTIES?</h2>

                <div className="why-damac__media"></div>

                <p className="why-damac__text">
                    Renowned for iconic developments and exceptional craftsmanship, DAMAC
                    Properties blends elegance, innovation, and world-class amenities. With
                    a presence in the UAE, Saudi Arabia, Qatar, and beyond, its portfolio of
                    luxury residential, commercial, and leisure properties sets a global
                    standard for excellence.
                </p>

                <ul className="why-damac__stats">
                    <li className="why-damac__card">
                        <span className="why-damac__icon">
                            <svg {...svgProps}>
                                <path d="M8 30 32 8l24 22v24a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V30Z" />
                                <path d="M24 56V36a8 8 0 0 1 16 0v20" />
                            </svg>
                        </span>
                        <span className="why-damac__value">50,000+</span>
                        <span className="why-damac__label">Homes delivered*</span>
                    </li>

                    <li className="why-damac__card">
                        <span className="why-damac__icon">
                            <svg {...svgProps}>
                                <rect x="20" y="6" width="26" height="50" rx="1" />
                                <path d="M26 14h4M36 14h4M26 24h4M36 24h4M26 34h4M36 34h4M30 56v-8h6v8" />
                                <ellipse cx="11" cy="42" rx="6" ry="9" />
                                <path d="M11 51v5" />
                                <ellipse cx="55" cy="42" rx="6" ry="9" />
                                <path d="M55 51v5" />
                            </svg>
                        </span>
                        <span className="why-damac__value">54,000+</span>
                        <span className="why-damac__label">In planning and progress*</span>
                    </li>

                    <li className="why-damac__card">
                        <span className="why-damac__icon">
                            <svg {...svgProps}>
                                <path d="M18 8h28v16a14 14 0 0 1-28 0V8Z" />
                                <path d="M18 12H8c0 10 4 16 11 18M46 12h10c0 10-4 16-11 18" />
                                <path d="m32 15 2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L32 15Z" />
                                <path d="M32 38v10M22 56h20M25 48h14v8H25z" />
                            </svg>
                        </span>
                        <span className="why-damac__value">100+</span>
                        <span className="why-damac__label">Awards received</span>
                    </li>

                    <li className="why-damac__card">
                        <span className="why-damac__icon">
                            <svg {...svgProps}>
                                <path d="M44 4a10 10 0 0 1 10 10c0 8-10 18-10 18S34 22 34 14A10 10 0 0 1 44 4Z" />
                                <circle cx="44" cy="14" r="3.5" />
                                <path d="M30 14A24 24 0 1 0 54 38" />
                                <path d="M6 32h14M12 18c6 2 10 6 12 12M28 58c0-8-4-12-8-16" />
                            </svg>
                        </span>
                        <span className="why-damac__value">9</span>
                        <span className="why-damac__label">Countries</span>
                    </li>
                </ul>

                <p className="why-damac__note">*As of Dec, 2025</p>
            </div>
        </section>
    );
};

export default Whydamac;
