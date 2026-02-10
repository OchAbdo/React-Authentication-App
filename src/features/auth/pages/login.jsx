import Card from "../components/card";
import Footer from "../components/footer";

function Login() {
  return (
    <>
      <div className="bg-custom-bg min-h-screen flex flex-col items-center justify-center pb-10">
        <h1 className="text-7xl font-extrabold italic text-center text-white mb-10">
          MEDFLOW
        </h1>
        <Card />
      </div>
      <Footer color="bg-custom-bg"></Footer>
    </>
  );
}

export default Login;
