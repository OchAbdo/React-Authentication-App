import { useState } from "react";


function Card() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  /* const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await AuthApi.login({ email, password });
      const token = res.data.access_token;
      localStorage.setItem("token", token);
      localStorage.setItem("role", jwtDecode(token).role);
      localStorage.setItem("cliniquenom", jwtDecode(token).cliniquenom);
      if (jwtDecode(token).role == "admin") {
        navigate("/admin");
        window.location.reload();
      } else if (jwtDecode(token).role == "medecin") {
        navigate("/medecin");
        window.location.reload();
      } else if (jwtDecode(token).role == "superAdmin") {
        navigate("/superadmin");
        window.location.reload();
      } else if (jwtDecode(token).role == "receptionniste") {
        navigate("/receptionnist");
        window.location.reload();
      } else if (jwtDecode(token).role == "patient") {
        navigate("/patient");
        window.location.reload();
      }
    } catch (err) {
      toast.error("Email ou mot de passe incorrect");
    }
  }; */

  return (
    <>
      <div className="w-full max-w-sm p-4 bg-white border border-white rounded-lg shadow-sm sm:p-6 md:p-8 dark:bg-white dark:border-white">
        <form className="space-y-6" /* onSubmit={handleLogin} */>
          <h3 className="text-2xl font-medium text-gray-900 dark:text-black">
            Connectez-vous à votre compte
          </h3>
          <div>
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-black"
            >
              Your email
            </label>
            <input
              type="email"
              name="email"
              onChange={(v) => setEmail(v.target.value)}
              id="email"
              className="bg-white border border-black text-black text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="name@company.com"
              required
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-black"
            >
              Your password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              onChange={(v) => setPassword(v.target.value)}
              name="password"
              id="password"
              placeholder="••••••••"
              className="bg-white border border-black text-black text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              required
            />
          </div>
          <div className="flex items-start">
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="remember"
                  type="checkbox"
                  onChange={() => setShowPassword(!showPassword)}
                  checked={showPassword}
                  className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-custom-gb dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-custom-bg dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800"
                />
              </div>
              <label
                htmlFor="remember"
                className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-500"
              >
                Voir mot de passe
              </label>
            </div>
            <a
              href="#"
              className="ms-auto text-sm text-blue-700 hover:underline dark:text-custom-bg"
            >
              Mot de passe oublié
            </a>
          </div>
          <button
            type="submit"
            className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Se Connecter
          </button>
        </form>
      </div>
    </>
  );
}

export default Card;
