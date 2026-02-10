function Footer(props) {

    return (
        <>
            <footer className={`${props.color}  text-white rounded-none shadow-sm w-full mt-auto relative sm:fixed sm:bottom-0 sm:left-0`}>
                <div className="w-full mx-auto p-4 flex flex-col md:flex-row items-center justify-between">
                    <span className="text-sm text-white sm:text-center">
                        © 2025 MedFlow™. All Rights Reserved.
                    </span>

                    <ul className="flex flex-wrap items-center mt-3 text-sm font-medium sm:mt-0">
                        <li className="me-4 md:me-6"><a><img src="/src/assets/linkidin.png" /></a></li>
                        <li className="me-4 md:me-6"><a><img src="/src/assets/x.png" /></a></li>
                        <li className="me-4 md:me-6"><a><img src="/src/assets/facebook.png" /></a></li>
                        <li className="me-4 md:me-6"><a><img src="/src/assets/instagram.png" /></a></li>
                    </ul>
                </div>
            </footer>

        </>
    )
}

export default Footer