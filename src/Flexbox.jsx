
function Flexbox(){

    return(
        <div className="container">
            <div className="name">Featured Property</div>
            <div className="card">
                <div className="left-img">
                    <img src="images.jpg" alt="appartment" />
                    <div className="rate">
                        Paragon Appartment
                        <br />
                        <small>📍 Laweyan, Surakarta</small>
                    </div>
                </div>
                <div className="side-img">
                    <div className="top">
                        <img src="123.jpeg" alt="appartment" />
                        <div className="rate">
                            Barata Raya Real Estate
                            <br />
                            <small>📍 Mondoteko, Bekasi</small>
                        </div>
                    </div>
                    <div className="bottom">
                        <img src="269336745.webp" alt="appartment" />
                        <div className="rate">
                            Perumahan Smart Sultan
                            <br />
                            <small>📍 Buah batu, Bandung</small>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}
export default Flexbox